// Authoritative room service. Runs in the Supabase Edge Function (real remote play)
// and in-page for the clearly-labelled local demo. The server is dealer/judge:
// deck and hole cards never leave it except through the filtered projection.
import { makeDeck, shuffled, bestHand, awardPots, equityMonteCarlo, rankOf } from './engine.mjs';

export const START_STACK = 200, SMALL_BLIND = 2, BIG_BLIND = 4;
const INVITE_TTL_MS = 2 * 60 * 60 * 1000;
const TURN_TIMEOUT_MS = 90 * 1000;

export class RoomError extends Error {
  constructor(status, code, message) { super(message); this.status = status; this.code = code; }
}
const err = (s, c, m) => new RoomError(s, c, m);

function randomToken(bytes = 32) {
  const a = new Uint8Array(bytes);
  crypto.getRandomValues(a);
  return btoa(String.fromCharCode(...a)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
async function hashToken(token) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(token)));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
const cleanName = (n, fallback) => String(n || '').trim().slice(0, 20) || fallback;

// Default in-memory store (local demo + tests). Edge Function injects a Supabase store
// with the same contract: get(id)->room|null, put(room, prevVersion|null)->bool (optimistic).
export class MemoryStore {
  constructor() { this.rooms = new Map(); }
  async get(id) { const r = this.rooms.get(id); return r ? structuredClone(r) : null; }
  async put(room, prevVersion) {
    const cur = this.rooms.get(room.id);
    if (prevVersion === null ? cur : (!cur || cur.version !== prevVersion)) return false;
    this.rooms.set(room.id, structuredClone(room));
    return true;
  }
}

export class PokerRoomService {
  constructor({ store, now, rng } = {}) {
    this.store = store || new MemoryStore();
    this.now = now || (() => Date.now());
    this.rng = rng || Math.random;
  }

  async #load(roomId) {
    const room = await this.store.get(String(roomId || ''));
    if (!room) throw err(404, 'room_not_found', 'החדר לא נמצא');
    return room;
  }
  async #save(room, prevVersion) {
    room.version = (prevVersion ?? 0) + 1;
    if (!(await this.store.put(room, prevVersion))) throw err(409, 'version_conflict', 'המצב השתנה, נסה שוב');
  }
  async #seatFor(room, seatToken) {
    if (!seatToken) throw err(401, 'no_token', 'חסר מפתח כיסא');
    const h = await hashToken(seatToken);
    const seat = room.seats.find((s) => s.tokenHash && s.tokenHash === h);
    if (!seat) throw err(403, 'bad_token', 'מפתח הכיסא לא תקף');
    return seat;
  }

  async createRoom({ hostName, totalSeats } = {}) {
    const total = Math.min(6, Math.max(3, Number(totalSeats) || 6));
    const hostToken = randomToken(), inviteToken = randomToken();
    const seats = [
      { seat: 0, role: 'host', name: cleanName(hostName, 'תומר'), tokenHash: await hashToken(hostToken) },
      { seat: 1, role: 'friend', name: 'חבר', tokenHash: null },
    ];
    for (let i = 2; i < total; i++) seats.push({ seat: i, role: 'champion', name: `אלוף ${i - 1}`, tokenHash: null });
    for (const s of seats) Object.assign(s, { stack: START_STACK, hole: [], folded: true, allin: false, bet: 0, contributed: 0, acted: false, lastAction: '', revealed: false, lastSeen: this.now() });
    const room = {
      id: randomToken(9), version: 0, phase: 'lobby', totalSeats: total, seats,
      inviteHash: await hashToken(inviteToken), inviteExpiresAt: this.now() + INVITE_TTL_MS,
      board: [], deck: [], street: 0, dealer: -1, turn: null, currentBet: 0, minRaise: BIG_BLIND,
      winners: [], message: 'מחכים לחבר', handNo: 0, processed: {}, createdAt: this.now(),
    };
    await this.#save(room, null);
    return { roomId: room.id, hostSeatToken: hostToken, inviteToken, state: this.#project(room, seats[0]) };
  }

  async joinRoom({ roomId, inviteToken, name, ageConfirmed } = {}) {
    if (!ageConfirmed) throw err(400, 'age', 'צריך אישור גיל 18+');
    const room = await this.#load(roomId);
    const prev = room.version;
    const friend = room.seats[1];
    if (friend.tokenHash) throw err(409, 'seat_taken', 'הכיסא כבר תפוס');
    if (!room.inviteHash || room.inviteHash !== await hashToken(inviteToken || '')) throw err(403, 'bad_invite', 'קישור ההזמנה לא תקף');
    if (this.now() > room.inviteExpiresAt) throw err(410, 'invite_expired', 'קישור ההזמנה פג');
    const seatToken = randomToken();
    friend.tokenHash = await hashToken(seatToken);
    friend.name = cleanName(name, 'חבר');
    friend.lastSeen = this.now();
    room.inviteHash = null; // one-time invite
    room.message = 'החבר הצטרף';
    await this.#save(room, prev);
    return { roomId: room.id, seatToken, state: this.#project(room, friend) };
  }

  async getState({ roomId, seatToken } = {}) {
    const room = await this.#load(roomId);
    const seat = await this.#seatFor(room, seatToken);
    const prev = room.version;
    seat.lastSeen = this.now();
    const rescued = this.#timeoutRescue(room);
    if (rescued) await this.#save(room, prev);
    else await this.store.put(room, prev); // heartbeat lastSeen only, no version bump; lost race is fine
    return this.#project(room, seat);
  }

  async start({ roomId, seatToken } = {}) {
    const room = await this.#load(roomId);
    const seat = await this.#seatFor(room, seatToken);
    if (seat.role !== 'host') throw err(403, 'host_only', 'רק המארח מתחיל');
    if (!room.seats[1].tokenHash) throw err(409, 'no_friend', 'החבר עוד לא הצטרף');
    if (room.phase === 'playing') throw err(409, 'already_playing', 'היד כבר משוחקת');
    const prev = room.version;
    this.#deal(room);
    this.#championsAct(room);
    await this.#save(room, prev);
    return this.#project(room, seat);
  }

  async resetSeat({ roomId, seatToken } = {}) {
    const room = await this.#load(roomId);
    const seat = await this.#seatFor(room, seatToken);
    if (seat.role !== 'host') throw err(403, 'host_only', 'רק המארח מאפס כיסא');
    const prev = room.version;
    const friend = room.seats[1];
    friend.tokenHash = null; friend.name = 'חבר';
    if (room.phase === 'playing' && !friend.folded) { friend.folded = true; friend.lastAction = 'קיפול'; this.#advance(room); }
    const inviteToken = randomToken();
    room.inviteHash = await hashToken(inviteToken);
    room.inviteExpiresAt = this.now() + INVITE_TTL_MS;
    room.message = 'כיסא החבר אופס, נשלח קישור חדש';
    await this.#save(room, prev);
    return { inviteToken, state: this.#project(room, seat) };
  }

  async act({ roomId, seatToken, actionId, expectedVersion, type, amount } = {}) {
    const room = await this.#load(roomId);
    const seat = await this.#seatFor(room, seatToken);
    if (actionId && room.processed[actionId]) return this.#project(room, seat); // idempotent replay
    if (expectedVersion !== room.version) throw err(409, 'stale_version', 'המצב השתנה, רענן ונסה שוב');
    if (room.phase !== 'playing') throw err(409, 'not_playing', 'אין יד פעילה');
    if (room.turn !== seat.seat) throw err(409, 'not_your_turn', 'זה לא התור שלך');
    const prev = room.version;
    seat.lastSeen = this.now();
    this.#applyAction(room, seat, type, amount);
    if (actionId) {
      room.processed[actionId] = true;
      const keys = Object.keys(room.processed);
      if (keys.length > 200) delete room.processed[keys[0]];
    }
    this.#advance(room);
    this.#championsAct(room);
    await this.#save(room, prev);
    return this.#project(room, seat);
  }

  async advice({ roomId, seatToken } = {}) {
    const room = await this.#load(roomId);
    const seat = await this.#seatFor(room, seatToken);
    if (seat.role !== 'host') throw err(403, 'advice_host_only', 'המלצות רק למארח');
    if (room.phase !== 'playing' || room.turn !== seat.seat) throw err(409, 'not_your_turn', 'המלצה רק בתורך');
    const board = room.board.slice(0, [0, 3, 4, 5][room.street]);
    const opponents = room.seats.filter((s) => s.seat !== seat.seat && !s.folded).length;
    const equity = equityMonteCarlo(seat.hole, board, Math.max(1, opponents), 400, this.rng);
    const pot = this.#pot(room);
    const toCall = Math.max(0, room.currentBet - seat.bet);
    const required = toCall ? toCall / (pot + toCall) : 0;
    let headline, detail;
    if (!toCall && equity > 0.62) { headline = `להמר ${Math.min(seat.stack, Math.max(BIG_BLIND, Math.round(pot * 0.6)))}`; detail = 'יד חזקה מהטווח שלהם, גובה תשלום מיד חלשה יותר.'; }
    else if (!toCall) { headline = 'צ׳ק'; detail = 'אין מחיר לשלם, שמור על הקופה קטנה.'; }
    else if (equity > required + 0.18) { headline = `להעלות ל־${Math.min(seat.bet + seat.stack, room.currentBet + Math.max(room.minRaise, Math.round(pot * 0.7)))}`; detail = 'הסיכוי גבוה בהרבה מהמחיר, בנה קופה.'; }
    else if (equity >= required) { headline = `להשוות ${toCall}`; detail = 'המחיר הוגן מול הסיכוי.'; }
    else { headline = 'קיפול'; detail = 'המחיר גבוה מהסיכוי, שמור ז׳טונים למצב טוב יותר.'; }
    return { headline, detail, equityPct: Math.round(equity * 100), requiredPct: Math.round(required * 100) };
  }

  // ---- internals ----
  #pot(room) { return room.seats.reduce((a, s) => a + s.contributed, 0); }
  #active(room) { return room.seats.filter((s) => !s.folded); }
  #canAct(s) { return !s.folded && !s.allin && s.stack > 0; }

  #deal(room) {
    room.handNo++;
    room.dealer = (room.dealer + 1) % room.totalSeats;
    room.deck = shuffled(makeDeck(), this.rng);
    room.board = [room.deck.pop(), room.deck.pop(), room.deck.pop(), room.deck.pop(), room.deck.pop()];
    room.street = 0; room.winners = []; room.phase = 'playing';
    for (const s of room.seats) {
      if (s.stack < BIG_BLIND) s.stack = START_STACK; // declared refill, no real money
      s.hole = [room.deck.pop(), room.deck.pop()];
      s.folded = false; s.allin = false; s.bet = 0; s.contributed = 0; s.acted = false; s.lastAction = ''; s.revealed = false;
    }
    const sb = room.seats[(room.dealer + 1) % room.totalSeats];
    const bb = room.seats[(room.dealer + 2) % room.totalSeats];
    this.#put(room, sb, SMALL_BLIND, `בליינד קטן ${SMALL_BLIND}`);
    this.#put(room, bb, BIG_BLIND, `בליינד גדול ${BIG_BLIND}`);
    room.currentBet = BIG_BLIND; room.minRaise = BIG_BLIND;
    room.turn = (room.dealer + 3) % room.totalSeats;
    room.message = `יד ${room.handNo}`;
    if (!this.#canAct(room.seats[room.turn])) this.#advance(room);
  }
  #put(room, s, amount, label) {
    const pay = Math.min(amount, s.stack);
    s.stack -= pay; s.bet += pay; s.contributed += pay;
    if (s.stack === 0) s.allin = true;
    if (label) s.lastAction = label;
    return pay;
  }
  #applyAction(room, s, type, amount) {
    const toCall = room.currentBet - s.bet;
    if (type === 'fold') { s.folded = true; s.acted = true; s.lastAction = 'קיפול'; return; }
    if (type === 'check') {
      if (toCall > 0) throw err(400, 'cannot_check', 'אי אפשר צ׳ק מול הימור');
      s.acted = true; s.lastAction = 'צ׳ק'; return;
    }
    if (type === 'call') {
      if (toCall <= 0) throw err(400, 'nothing_to_call', 'אין מה להשוות');
      this.#put(room, s, toCall, `השוואה ${s.bet + Math.min(toCall, s.stack)}`);
      s.acted = true; return;
    }
    if (type === 'raise') {
      const to = Math.floor(Number(amount));
      const maxTo = s.bet + s.stack;
      const minTo = room.currentBet + room.minRaise;
      if (!Number.isFinite(to) || to <= room.currentBet) throw err(400, 'bad_raise', 'סכום העלאה לא חוקי');
      if (to > maxTo) throw err(400, 'raise_over_stack', 'ההעלאה גדולה מהערימה');
      if (to < minTo && to !== maxTo) throw err(400, 'raise_too_small', `העלאה מינימלית ל־${minTo}`);
      const raiseSize = to - room.currentBet;
      this.#put(room, s, to - s.bet, `${room.currentBet ? 'העלאה' : 'הימור'} ${to}`);
      if (raiseSize >= room.minRaise) {
        room.minRaise = raiseSize;
        for (const o of room.seats) if (o.seat !== s.seat && this.#canAct(o)) o.acted = false;
      }
      room.currentBet = to;
      s.acted = true; return;
    }
    throw err(400, 'bad_action', 'פעולה לא מוכרת');
  }
  #roundDone(room) {
    return room.seats.every((s) => s.folded || s.allin || s.stack === 0 || (s.acted && s.bet === room.currentBet));
  }
  #advance(room) {
    if (room.phase !== 'playing') return;
    const active = this.#active(room);
    if (active.length <= 1) return this.#finish(room, false);
    if (this.#roundDone(room)) return this.#nextStreet(room);
    for (let i = 1; i <= room.totalSeats; i++) {
      const s = room.seats[(room.turn + i) % room.totalSeats];
      if (this.#canAct(s) && (!s.acted || s.bet < room.currentBet)) { room.turn = s.seat; return; }
    }
    return this.#nextStreet(room);
  }
  #nextStreet(room) {
    for (const s of room.seats) { s.bet = 0; s.acted = false; if (!s.folded) s.lastAction = s.allin ? 'אול־אין' : ''; }
    room.currentBet = 0; room.minRaise = BIG_BLIND; room.street++;
    if (room.street > 3) return this.#finish(room, true);
    const canAct = room.seats.filter((s) => this.#canAct(s));
    if (canAct.length <= 1) { room.street = 4; return this.#finish(room, true); }
    room.turn = room.dealer;
    for (let i = 1; i <= room.totalSeats; i++) {
      const s = room.seats[(room.dealer + i) % room.totalSeats];
      if (this.#canAct(s)) { room.turn = s.seat; break; }
    }
  }
  #finish(room, showdown) {
    room.phase = 'hand_over'; room.turn = null; room.street = showdown ? 4 : room.street;
    let hands = null;
    if (showdown) {
      hands = new Map();
      for (const s of this.#active(room)) { s.revealed = true; hands.set(s.seat, bestHand([...s.hole, ...room.board])); }
    }
    room.winners = awardPots(room.seats, hands, room.dealer);
    for (const w of room.winners) room.seats[w.seat].stack += w.amount;
    const names = room.winners.map((w) => `${room.seats[w.seat].name} זכה ${w.amount}${w.hand ? ` (${w.hand})` : ''}`);
    room.message = names.join(' · ') || 'היד הסתיימה';
  }
  #championsAct(room) {
    let guard = 0;
    while (room.phase === 'playing' && room.turn !== null && room.seats[room.turn].role === 'champion' && guard++ < 200) {
      const s = room.seats[room.turn];
      this.#championDecision(room, s);
      this.#advance(room);
    }
  }
  #championDecision(room, s) {
    const board = room.board.slice(0, [0, 3, 4, 5][room.street]);
    const opponents = this.#active(room).filter((o) => o.seat !== s.seat).length;
    const equity = equityMonteCarlo(s.hole, board, Math.max(1, opponents), 250, this.rng);
    const pot = this.#pot(room), toCall = room.currentBet - s.bet;
    const required = toCall > 0 ? toCall / (pot + toCall) : 0;
    const highCard = Math.max(rankOf(s.hole[0]), rankOf(s.hole[1])) >= 12;
    const bluff = this.rng() < 0.07 && board.length >= 3;
    try {
      if (equity > 0.66 || bluff) {
        const to = Math.min(s.bet + s.stack, Math.max(room.currentBet + room.minRaise, room.currentBet + Math.round((pot + toCall) * 0.65)));
        if (to > room.currentBet) return this.#applyAction(room, s, 'raise', to);
      }
      if (toCall <= 0) return this.#applyAction(room, s, 'check');
      if (equity >= required * 0.92 || (toCall <= BIG_BLIND && highCard)) return this.#applyAction(room, s, 'call');
      return this.#applyAction(room, s, 'fold');
    } catch { // never let a champion stall the hand
      try { this.#applyAction(room, s, toCall > 0 ? 'fold' : 'check'); } catch { s.folded = true; s.acted = true; }
    }
  }
  #timeoutRescue(room) {
    if (room.phase !== 'playing' || room.turn === null) return false;
    const s = room.seats[room.turn];
    if (s.role === 'champion' || this.now() - (s.lastSeen || 0) < TURN_TIMEOUT_MS) return false;
    const toCall = room.currentBet - s.bet;
    this.#applyAction(room, s, toCall > 0 ? 'fold' : 'check');
    s.lastAction += ' (זמן עבר)';
    this.#advance(room);
    this.#championsAct(room);
    return true;
  }
  #project(room, you) {
    const boardCount = room.phase === 'lobby' ? 0 : [0, 3, 4, 5, 5][room.street];
    return {
      v: room.version, phase: room.phase, roomId: room.id,
      you: { seat: you.seat, role: you.role, name: you.name, hole: room.phase === 'lobby' ? [] : [...you.hole], stack: you.stack },
      seats: room.seats.map((s) => ({
        seat: s.seat, role: s.role, name: s.name, stack: s.stack, folded: s.folded, allin: s.allin,
        bet: s.bet, contributed: s.contributed, lastAction: s.lastAction,
        isDealer: room.phase !== 'lobby' && s.seat === room.dealer, isTurn: room.turn === s.seat,
        cards: (s.seat === you.seat && room.phase !== 'lobby') || s.revealed ? [...s.hole] : null,
      })),
      board: room.board.slice(0, boardCount),
      street: ['לפני הפלופ', 'פלופ', 'טרן', 'ריבר', 'סוף יד'][room.street] || '',
      pot: this.#pot(room), currentBet: room.currentBet,
      minRaiseTo: Math.min(you.bet + you.stack, room.currentBet + room.minRaise),
      maxRaiseTo: you.bet + you.stack,
      toCall: Math.max(0, room.currentBet - you.bet),
      turn: room.turn, dealer: room.dealer, winners: room.winners, message: room.message,
      canStart: you.role === 'host' && !!room.seats[1].tokenHash && room.phase !== 'playing',
      friendJoined: !!room.seats[1].tokenHash,
    };
  }
}
