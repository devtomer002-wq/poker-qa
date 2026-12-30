// Authoritative room service. Runs in the Supabase Edge Function (real remote play)
// and in-page for the clearly-labelled local demo. The server is dealer/judge:
// deck and hole cards never leave it except through the filtered projection.
import { makeDeck, shuffled, bestHand, awardPots, equityMonteCarlo, rankOf, describeOwnHand, relativeStrengthText } from './engine.mjs';

export const START_STACK = 200, SMALL_BLIND = 2, BIG_BLIND = 4;
export const INVITE_TTL_MS = 2 * 60 * 60 * 1000; // invite link: 2 hours, one-time
export const ROOM_TTL_MS = 2 * 60 * 60 * 1000; // table closes after 2 hours with no activity
export const NEXT_HAND_DELAY_MS = 3000; // exactly 3 seconds between friend hands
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
    this.#normalizeRoom(room);
    return room;
  }
  #friendSeats(room) { return room.seats.filter((s) => s.role === 'friend'); }
  #waitingFriends(room) { return this.#friendSeats(room).filter((s) => !s.tokenHash); }
  #joinedFriends(room) { return this.#friendSeats(room).filter((s) => !!s.tokenHash); }
  #normalizeRoom(room) {
    // Compatibility with rooms created before multi-friend invites: the old
    // room-level invite belongs to the single friend seat, then is removed so
    // it can never be resurrected after that seat joins or is reset.
    room.totalSeats = room.seats.length;
    const friends = this.#friendSeats(room);
    if (!Number.isFinite(room.invitedFriendSeats)) room.invitedFriendSeats = Math.max(1, friends.length);
    room.friendSeats = friends.length;
    room.botSeats = room.seats.filter((s) => s.role === 'champion').length;
    if (room.nextHandAt === undefined) room.nextHandAt = null;
    if (room.nextHandPaused === undefined) room.nextHandPaused = false;
    if (room.nextHandCancelled === undefined) room.nextHandCancelled = false;
    for (const seat of friends) {
      if (seat.inviteHash === undefined) seat.inviteHash = null;
      if (seat.inviteExpiresAt === undefined) seat.inviteExpiresAt = null;
      if (seat.inviteUsedHash === undefined) seat.inviteUsedHash = null;
    }
    if (room.inviteHash && friends[0] && !friends[0].tokenHash && !friends[0].inviteHash) {
      friends[0].inviteHash = room.inviteHash;
      friends[0].inviteExpiresAt = room.inviteExpiresAt || null;
    }
    if ('inviteHash' in room) room.inviteHash = null;
    if ('inviteExpiresAt' in room) room.inviteExpiresAt = null;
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

  #lastActivityAt(room) {
    // Rooms created before this field existed fall back to their creation time.
    return Number(room.lastActivityAt ?? room.createdAt) || this.now();
  }
  #roomExpiresAt(room) { return this.#lastActivityAt(room) + ROOM_TTL_MS; }
  #assertRoomAlive(room) {
    if (this.now() >= this.#roomExpiresAt(room)) {
      throw err(410, 'room_expired', 'השולחן פג אחרי שעתיים בלי פעילות. צריך שולחן חדש וקישור הזמנה חדש מהמארח.');
    }
  }
  #touch(room) { room.lastActivityAt = this.now(); }
  #scheduleNextHand(room) {
    room.nextHandPaused = false;
    room.nextHandCancelled = false;
    room.nextHandAt = this.#waitingFriends(room).length ? null : this.now() + NEXT_HAND_DELAY_MS;
  }
  #clearNextHand(room) {
    room.nextHandAt = null;
    room.nextHandPaused = false;
    room.nextHandCancelled = false;
  }
  // Server-side deadline: any participant's state/act request after the
  // deadline deals exactly one next hand, even if the host tab is backgrounded.
  // Polling itself still does not count as activity for room expiry.
  #maybeAutoStartNextHand(room) {
    if (room.phase !== 'hand_over' || room.nextHandPaused || room.nextHandCancelled) return false;
    if (this.#waitingFriends(room).length) return false;
    if (!room.nextHandAt) {
      // Rooms already at hand_over when this version deploys get a fresh,
      // visible 3-second deadline instead of starting without warning.
      room.nextHandAt = this.now() + NEXT_HAND_DELAY_MS;
      return 'scheduled';
    }
    if (this.now() < room.nextHandAt) return false;
    this.#clearNextHand(room);
    this.#deal(room);
    this.#championsAct(room);
    return 'started';
  }

  async createRoom({ hostName, totalSeats, friendSeats, humanFriends, friendCount } = {}) {
    const total = Math.min(6, Math.max(3, Math.floor(Number(totalSeats) || 6)));
    const requestedFriends = Number(friendSeats ?? humanFriends ?? friendCount ?? 1);
    const friends = Math.min(total - 1, Math.max(1, Math.floor(Number.isFinite(requestedFriends) ? requestedFriends : 1)));
    const bots = total - 1 - friends;
    const hostToken = randomToken();
    const invites = [];
    const seats = [
      { seat: 0, role: 'host', name: cleanName(hostName, 'תומר'), tokenHash: await hashToken(hostToken) },
    ];
    for (let i = 1; i <= friends; i++) {
      const inviteToken = randomToken();
      const inviteExpiresAt = this.now() + INVITE_TTL_MS;
      invites.push({ seat: i, inviteToken, inviteExpiresAt });
      seats.push({
        seat: i, role: 'friend', name: `חבר ${i}`, tokenHash: null,
        inviteHash: await hashToken(inviteToken), inviteExpiresAt, inviteUsedHash: null,
      });
    }
    for (let i = 0; i < bots; i++) {
      seats.push({ seat: friends + 1 + i, role: 'champion', name: `אלוף ${i + 1}`, tokenHash: null });
    }
    for (const s of seats) Object.assign(s, { stack: START_STACK, hole: [], folded: true, allin: false, bet: 0, contributed: 0, acted: false, lastAction: '', revealed: false, lastSeen: this.now() });
    const room = {
      id: randomToken(9), version: 0, phase: 'lobby', totalSeats: total,
      friendSeats: friends, invitedFriendSeats: friends, botSeats: bots, seats,
      board: [], deck: [], street: 0, dealer: -1, turn: null, currentBet: 0, minRaise: BIG_BLIND,
      winners: [], nextHandAt: null, nextHandPaused: false, nextHandCancelled: false, message: friends === 1 ? 'מחכים לחבר' : `מחכים ל־${friends} חברים`, handNo: 0, processed: {}, createdAt: this.now(), lastActivityAt: this.now(),
    };
    await this.#save(room, null);
    return {
      roomId: room.id, hostSeatToken: hostToken,
      inviteToken: invites[0].inviteToken, invites,
      state: this.#project(room, seats[0]),
    };
  }

  async joinRoom({ roomId, inviteToken, name, ageConfirmed } = {}) {
    if (!ageConfirmed) throw err(400, 'age', 'צריך אישור גיל 18+');
    const room = await this.#load(roomId);
    const prev = room.version;
    const inviteHash = await hashToken(inviteToken || '');
    const friend = this.#friendSeats(room).find((s) => s.inviteHash && s.inviteHash === inviteHash);
    if (!friend) {
      const reused = this.#friendSeats(room).some((s) => s.inviteUsedHash && s.inviteUsedHash === inviteHash);
      if (reused) throw err(409, 'seat_taken', 'קישור ההזמנה כבר נוצל והכיסא תפוס');
      throw err(403, 'bad_invite', 'קישור ההזמנה לא תקף');
    }
    if (friend.tokenHash) throw err(409, 'seat_taken', 'הכיסא כבר תפוס');
    if (!friend.inviteExpiresAt || this.now() >= friend.inviteExpiresAt) {
      throw err(410, 'invite_expired', 'קישור ההזמנה פג. הוא תקף שעתיים וחד־פעמי; בקש מהמארח קישור חדש.');
    }
    this.#assertRoomAlive(room);
    const seatToken = randomToken();
    friend.tokenHash = await hashToken(seatToken);
    friend.name = cleanName(name, `חבר ${friend.seat}`);
    friend.lastSeen = this.now();
    friend.inviteHash = null; // one-time invite for this seat only
    friend.inviteUsedHash = inviteHash;
    friend.inviteExpiresAt = null;
    friend.hole = [];
    friend.revealed = false;
    if (room.phase === 'playing') {
      friend.folded = true;
      friend.acted = true;
      friend.lastAction = 'ממתין ליד הבאה';
    } else {
      friend.folded = true;
      friend.bet = 0;
      friend.contributed = 0;
      friend.lastAction = '';
    }
    if (room.phase === 'hand_over' && !room.nextHandPaused && !room.nextHandCancelled && !this.#waitingFriends(room).length) {
      room.nextHandAt = this.now() + NEXT_HAND_DELAY_MS;
    }
    const joined = this.#joinedFriends(room).length;
    const waiting = this.#waitingFriends(room).length;
    room.message = waiting ? `${friend.name} הצטרף · ${joined} מתוך ${joined + waiting} חברים` : 'כל החברים הצטרפו';
    this.#touch(room);
    await this.#save(room, prev);
    return { roomId: room.id, seatToken, seat: friend.seat, state: this.#project(room, friend) };
  }

  async getState({ roomId, seatToken } = {}) {
    const room = await this.#load(roomId);
    const seat = await this.#seatFor(room, seatToken);
    this.#assertRoomAlive(room); // polling/heartbeat does NOT extend the table
    const prev = room.version;
    seat.lastSeen = this.now();
    const autoNextHand = this.#maybeAutoStartNextHand(room);
    const rescued = !autoNextHand && this.#timeoutRescue(room);
    if (autoNextHand || rescued) await this.#save(room, prev);
    else await this.store.put(room, prev); // heartbeat lastSeen only, no version bump; lost race is fine
    const projected = this.#project(room, seat);
    if (autoNextHand === 'started') projected.autoStartedNextHand = true;
    return projected;
  }

  async start({ roomId, seatToken, replaceWaitingWithBots, fillWaitingWithBots } = {}) {
    const room = await this.#load(roomId);
    const seat = await this.#seatFor(room, seatToken);
    this.#assertRoomAlive(room);
    if (seat.role !== 'host') throw err(403, 'host_only', 'רק המארח מתחיל');
    if (room.phase === 'playing') throw err(409, 'already_playing', 'היד כבר משוחקת');
    const waiting = this.#waitingFriends(room);
    if (waiting.length && !(replaceWaitingWithBots || fillWaitingWithBots)) {
      throw err(409, 'waiting_friends', `עוד ממתינים ל־${waiting.length} חברים. אפשר להתחיל רק כשכולם הצטרפו, או להחליף במפורש את הממתינים בבוטים.`);
    }
    const prev = room.version;
    if (waiting.length) {
      let championNo = room.seats.filter((s) => s.role === 'champion').length;
      for (const waitingSeat of waiting) {
        waitingSeat.role = 'champion';
        waitingSeat.name = `אלוף ${++championNo}`;
        waitingSeat.tokenHash = null;
        waitingSeat.inviteHash = null;
        waitingSeat.inviteUsedHash = null;
        waitingSeat.inviteExpiresAt = null;
        waitingSeat.hole = [];
        waitingSeat.revealed = false;
        waitingSeat.lastAction = '';
      }
      this.#normalizeRoom(room);
    }
    this.#clearNextHand(room);
    this.#deal(room);
    this.#championsAct(room);
    this.#touch(room);
    await this.#save(room, prev);
    return this.#project(room, seat);
  }

  async controlNextHand({ roomId, seatToken, action } = {}) {
    const room = await this.#load(roomId);
    const seat = await this.#seatFor(room, seatToken);
    this.#assertRoomAlive(room);
    if (seat.role !== 'host') throw err(403, 'host_only', 'רק המארח שולט ביד הבאה');
    if (room.phase !== 'hand_over') throw err(409, 'not_hand_over', 'אין ספירה ליד הבאה עכשיו');
    if (!['pause', 'resume', 'cancel'].includes(action)) throw err(400, 'bad_next_hand_action', 'פעולת טיימר לא מוכרת');
    const prev = room.version;
    if (action === 'pause') { room.nextHandPaused = true; room.nextHandCancelled = false; room.nextHandAt = null; }
    if (action === 'cancel') { room.nextHandPaused = false; room.nextHandCancelled = true; room.nextHandAt = null; }
    if (action === 'resume') {
      room.nextHandPaused = false;
      room.nextHandCancelled = false;
      room.nextHandAt = this.#waitingFriends(room).length ? null : this.now() + NEXT_HAND_DELAY_MS;
    }
    this.#touch(room);
    await this.#save(room, prev);
    return this.#project(room, seat);
  }

  async resetSeat({ roomId, seatToken, seat: targetSeat, targetSeat: targetSeatAlt, seatNumber } = {}) {
    const room = await this.#load(roomId);
    const seat = await this.#seatFor(room, seatToken);
    this.#assertRoomAlive(room);
    if (seat.role !== 'host') throw err(403, 'host_only', 'רק המארח מאפס כיסא');
    const wanted = Number(targetSeat ?? targetSeatAlt ?? seatNumber ?? this.#friendSeats(room)[0]?.seat);
    const friend = this.#friendSeats(room).find((s) => s.seat === wanted);
    if (!friend) throw err(400, 'bad_seat', 'אפשר לאפס רק כיסא חבר');
    const prev = room.version;
    const wasTurn = room.phase === 'playing' && room.turn === friend.seat;
    friend.tokenHash = null;
    friend.name = `חבר ${friend.seat}`;
    friend.hole = [];
    friend.revealed = false;
    friend.inviteUsedHash = null;
    if (room.phase === 'playing') {
      friend.folded = true;
      friend.acted = true;
      friend.lastAction = 'ממתין לחבר חדש';
      if (wasTurn || this.#roundDone(room) || this.#active(room).length <= 1) {
        this.#advance(room);
        this.#championsAct(room);
      }
    } else {
      friend.folded = true;
      friend.bet = 0;
      friend.contributed = 0;
      friend.lastAction = '';
    }
    if (room.phase === 'hand_over') room.nextHandAt = null;
    const inviteToken = randomToken();
    friend.inviteHash = await hashToken(inviteToken);
    friend.inviteExpiresAt = this.now() + INVITE_TTL_MS;
    room.message = `כיסא חבר ${friend.seat} אופס, נוצר קישור חדש`;
    this.#touch(room);
    await this.#save(room, prev);
    return {
      seat: friend.seat, inviteToken, inviteExpiresAt: friend.inviteExpiresAt,
      invites: [{ seat: friend.seat, inviteToken, inviteExpiresAt: friend.inviteExpiresAt }],
      state: this.#project(room, seat),
    };
  }

  async act({ roomId, seatToken, actionId, expectedVersion, type, amount } = {}) {
    const room = await this.#load(roomId);
    const seat = await this.#seatFor(room, seatToken);
    this.#assertRoomAlive(room);
    const autoPrev = room.version;
    if (this.#maybeAutoStartNextHand(room)) await this.#save(room, autoPrev);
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
    this.#touch(room);
    await this.#save(room, prev);
    return this.#project(room, seat);
  }

  async advice({ roomId, seatToken } = {}) {
    const room = await this.#load(roomId);
    const seat = await this.#seatFor(room, seatToken);
    this.#assertRoomAlive(room); // advice alone does not extend the table
    if (seat.role !== 'host') throw err(403, 'advice_host_only', 'המלצות רק למארח');
    if (room.phase !== 'playing' || room.turn !== seat.seat) throw err(409, 'not_your_turn', 'המלצה רק בתורך');
    const board = room.board.slice(0, [0, 3, 4, 5][room.street]);
    const active = room.seats.filter((x) => x.seat !== seat.seat && !x.folded);
    const opponents = active.length;
    const equity = equityMonteCarlo(seat.hole, board, Math.max(1, opponents), 500, this.rng);
    const personalHand = describeOwnHand(seat.hole, board);
    const pot = this.#pot(room);
    const toCall = Math.max(0, room.currentBet - seat.bet);
    const required = toCall ? toCall / (pot + toCall) : 0;
    const opponentStacks = active.map((x) => x.stack);
    const effectiveStack = Math.min(seat.stack, opponentStacks.length ? Math.min(...opponentStacks) : seat.stack);
    const spr = pot > 0 ? effectiveStack / pot : 0;
    const maxTo = seat.bet + seat.stack;
    const minTo = Math.min(maxTo, room.currentBet + room.minRaise);
    const usefulMaxTo = Math.min(maxTo, Math.max(room.currentBet, ...active.map((x) => x.bet + x.stack), room.currentBet));
    const late = [0, 1, room.totalSeats - 1].includes((seat.seat - room.dealer + room.totalSeats) % room.totalSeats);
    // Draws from own cards + board only.
    const known = [...seat.hole, ...board];
    const suitCounts = {};
    for (const c of known) suitCounts[c[1]] = (suitCounts[c[1]] || 0) + 1;
    const flushDraw = board.length >= 3 && board.length < 5 && Math.max(...Object.values(suitCounts)) === 4;
    const ranks = new Set(known.map(rankOf));
    if (ranks.has(14)) ranks.add(1);
    let straightDraw = false;
    if (board.length >= 3 && board.length < 5) {
      for (let lo = 1; lo <= 10; lo++) {
        let n = 0;
        for (let r = lo; r < lo + 5; r++) if (ranks.has(r)) n++;
        if (n === 4) straightDraw = true;
      }
    }
    const strongDraw = flushDraw || straightDraw;
    const madeCategory = board.length >= 3 ? bestHand(known).score[0] : (rankOf(seat.hole[0]) === rankOf(seat.hole[1]) ? 1 : 0);
    const blocker = seat.hole.some((c) => rankOf(c) >= 13);
    const wet = board.length >= 3 && (Math.max(...Object.values(board.reduce((a, c) => (a[c[1]] = (a[c[1]] || 0) + 1, a), {}))) >= 3 ||
      board.filter((c) => rankOf(c) >= 10).length >= 2);
    const clampTo = (value) => Math.max(minTo, Math.min(usefulMaxTo, Math.round(value)));
    const intentFor = (kind, to, reason) => {
      const risk = Math.max(0, to - seat.bet);
      const heroBehindAfter = Math.max(0, seat.stack - risk);
      const opponentCall = active.length ? Math.max(...active.map((x) => Math.max(0, Math.min(to - x.bet, x.stack)))) : 0;
      const sprAfterCall = (pot + risk + opponentCall) > 0
        ? Math.min(heroBehindAfter, Math.max(0, effectiveStack - opponentCall)) / (pot + risk + opponentCall) : 0;
      const labels = {
        value: 'העלאת ערך — המטרה שישוו',
        thin: 'ערך דק — המטרה שישוו, וקיפול גם טוב',
        bluff: 'העלאת בלוף — המטרה שיקפלו',
        semi: 'חצי־בלוף — המטרה שיקפלו, ואם ישוו תשתפר'
      };
      const neededFoldEquity = risk / Math.max(1, pot + risk);
      return {
        kind, label: labels[kind], goal: kind === 'bluff' ? 'שיקפלו' : kind === 'semi' ? 'שיקפלו או תשתפר' : 'שישוו',
        sizing: to, risk, pot, heroBehindAfter, opponentStacks, opponentCall, effectiveStack,
        sprBefore: Number(spr.toFixed(1)), sprAfterCall: Number(sprAfterCall.toFixed(1)),
        neededFoldEquityPct: Math.round(neededFoldEquity * 100), reason,
        shortText: `${labels[kind]} · ל־${to} · קופה ${pot} · נשאר לך ${heroBehindAfter} · יריב מוסיף עד ${opponentCall} · SPR ${spr.toFixed(1)}→${sprAfterCall.toFixed(1)}`,
        detailText: `${labels[kind]} ל־${to}. ${reason} קופה ${pot}, מסכן עוד ${risk}, נשאר לך ${heroBehindAfter} מאחור. ` +
          `ערימות יריבים פעילים ${opponentStacks.join('/') || seat.stack}, ערימה אפקטיבית ${effectiveStack}, ` +
          `יריב שמשווה מוסיף עד ${opponentCall}, SPR כ־${spr.toFixed(1)} ויהיה כ־${sprAfterCall.toFixed(1)} אחרי השוואה.` +
          (kind === 'bluff' || kind === 'semi' ? ` צריך כ־${Math.round(neededFoldEquity * 100)}% קיפולים.` : '')
      };
    };
    const valueTo = (thin = false) => {
      let fraction = thin ? 0.38 : equity >= 0.78 ? 0.7 : equity >= 0.66 ? 0.56 : 0.46;
      if (wet && !thin) fraction += 0.08;
      if (!wet && board.length >= 3) fraction -= 0.05;
      if (opponents >= 3 && !thin) fraction += 0.04;
      if (room.street === 3) fraction += 0.05;
      if (spr > 6 && thin) fraction -= 0.04;
      const target = toCall > 0
        ? Math.max(room.currentBet * (thin ? 2.3 : 2.6), room.currentBet + pot * fraction)
        : Math.max(BIG_BLIND, pot * fraction);
      return clampTo(target);
    };
    const bluffTo = () => clampTo(toCall > 0
      ? Math.max(room.currentBet * 2.3, room.currentBet + pot * 0.55)
      : Math.max(BIG_BLIND, pot * (room.street === 3 ? 0.62 : 0.5)));
    let headline, detail, raiseIntent = null, action = 'check';
    const canRaise = usefulMaxTo > room.currentBet && seat.stack > toCall;
    if (canRaise && strongDraw && equity < 0.72 && equity >= 0.28 && opponents <= 2 && late && room.street < 3) {
      const to = bluffTo();
      raiseIntent = intentFor('semi', to, 'אם יקפלו זכית עכשיו; אם ישוו, המשיכה עוד יכולה להשתפר.');
      action = 'raise'; headline = `חצי־בלוף ל־${to} — שיקפלו או תשתפר`; detail = raiseIntent.detailText;
    } else if (canRaise && equity >= 0.78 && equity >= required + 0.14) {
      const to = valueTo(false);
      raiseIntent = intentFor('value', to, 'הסכום נבחר כדי שיד חלשה יותר עוד תשווה ותשלם, בלי להבריח אותה.');
      action = 'raise'; headline = `${toCall ? 'העלאת ערך' : 'הימור ערך'} ל־${to} — שישוו`; detail = raiseIntent.detailText;
    } else if (canRaise && equity >= 0.58 && equity >= required + 0.08 && madeCategory >= 1) {
      const to = valueTo(true);
      raiseIntent = intentFor('thin', to, 'זו לא יד חזקה מאוד: סכום קטן יותר כדי שיד חלשה תשווה, וקיפול של יד עם סיכוי גם טוב.');
      action = 'raise'; headline = `ערך דק ל־${to} — שישוו, וקיפול גם טוב`; detail = raiseIntent.detailText;
    } else if (canRaise && equity <= 0.36 && opponents === 1 && late && board.length >= 3 &&
      (blocker || wet) && seat.stack > pot * 0.8) {
      const to = bluffTo();
      const needed = (to - seat.bet) / Math.max(1, pot + (to - seat.bet));
      if (needed <= 0.42) {
        raiseIntent = intentFor('bluff', to, 'הסכום הוא הקטן שמפעיל לחץ מספיק לקיפול, בלי לסכן יותר מהנדרש.');
        action = 'raise'; headline = `${toCall ? 'העלאת בלוף' : 'הימור בלוף'} ל־${to} — שיקפלו`; detail = raiseIntent.detailText;
      }
    }
    if (!headline) {
      if (!toCall) { action = 'check'; headline = 'צ׳ק'; detail = equity >= 0.45 ? 'יד בינונית: שליטה בקופה בלי לנפח אותה בלי יתרון ברור.' : 'אין מחיר לשלם ואין סיפור בלוף מספיק טוב; שמור צ׳יפים.'; }
      else if (equity >= required + 0.03) { action = 'call'; headline = `להשוות ${toCall}`; detail = 'המחיר הוגן מול הסיכוי; העלאה הייתה מקפלת בעיקר ידיים חלשות.'; }
      else { action = 'fold'; headline = 'קיפול'; detail = 'המחיר גבוה מהסיכוי ואין מספיק קיפולים לבלוף; שמור ז׳טונים למצב טוב יותר.'; }
    }
    const relativeEquity = Math.max(0, equity - (toCall ? 0.07 : 0) - (opponents >= 3 && toCall ? 0.03 : 0));
    const relativeStrength = relativeStrengthText({ equity: relativeEquity, opponents: Math.max(1, opponents), facingBet: toCall > 0 });
    detail = `${personalHand.text}. ${relativeStrength}. ${detail}`;
    const shortLine = action === 'fold' ? 'קיפול · המחיר גבוה מהסיכוי'
      : action === 'check' ? 'צ׳ק · אין יתרון ברור כרגע'
      : action === 'call' ? `השוואה ${toCall} · סיכוי טוב למחיר`
      : raiseIntent?.kind === 'semi' ? `חצי־בלוף ל־${raiseIntent.sizing} · קיפול או שיפור`
      : raiseIntent?.kind === 'bluff' ? `בלוף ל־${raiseIntent.sizing} · שיקפלו בלי סיכון מיותר`
      : raiseIntent?.kind === 'thin' ? `ערך דק ל־${raiseIntent.sizing} · שישוו או יקפלו`
      : `${toCall ? 'העלאת ערך' : 'הימור ערך'} ל־${raiseIntent?.sizing || 0} · שישוו מיד חלשה`;
    return {
      headline, shortLine: shortLine.slice(0, 45), detail, action, raiseIntent, personalHand, relativeStrength,
      equityPct: Math.round(equity * 100), requiredPct: Math.round(required * 100),
      pot, heroStack: seat.stack, opponentStacks, effectiveStack, spr: Number(spr.toFixed(1))
    };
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
    this.#scheduleNextHand(room);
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
      v: room.version, phase: room.phase, roomId: room.id, handNo: room.handNo,
      you: { seat: you.seat, role: you.role, name: you.name, hole: room.phase === 'lobby' ? [] : [...you.hole], stack: you.stack },
      seats: room.seats.map((s) => ({
        seat: s.seat, role: s.role, name: s.name, stack: s.stack, folded: s.folded, allin: s.allin,
        bet: s.bet, contributed: s.contributed, lastAction: s.lastAction,
        joined: s.role !== 'friend' || !!s.tokenHash,
        waiting: s.role === 'friend' && !s.tokenHash,
        inviteExpiresAt: you.role === 'host' && s.role === 'friend' && !s.tokenHash ? s.inviteExpiresAt : null,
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
      totalSeats: room.totalSeats,
      friendSeats: this.#friendSeats(room).length,
      invitedFriendSeats: room.invitedFriendSeats,
      botSeats: room.seats.filter((s) => s.role === 'champion').length,
      joinedFriendCount: this.#joinedFriends(room).length,
      waitingFriendCount: this.#waitingFriends(room).length,
      waitingFriendSeats: this.#waitingFriends(room).map((s) => s.seat),
      allFriendsJoined: this.#waitingFriends(room).length === 0,
      canStart: you.role === 'host' && this.#waitingFriends(room).length === 0 && room.phase !== 'playing',
      canStartWithBots: you.role === 'host' && this.#waitingFriends(room).length > 0 && room.phase !== 'playing',
      friendJoined: this.#joinedFriends(room).length > 0,
      serverNow: this.now(),
      nextHandAt: room.phase === 'hand_over' ? room.nextHandAt : null,
      nextHandInMs: room.phase === 'hand_over' && room.nextHandAt ? Math.max(0, room.nextHandAt - this.now()) : null,
      nextHandPaused: room.phase === 'hand_over' && !!room.nextHandPaused,
      nextHandCancelled: room.phase === 'hand_over' && !!room.nextHandCancelled,
      roomExpiresAt: this.#roomExpiresAt(room),
      inviteExpiresAt: you.role === 'host'
        ? (this.#waitingFriends(room).map((s) => s.inviteExpiresAt).filter(Boolean).sort((a, b) => a - b)[0] ?? null)
        : null,
    };
  }
}
