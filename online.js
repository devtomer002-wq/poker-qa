// ממשק לקוח לחדר פוקר ללמידה עם חברים — בלי כסף.
// שני מצבים:
// 1) functionUrl ריק ב-online-config.js — הדגמה מקומית עם PokerRoomService בתוך הדף.
// 2) functionUrl מלא — fetch POST JSON {op, ...} לשרת, polling חכם (1.5–4 שניות לפי מצב)
//    + האזנת Realtime broadcast {v} בלבד אם אפשר; polling תמיד נשאר גיבוי.

import { describeOwnHand } from './online/engine.mjs';

const config = window.POKER_ONLINE_CONFIG || {};
const FUNCTION_URL = (config.functionUrl || '').trim();
const ANON_KEY = (config.anonKey || '').trim();
const DEMO = !FUNCTION_URL;

const appEl = document.getElementById('app');
const errorEl = document.getElementById('error-box');
const noticeEl = document.getElementById('notice-box');
const demoBannerEl = document.getElementById('demo-banner');
const modeChipEl = document.getElementById('mode-chip');

// ---------- מצב מקומי ----------
let demoService = null;              // מופע PokerRoomService במצב הדגמה
const creds = { host: null, friends: {} }; // host: {roomId, seatToken, invites:[{seat,inviteToken}]}; friends[seat]: {roomId, seatToken}
let activeRole = null;               // 'host' | 'friend-<seat>' — איזו תצוגה פעילה
let state = null;                    // ה-state האחרון מהשירות
let busy = false;
let pendingLabel = ''; // v0.38.0: פעולה נשלחה, כפתורים נעולים עד אישור/מצב חדש
let soundBaselinePending = false; // חזרה מניתוק/רקע: מצב ראשון בלי replay
let pollTimer = null;
let pollInFlight = false;
let pollQueued = false;
let pollFailures = 0;
let realtimeWs = null;
let realtimeRoomId = null;
let realtimeHeartbeat = null;
let advice = null;                   // המלצה פתוחה (מארח בלבד)
let adviceContextKey = null;
/* v0.38.4: נעיצת המלצה (מארח בלבד, נשמרת מקומית). כשנעוץ, השורה
   הקצרה נטענת ומוצגת אוטומטית בכל תור/רחוב/יד עד ביטול נעיצה;
   פירוט נפתח רק בלחיצה על ההמלצה. חבר בלי כפתור ובלי בקשת המלצה. */
const ADVICE_PIN_KEY = 'poker-advice-pinned-v1';
function loadAdvicePinned() {
  try { return localStorage.getItem(ADVICE_PIN_KEY) === '1'; } catch { return false; }
}
let advicePinned = loadAdvicePinned();
let adviceRequestKey = null;
let adviceRequestPromise = null;
let adviceAutoFailedKey = null;
let adviceGeneration = 0; // ביטול נעיצה/יציאה פוסלים תשובה שבדרך
let raiseAmount = null;              // נשמר בין רינדורים כדי לא לאפס סליידר
let raiseOpen = false;               // בורר העלאה פתוח בתוך אזור הכפתורים
let drawerOpen = null;               // 'invites' | 'advice' | 'demo' — מגירה צפה, לא דוחפת כפתורים
let joinParams = parseJoinHash();    // {roomId, inviteToken} מהקישור, אם יש
let expiredNotice = null;            // הודעת פג תוקף במסך הפתיחה (מארח יוצר חדש / חבר מבקש קישור)
let stateReceivedAt = 0;             // לחישוב זמן נותר מול שעון השרת
let onlineNextHand = null;           // {key,timer,refreshing} — המועד נקבע בשרת, בדיוק 3 שניות
function cancelOnlineNextHand() {
  if (onlineNextHand && onlineNextHand.timer) clearInterval(onlineNextHand.timer);
  onlineNextHand = null;
}
function onlineNextHandLeft() {
  if (!state || state.phase !== 'hand_over' || state.nextHandPaused || state.nextHandCancelled || state.nextHandAt === null) return null;
  const serverNowAtReceipt = Number(state.serverNow) || Date.now();
  const elapsed = Math.max(0, Date.now() - stateReceivedAt);
  const remaining = Number.isFinite(Number(state.nextHandInMs))
    ? Number(state.nextHandInMs) - elapsed
    : Number(state.nextHandAt) - (serverNowAtReceipt + elapsed);
  if (!Number.isFinite(remaining)) return 3;
  return Math.min(3, Math.max(0, Math.ceil(remaining / 1000)));
}
function scheduleOnlineNextHand() {
  if (!state || state.phase !== 'hand_over' || !activeCred()) { cancelOnlineNextHand(); return; }
  const key = `${state.roomId}|${state.handNo ?? state.v}|${state.nextHandAt ?? ''}|${state.nextHandPaused ? 'p' : ''}|${state.nextHandCancelled ? 'c' : ''}`;
  if (onlineNextHand && onlineNextHand.key === key) return;
  cancelOnlineNextHand();
  const countdown = { key, timer: null, refreshing: false };
  onlineNextHand = countdown;
  countdown.timer = setInterval(() => {
    if (onlineNextHand !== countdown) return;
    const left = onlineNextHandLeft();
    const el = document.querySelector('[data-online-next-count]');
    if (el && left !== null) el.textContent = String(left);
    // Any active participant refreshes at the server deadline; that state
    // request deals the next hand server-side even if the host tab is hidden.
    if (left === 0 && !busy && !countdown.refreshing) {
      countdown.refreshing = true;
      refreshState().catch(() => {}).finally(() => { countdown.refreshing = false; });
    }
  }, 200);
}
function onlineNextHandHtml() {
  if (!state || state.phase !== 'hand_over') return '';
  if (state.nextHandPaused || state.nextHandCancelled) {
    const label = state.nextHandPaused ? 'הספירה ליד הבאה מושהית' : 'המעבר האוטומטי ליד הבאה בוטל';
    if (!isHostView()) return `<div class="next-hand-countdown" role="status"><strong>${label}</strong><span>ממתין למארח</span></div>`;
    return `<div class="next-hand-countdown" role="status"><strong>${label}</strong>
      <button type="button" data-action="next-hand-now" ${busy || !state.canStart ? 'disabled' : ''}>יד הבאה</button>
      <button type="button" data-action="next-hand-resume" ${busy ? 'disabled' : ''}>המשך ספירה</button>
    </div>`;
  }
  const left = onlineNextHandLeft();
  if (left === null) {
    return `<div class="next-hand-countdown" role="status"><strong>ממתין לחבר שיצטרף</strong><span>הספירה תתחיל כשכל הכיסאות מלאים</span></div>`;
  }
  if (!isHostView()) {
    return `<div class="next-hand-countdown" role="status" aria-live="polite"><strong>יד הבאה בעוד <span data-online-next-count>${left}</span></strong><span>מתחילה אוטומטית</span></div>`;
  }
  return `<div class="next-hand-countdown" role="status" aria-live="polite">
    <strong>יד הבאה בעוד <span data-online-next-count>${left}</span></strong>
    <button type="button" data-action="next-hand-now" ${busy || !state.canStart ? 'disabled' : ''}>יד הבאה</button>
    <button type="button" data-action="next-hand-pause" ${busy ? 'disabled' : ''}>השהיה</button>
    <button type="button" data-action="next-hand-cancel" ${busy ? 'disabled' : ''}>ביטול</button>
  </div>`;
}
const formValues = { hostName: 'תומר', totalSeats: 6, friendSeats: 3, joinName: '', ageConfirmed: false, manualRoomId: '', manualInviteToken: '' };

// ---------- עזרי תצוגה ----------
function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}
function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n.toLocaleString('he-IL') : esc(value);
}
function pct(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return null;
  return (Math.round(n * 10) / 10).toLocaleString('he-IL') + '%';
}
function showError(err) {
  const message = (err && err.message) ? err.message : 'משהו השתבש. נסה שוב.';
  errorEl.textContent = message;
  errorEl.hidden = false;
}
function clearError() { errorEl.hidden = true; errorEl.textContent = ''; }
let noticeTimer = null;
function showNotice(text) {
  noticeEl.textContent = text;
  noticeEl.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { noticeEl.hidden = true; }, 3500);
}

function isExpiryError(err) {
  return !!err && (err.code === 'room_expired' || err.code === 'invite_expired' || err.status === 410);
}
function handleExpired(err) {
  cancelOnlineNextHand();
  const wasHost = activeRole === 'host';
  const roomId = (activeCred() && activeCred().roomId) || (joinParams && joinParams.roomId) || null;
  stopPolling();
  if (roomId) clearStoredSeat(roomId);
  creds.host = null;
  creds.friends = {};
  activeRole = null;
  lastOnlineSoundSnapshot = null;
  state = null;
  advice = null;
  adviceContextKey = null;
  raiseAmount = null;
  joinParams = null;
  expiredNotice = err && err.code === 'invite_expired'
    ? 'קישור ההזמנה פג. הוא תקף שעתיים וחד־פעמי — בקש מהמארח ליצור קישור חדש ולשלוח לך אותו.'
    : wasHost
      ? 'השולחן פג אחרי שעתיים בלי פעילות. אפשר ליצור כאן חדר חדש וקישור הזמנה חדש.'
      : 'השולחן פג אחרי שעתיים בלי פעילות. בקש מהמארח ליצור שולחן חדש ולשלוח לך קישור הזמנה חדש.';
  try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch { /* ignore */ }
  clearError();
  render();
}
function remainingMs(expiresAt) {
  if (!expiresAt || !state) return null;
  const serverNow = Number(state.serverNow) || Date.now();
  return expiresAt - (serverNow + (Date.now() - stateReceivedAt));
}
function remainingText(expiresAt) {
  const ms = remainingMs(expiresAt);
  if (ms === null) return '';
  if (ms <= 0) return 'פג';
  const mins = Math.ceil(ms / 60000);
  if (mins < 60) return `עוד ${mins} דק׳`;
  const h = Math.floor(mins / 60), m = mins % 60;
  return m ? `עוד ${h} ש׳ ו־${m} דק׳` : `עוד ${h} ש׳`;
}
function expiryLineHtml() {
  // למארח בלבד, שורה אחת קטנה: זמן נותר לקישור ולשולחן.
  if (!isHostView() || !state) return '';
  const parts = [];
  if (state.inviteExpiresAt) parts.push(`הזמנה שפגה ראשונה: <span data-expiry="invite">${esc(remainingText(state.inviteExpiresAt))}</span>`);
  if (state.roomExpiresAt) parts.push(`שולחן נסגר בלי פעילות: <span data-expiry="room">${esc(remainingText(state.roomExpiresAt))}</span>`);
  return parts.length ? `<p class="expiry-line" aria-live="off">${parts.join(' · ')}</p>` : '';
}
setInterval(() => {
  if (!state) return;
  document.querySelectorAll('[data-expiry]').forEach((el) => {
    if (el.dataset.expiry === 'invite-seat') {
      const seat = (state.seats || []).find((x) => x.seat === Number(el.dataset.seat));
      el.textContent = seat ? remainingText(seat.inviteExpiresAt) : '';
    } else {
      el.textContent = remainingText(el.dataset.expiry === 'invite' ? state.inviteExpiresAt : state.roomExpiresAt);
    }
  });
}, 30000);

const SUITS = {
  s: { symbol: '♠', name: 'עלה', red: false },
  h: { symbol: '♥', name: 'לב', red: true },
  d: { symbol: '♦', name: 'יהלום', red: true },
  c: { symbol: '♣', name: 'תלתן', red: false }
};
const RANKS = { A: 'אס', K: 'מלך', Q: 'מלכה', J: 'נסיך', T: '10' };

function cardHtml(code, mini) {
  const cls = mini ? 'card mini' : 'card';
  if (!code) return `<div class="${cls} empty" aria-hidden="true"></div>`;
  const m = /^([2-9TJQKA])([shdc])$/.exec(String(code));
  if (!m) return `<div class="${cls} black"><span class="rank">${esc(code)}</span></div>`;
  const rankLabel = m[1] === 'T' ? '10' : m[1];
  const rankName = RANKS[m[1]] || m[1];
  const suit = SUITS[m[2]];
  const label = `${rankName} ${suit.name}`;
  return `<div class="${cls} ${suit.red ? 'red' : 'black'}" role="img" aria-label="${esc(label)}" title="${esc(label)}"><span class="rank">${rankLabel}</span><span class="suit">${suit.symbol}</span></div>`;
}
function cardBackHtml() {
  return '<div class="card mini back" role="img" aria-label="קלף סגור"></div>';
}

const ROLE_LABELS = { host: 'מארח', friend: 'חבר', champion: 'אלוף' };
const STREET_LABELS = {
  preflop: 'לפני הפלופ', flop: 'פלופ', turn: 'טרן', river: 'ריבר', showdown: 'חשיפת קלפים'
};
const ACTION_LABELS = {
  fold: 'קיפל', check: 'צ׳ק', call: 'השווה', raise: 'העלה', bet: 'הימר',
  allin: 'כל הערימה', 'all-in': 'כל הערימה', blind: 'בליינד', small_blind: 'בליינד קטן', big_blind: 'בליינד גדול'
};
function actionLabel(raw) {
  if (!raw) return '';
  return ACTION_LABELS[String(raw).toLowerCase()] || String(raw);
}

// ---------- אחסון כיסא: localStorage לחזרה אחרי סגירה/רענון, sessionStorage גיבוי ----------
function seatStorageKey(roomId) { return `poker-online:seat:${roomId}`; }
function normalizeInvites(invites, legacyToken) {
  if (Array.isArray(invites)) {
    return invites.filter((x) => x && x.inviteToken).map((x) => ({
      seat: Number(x.seat) || 1, inviteToken: x.inviteToken, inviteExpiresAt: x.inviteExpiresAt || null,
    }));
  }
  return legacyToken ? [{ seat: 1, inviteToken: legacyToken, inviteExpiresAt: null }] : [];
}
function seatStores() {
  const stores = [];
  try { if (typeof localStorage !== 'undefined') stores.push(localStorage); } catch { /* ignore */ }
  try { if (typeof sessionStorage !== 'undefined') stores.push(sessionStorage); } catch { /* ignore */ }
  return stores;
}
function storeSeat(roomId, seatToken, invites) {
  const list = normalizeInvites(invites, typeof invites === 'string' ? invites : null);
  const payload = JSON.stringify({
    seatToken, invites: list, inviteToken: list[0]?.inviteToken || null, savedAt: Date.now(),
  });
  seatStores().forEach((store) => {
    try {
      store.setItem(seatStorageKey(roomId), payload);
      store.setItem('poker-online:last-room', roomId);
    } catch { /* אחסון חסום — ממשיכים בלי שמירה */ }
  });
}
function friendRole(seat) { return `friend-${seat}`; }
function seatFromRole(role) {
  const m = /^friend-(\d+)$/.exec(String(role || ''));
  return m ? Number(m[1]) : null;
}
function hostInvite(seat) {
  return creds.host?.invites?.find((x) => x.seat === Number(seat)) || null;
}
function setHostInvite(seat, inviteToken, inviteExpiresAt) {
  if (!creds.host) return;
  creds.host.invites = (creds.host.invites || []).filter((x) => x.seat !== Number(seat));
  creds.host.invites.push({ seat: Number(seat), inviteToken, inviteExpiresAt: inviteExpiresAt || null });
  creds.host.invites.sort((a, b) => a.seat - b.seat);
}
function readStoredSeat(roomId) {
  for (const store of seatStores()) {
    try {
      const raw = store.getItem(seatStorageKey(roomId));
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      // טוקן ישן מאוד לא מחזיר לשולחן שפג מזמן; שולחן חי מתעדכן בכל שמירה.
      if (parsed && parsed.seatToken && !(parsed.savedAt && Date.now() - parsed.savedAt > 12 * 60 * 60 * 1000)) return parsed;
    } catch { /* ממשיכים למאגר הבא */ }
  }
  return null;
}
function readLastRoom() {
  for (const store of seatStores()) {
    try { const roomId = store.getItem('poker-online:last-room'); if (roomId) return roomId; } catch { /* ignore */ }
  }
  return null;
}
function clearStoredSeat(roomId) {
  seatStores().forEach((store) => {
    try {
      store.removeItem(seatStorageKey(roomId));
      if (store.getItem('poker-online:last-room') === roomId) store.removeItem('poker-online:last-room');
    } catch { /* ignore */ }
  });
}

// ---------- קישור הזמנה ----------
function parseJoinHash() {
  const m = /^#join=(.+)$/.exec(window.location.hash || '');
  if (!m) return null;
  const raw = m[1];
  const dot = raw.indexOf('.');
  if (dot <= 0 || dot === raw.length - 1) return null;
  try {
    return {
      roomId: decodeURIComponent(raw.slice(0, dot)),
      inviteToken: decodeURIComponent(raw.slice(dot + 1))
    };
  } catch { return null; }
}
function inviteUrl(roomId, inviteToken) {
  const base = window.location.href.split('#')[0];
  return `${base}#join=${encodeURIComponent(roomId)}.${encodeURIComponent(inviteToken)}`;
}

// ---------- שכבת שירות: הדגמה מקומית או שרת ----------
async function ensureDemoService() {
  if (demoService) return demoService;
  let mod;
  try {
    mod = await import('./online/service.mjs');
  } catch {
    const err = new Error('שירות ההדגמה המקומי (online/service.mjs) עדיין לא זמין בדף הזה. צריך לפתוח את הדף דרך שרת מקומי, אחרי שהשירות נוסף.');
    err.code = 'demo_service_missing';
    throw err;
  }
  if (!mod || typeof mod.PokerRoomService !== 'function') {
    throw new Error('שירות ההדגמה המקומי לא נטען כראוי (חסר PokerRoomService).');
  }
  demoService = new mod.PokerRoomService();
  return demoService;
}

async function remoteCall(op, payload) {
  const headers = { 'Content-Type': 'application/json' };
  if (ANON_KEY) {
    headers.apikey = ANON_KEY;
    headers.Authorization = `Bearer ${ANON_KEY}`;
  }
  let res;
  try {
    res = await fetch(FUNCTION_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify({ op, ...payload })
    });
  } catch {
    throw new Error('אין חיבור לשרת. בדוק את האינטרנט ונסה שוב.');
  }
  let data = null;
  try { data = await res.json(); } catch { /* תשובה לא-JSON */ }
  if (!res.ok) {
    const message = (data && (data.message || data.error)) || 'השרת החזיר שגיאה. נסה שוב.';
    const err = new Error(message);
    err.status = res.status;
    err.code = (data && data.code) || null;
    throw err;
  }
  if (data && data.data && !data.state && data.v === undefined) return data.data;
  return data;
}

const api = {
  async createRoom(args) {
    if (DEMO) return (await ensureDemoService()).createRoom(args);
    return remoteCall('create', args);
  },
  async joinRoom(args) {
    if (DEMO) return (await ensureDemoService()).joinRoom(args);
    return remoteCall('join', args);
  },
  async getState(args) {
    if (DEMO) return (await ensureDemoService()).getState(args);
    return remoteCall('state', args);
  },
  async act(args) {
    if (DEMO) return (await ensureDemoService()).act(args);
    return remoteCall('act', args);
  },
  async advice(args) {
    if (DEMO) return (await ensureDemoService()).advice(args);
    return remoteCall('advice', args);
  },
  async start(args) {
    if (DEMO) return (await ensureDemoService()).start(args);
    return remoteCall('start', args);
  },
  async resetSeat(args) {
    if (DEMO) return (await ensureDemoService()).resetSeat(args);
    return remoteCall('reset-seat', args);
  },
  async controlNextHand(args) {
    if (DEMO) return (await ensureDemoService()).controlNextHand(args);
    return remoteCall('next-hand', args);
  }
};

function activeCred() {
  if (activeRole === 'host') return creds.host;
  const seat = seatFromRole(activeRole);
  return seat === null ? null : (creds.friends[seat] || null);
}
function isHostView() { return state && state.you && state.you.role === 'host'; }
function isMyTurn() {
  return state && state.phase === 'playing' && state.you && state.turn === state.you.seat;
}
function adviceKeyFor(s) {
  if (!s) return null;
  const hole = (s.you && s.you.hole) ? s.you.hole.join(',') : '';
  // v0.38.4: ההקשר כולל קופה/הימור/הימורי כיסאות, כדי שהעלאה חוזרת
  // באותו רחוב לא תשאיר המלצה ישנה ולא תמנע טעינה אוטומטית חדשה.
  const seats = (s.seats || []).map((x) => [x.seat, x.bet ?? '', x.stack ?? '', x.folded ? 1 : 0, x.allin ? 1 : 0].join(':')).join(',');
  return [s.roomId || '', s.handNo ?? '', s.phase, s.street || '', (s.board || []).join(','), hole,
    s.turn ?? '', s.pot ?? '', s.currentBet ?? '', s.toCall ?? '', seats].join('|');
}
function meFoldedIn(s) {
  return !!s && s.phase === 'playing' && !!(s.seats || []).find((seat) => seat.seat === s.you?.seat)?.folded;
}
function canAutoAdvice() {
  return advicePinned && isHostView() && isMyTurn() && !meFoldedIn(state);
}
function maybeAutoAdvice() {
  if (!canAutoAdvice()) return;
  const key = adviceKeyFor(state);
  if (advice && adviceContextKey === key) return;
  if (adviceRequestKey === key || adviceAutoFailedKey === key) return;
  fetchAdvice({ openDetail: false, auto: true }).catch(() => { /* שקט: לא מציפים שגיאה בכל polling */ });
}
function setAdvicePinned(pinned) {
  advicePinned = !!pinned;
  try { localStorage.setItem(ADVICE_PIN_KEY, advicePinned ? '1' : '0'); } catch { /* אחסון חסום: ממשיכים בלי שמירה */ }
  if (!advicePinned) {
    adviceGeneration += 1;
    advice = null;
    adviceContextKey = null;
    adviceAutoFailedKey = null;
    if (drawerOpen === 'advice') drawerOpen = null;
  }
  render();
  maybeAutoAdvice(); // נעיצה מציגה שורה קצרה בלבד, בלי פירוט
}

// ---------- עדכון מצב ----------
let lastOnlineSoundSnapshot = null;
function onlineSoundSnapshot(s) {
  if (!s || !s.you) return null;
  const actions = {};
  const actors = {};
  (s.seats || []).forEach((seat) => {
    const actor = seat.seat === s.you.seat ? 'me' : seat.role === 'champion' ? 'bot' : 'friend';
    actors[seat.seat] = actor;
    actions[seat.seat] = { label: seat.lastAction || '', allin: !!seat.allin && /אול/.test(seat.lastAction || ''), actor };
  });
  return {
    handId: s.handNo ?? null,
    phase: s.phase,
    boardCount: Array.isArray(s.board) ? s.board.length : 0,
    turnSeat: s.phase === 'playing' ? (s.turn ?? null) : null,
    mySeat: s.you.seat,
    spectating: s.phase === 'playing' && !!(s.seats || []).find((seat) => seat.seat === s.you.seat)?.folded,
    winners: (s.winners || []).map((w) => w.seat),
    winAmount: (s.winners || [])
      .filter((w) => w.seat === s.you.seat)
      .reduce((sum, w) => sum + (Number(w.amount) || 0), 0),
    actors,
    actions
  };
}
function applyState(newState) {
  if (!newState || typeof newState !== 'object') {
    throw new Error('התקבל מצב לא תקין מהשירות.');
  }
  // v0.38.2: באותו חדר, מצב ישן מהנוכחי לא דורס אותו (תגובות שרת מחוץ לסדר).
  if (state && newState.roomId === state.roomId &&
      Number.isFinite(Number(newState.v)) && Number.isFinite(Number(state.v)) &&
      Number(newState.v) < Number(state.v)) return;
  const soundSnapshot = onlineSoundSnapshot(newState);
  if (soundBaselinePending) {
    // חזרה מניתוק/רקע/רענון: המצב הראשון הוא baseline, בלי replay ישן.
    soundBaselinePending = false;
  } else if (window.PokerSounds) {
    window.PokerSounds.playTransition(lastOnlineSoundSnapshot, soundSnapshot);
  }
  lastOnlineSoundSnapshot = soundSnapshot;
  state = newState;
  stateReceivedAt = Date.now();
  scheduleOnlineNextHand();
  // המלצה נסגרת ביד/תור חדש, ולא מוצגת לחבר בשום מקרה.
  const meFolded = state.phase === 'playing' && !!(state.seats || []).find((seat) => seat.seat === state.you?.seat)?.folded;
  if (advice && (meFolded || !isHostView() || adviceKeyFor(state) !== adviceContextKey)) {
    advice = null;
    adviceContextKey = null;
    if (drawerOpen === 'advice') drawerOpen = null;
  }
  render();
  managePolling();
  maybeAutoAdvice(); // v0.38.4: נעוץ — שורה קצרה אוטומטית בתור/רחוב/יד חדשים
}

function pollIntervalMs() {
  if (!state) return 2000;
  if (state.phase === 'hand_over') return 500;
  if (state.phase === 'lobby') return 1500;
  if (state.phase === 'playing' && !isMyTurn()) return 2000;
  return 4000; // התור שלי: רק חילוץ/שינויים חיצוניים, לא מעמיסים
}
function stopPolling() {
  if (pollTimer) { clearTimeout(pollTimer); pollTimer = null; }
  pollQueued = false;
  stopRealtime();
}
function schedulePoll(delayMs) {
  if (DEMO || !activeCred() || !state) return;
  if (pollTimer) clearTimeout(pollTimer);
  pollTimer = setTimeout(() => { pollTimer = null; pollOnce(); }, delayMs ?? pollIntervalMs());
}
function managePolling() {
  const shouldPoll = !DEMO && !!activeCred() && !!state;
  if (!shouldPoll) { stopPolling(); return; }
  ensureRealtime();
  if (!pollTimer && !pollInFlight) schedulePoll();
}

// Realtime: האזנה ל-broadcast {v} בלבד דרך WebSocket גולמי (בלי ספרייה, בלי סודות —
// רק המפתח הציבורי). כל הודעה רק מפעילה רענון state רגיל ומסונן מהשרת.
// אם החיבור נכשל, polling החכם ממשיך כרגיל.
function stopRealtime() {
  if (realtimeHeartbeat) { clearInterval(realtimeHeartbeat); realtimeHeartbeat = null; }
  if (realtimeWs) { try { realtimeWs.close(); } catch { /* ignore */ } realtimeWs = null; }
  realtimeRoomId = null;
}
function ensureRealtime() {
  const cred = activeCred();
  const supabaseUrl = (config.supabaseUrl || '').trim();
  if (DEMO || !cred || !supabaseUrl || !ANON_KEY || typeof WebSocket === 'undefined') return;
  if (realtimeWs && realtimeRoomId === cred.roomId &&
      (realtimeWs.readyState === WebSocket.OPEN || realtimeWs.readyState === WebSocket.CONNECTING)) return;
  stopRealtime();
  realtimeRoomId = cred.roomId;
  let ws;
  try {
    const wsBase = supabaseUrl.replace(/^http/, 'ws').replace(/\/$/, '');
    ws = new WebSocket(`${wsBase}/realtime/v1/websocket?apikey=${encodeURIComponent(ANON_KEY)}&vsn=1.0.0`);
  } catch { realtimeRoomId = null; return; }
  realtimeWs = ws;
  ws.onopen = () => {
    try {
      ws.send(JSON.stringify({
        topic: `realtime:poker-room-${cred.roomId}`,
        event: 'phx_join',
        payload: { config: { broadcast: { self: false }, presence: { key: '' }, private: false } },
        ref: '1'
      }));
    } catch { /* polling covers */ }
    realtimeHeartbeat = setInterval(() => {
      try { ws.send(JSON.stringify({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: String(Date.now()) })); } catch { /* ignore */ }
    }, 25000);
  };
  ws.onmessage = (event) => {
    try {
      const msg = JSON.parse(event.data);
      if (msg && msg.event === 'broadcast' && msg.payload && msg.payload.event === 'v') pollOnce();
    } catch { /* ignore */ }
  };
  ws.onclose = () => {
    if (realtimeWs === ws) { realtimeWs = null; realtimeRoomId = null; }
    if (realtimeHeartbeat) { clearInterval(realtimeHeartbeat); realtimeHeartbeat = null; }
  };
  ws.onerror = () => { try { ws.close(); } catch { /* ignore */ } };
}

async function pollOnce() {
  const cred = activeCred();
  if (DEMO || !cred || !state) return;
  if (pollInFlight || busy) { pollQueued = true; return; }
  if (document.hidden) { schedulePoll(2000); return; }
  pollInFlight = true;
  try {
    const fresh = await api.getState({ roomId: cred.roomId, seatToken: cred.seatToken });
    pollFailures = 0;
    if (activeCred() !== cred) return;
    if (!state || fresh.v > state.v) { // v0.38.2: תגובה ישנה לא דורסת חדשה
      clearError();
      applyState(fresh);
      schedulePoll(); // לפי המצב החדש (לובי/המתנה מהיר, התור שלי איטי)
      return;
    }
    schedulePoll();
  } catch (err) {
    if (isExpiryError(err)) {
      handleExpired(err);
      return;
    }
    if (err && (err.status === 401 || err.status === 403 || err.status === 404)) {
      stopPolling();
      showError(err);
      return;
    }
    // כשל רשת: ניסיון חוזר מהיר, עם האטה הדרגתית עד 4 שניות.
    pollFailures += 1;
    schedulePoll(Math.min(4000, 800 * pollFailures));
  } finally {
    pollInFlight = false;
    if (pollQueued) {
      pollQueued = false;
      if (!busy && activeCred() && state && !document.hidden) pollOnce();
    }
  }
}

async function refreshState() {
  const cred = activeCred();
  if (!cred) return;
  const fresh = await api.getState({ roomId: cred.roomId, seatToken: cred.seatToken });
  applyState(fresh);
}

// מריץ פעולה עם נעילת כפתורים וטיפול בשגיאות בעברית מהשירות.
async function run(fn, { refreshOnError = false, label = 'שולח…' } = {}) {
  if (busy) return; // לחיצה כפולה בזמן המתנה לשרת לא שולחת פעולה שנייה
  busy = true;
  pendingLabel = label;
  render();
  try {
    clearError();
    await fn();
  } catch (err) {
    if (isExpiryError(err)) {
      handleExpired(err);
    } else {
      showError(err);
    }
    if (refreshOnError && !isExpiryError(err)) {
      try { await refreshState(); } catch { /* נשארים עם ההודעה המקורית */ }
    }
  } finally {
    busy = false;
    pendingLabel = '';
    render();
    if (pollQueued) { pollQueued = false; pollOnce(); }
  }
}

function newActionId() {
  if (window.crypto && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return 'act-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12);
}

// ---------- פעולות ----------
async function doCreate() {
  const hostName = formValues.hostName.trim();
  if (!hostName) throw new Error('צריך לכתוב שם למארח.');
  const totalSeats = Math.min(6, Math.max(3, Number(formValues.totalSeats) || 6));
  const friendSeats = Math.min(totalSeats - 1, Math.max(1, Number(formValues.friendSeats) || 1));
  const result = await api.createRoom({ hostName, totalSeats, friendSeats });
  expiredNotice = null;
  const invites = normalizeInvites(result.invites, result.inviteToken);
  creds.host = { roomId: result.roomId, seatToken: result.hostSeatToken, invites };
  creds.friends = {};
  activeRole = 'host';
  advice = null;
  storeSeat(result.roomId, result.hostSeatToken, invites);
  applyState(result.state);
  showNotice(DEMO
    ? 'החדר נוצר בהדגמה המקומית. אפשר לצרף חברים מדומים.'
    : `החדר נוצר עם ${friendSeats} הזמנות נפרדות. שלח לכל חבר את הקישור של הכיסא שלו.`);
}

async function doJoin() {
  const name = formValues.joinName.trim();
  if (!name) throw new Error('צריך לכתוב שם.');
  if (!formValues.ageConfirmed) throw new Error('צריך לאשר שאתה בן 18 ומעלה.');
  const roomId = joinParams ? joinParams.roomId : formValues.manualRoomId.trim();
  const inviteToken = joinParams ? joinParams.inviteToken : formValues.manualInviteToken.trim();
  if (!roomId || !inviteToken) throw new Error('חסר קישור הזמנה תקין. פתח את הקישור שהמארח שלח לך.');
  const result = await api.joinRoom({ roomId, inviteToken, name, ageConfirmed: true });
  const seat = result.seat ?? result.state?.you?.seat ?? 1;
  expiredNotice = null;
  creds.friends[seat] = { roomId: result.roomId, seatToken: result.seatToken };
  activeRole = friendRole(seat);
  advice = null;
  storeSeat(result.roomId, result.seatToken, null);
  // v0.38.2: אחרי הצטרפות מוחקים את קישור ההזמנה מהכתובת,
  // כדי שרענון יחזיר לכיסא ולא לטופס ההצטרפות.
  joinParams = null;
  try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch { /* ignore */ }
  applyState(result.state);
  showNotice('הצטרפת לחדר. ממתין שהמארח יתחיל.');
}

async function doSimulateFriend() {
  const host = creds.host;
  const waitingSeat = (state?.seats || []).find((x) => x.role === 'friend' && x.waiting && hostInvite(x.seat));
  if (!host || !waitingSeat) throw new Error('אין כיסא חבר ממתין עם קישור זמין להדגמה.');
  const invite = hostInvite(waitingSeat.seat);
  const result = await api.joinRoom({
    roomId: host.roomId,
    inviteToken: invite.inviteToken,
    name: `חבר מדומה ${waitingSeat.seat}`,
    ageConfirmed: true
  });
  const seat = result.seat ?? result.state?.you?.seat ?? waitingSeat.seat;
  creds.friends[seat] = { roomId: result.roomId, seatToken: result.seatToken };
  showNotice(`החבר המדומה בכיסא ${seat} הצטרף. אפשר לעבור לתצוגה שלו במתג שלמעלה.`);
  await refreshState(); // מרענן את תצוגת המארח
}

async function doToggleView(role) {
  const cred = role === 'host' ? creds.host : creds.friends[seatFromRole(role)];
  if (!cred || role === activeRole) return;
  cancelOnlineNextHand();
  activeRole = role;
  lastOnlineSoundSnapshot = null;
  advice = null;
  adviceContextKey = null;
  storeSeat(cred.roomId, cred.seatToken, role === 'host' ? cred.invites : []);
  const fresh = await api.getState({ roomId: cred.roomId, seatToken: cred.seatToken });
  applyState(fresh);
}

async function doStart(replaceWaitingWithBots = false) {
  cancelOnlineNextHand();
  const cred = activeCred();
  if (replaceWaitingWithBots) {
    const waiting = (state?.seats || []).filter((x) => x.waiting).map((x) => `כיסא ${x.seat}`).join(', ');
    if (!window.confirm(`להחליף את הממתינים (${waiting}) בבוטים ולהתחיל? הקישורים שלהם יבוטלו.`)) return;
  }
  const fresh = await api.start({
    roomId: cred.roomId, seatToken: cred.seatToken,
    replaceWaitingWithBots: !!replaceWaitingWithBots,
  });
  advice = null;
  applyState(fresh);
}

async function doControlNextHand(action) {
  const cred = activeCred();
  const fresh = await api.controlNextHand({ roomId: cred.roomId, seatToken: cred.seatToken, action });
  applyState(fresh);
}

async function doResetSeat(seat) {
  cancelOnlineNextHand();
  const cred = activeCred();
  const targetSeat = Number(seat) || (state?.seats || []).find((x) => x.role === 'friend')?.seat;
  if (!window.confirm(`לאפס את כיסא חבר ${targetSeat}? החבר הנוכחי ינותק וייווצר קישור הזמנה חדש רק לכיסא הזה.`)) return;
  const result = await api.resetSeat({ roomId: cred.roomId, seatToken: cred.seatToken, seat: targetSeat });
  const resetSeatNumber = result.seat ?? targetSeat;
  setHostInvite(resetSeatNumber, result.inviteToken, result.inviteExpiresAt);
  if (DEMO) delete creds.friends[resetSeatNumber]; // החבר המדומה הישן כבר לא תקף
  storeSeat(cred.roomId, cred.seatToken, cred.invites);
  advice = null;
  applyState(result.state);
  showNotice(`כיסא חבר ${resetSeatNumber} אופס. שלח את קישור ההזמנה החדש רק לחבר של הכיסא הזה.`);
}

async function doAct(type) {
  const cred = activeCred();
  if (!cred || !state) return;
  const payload = {
    roomId: cred.roomId,
    seatToken: cred.seatToken,
    actionId: newActionId(),
    expectedVersion: state.v,
    type
  };
  if (type === 'raise') {
    const amount = Math.round(Number(raiseAmount));
    if (!Number.isFinite(amount)) throw new Error('צריך לבחור סכום העלאה.');
    payload.amount = amount;
  }
  if (window.PokerSounds) {
    const me = (state.seats || []).find((seat) => seat.seat === state.you?.seat);
    const allin = !!me && ((type === 'call' && me.stack <= Math.max(0, state.currentBet - me.bet)) ||
      (type === 'raise' && payload.amount >= me.bet + me.stack));
    window.PokerSounds.playMyAction(allin ? 'allin' : type);
  }
  // v0.38.1: לחיצת פעולה (כולל השוואה) מסירה המלצה מיד, בלי לחכות לשרת.
  advice = null;
  adviceContextKey = null;
  raiseOpen = false;
  if (drawerOpen === 'advice') drawerOpen = null;
  render();
  const fresh = await api.act(payload);
  applyState(fresh);
}

async function fetchAdvice({ openDetail = false, auto = false } = {}) {
  const cred = activeCred();
  if (!cred || !state || !isHostView()) return null; // חבר לעולם לא מבקש המלצה
  const key = adviceKeyFor(state);
  if (advice && adviceContextKey === key) {
    if (openDetail) { drawerOpen = 'advice'; render(); }
    return advice;
  }
  if (adviceRequestPromise && adviceRequestKey === key) {
    const pending = await adviceRequestPromise;
    if (openDetail && pending && advice && adviceContextKey === key) { drawerOpen = 'advice'; render(); }
    return pending;
  }
  const generation = adviceGeneration;
  adviceRequestKey = key;
  adviceRequestPromise = api.advice({ roomId: cred.roomId, seatToken: cred.seatToken });
  try {
    const result = await adviceRequestPromise;
    // תשובה ישנה לא דורסת: הקשר השתנה, נעיצה בוטלה, קיפלתי או עברתי תצוגה.
    if (generation !== adviceGeneration || !isHostView() || meFoldedIn(state) || adviceKeyFor(state) !== key) return null;
    advice = result;
    adviceContextKey = key;
    adviceAutoFailedKey = null;
    if (result.raiseIntent) raiseAmount = result.raiseIntent.sizing;
    // v0.37.5/v0.38.4: פירוט רק מלחיצה על ההמלצה; טעינה אוטומטית = שורה קצרה בלבד.
    if (openDetail) drawerOpen = 'advice';
    render();
    return result;
  } catch (err) {
    if (auto) adviceAutoFailedKey = key; // לא מנסים שוב ושוב באותו הקשר
    throw err;
  } finally {
    if (adviceRequestKey === key) { adviceRequestKey = null; adviceRequestPromise = null; }
  }
}
async function doAdvice() {
  return fetchAdvice({ openDetail: true });
}

async function doCopyInvite(seat) {
  const cred = creds.host;
  const invite = hostInvite(seat) || cred?.invites?.[0];
  if (!cred || !invite) throw new Error('אין קישור הזמנה להעתקה.');
  const url = inviteUrl(cred.roomId, invite.inviteToken);
  try {
    await navigator.clipboard.writeText(url);
    showNotice(`קישור ההזמנה לכיסא ${invite.seat} הועתק. שלח אותו רק לחבר של הכיסא הזה.`);
  } catch {
    const input = document.getElementById(`invite-url-${invite.seat}`);
    if (input) {
      input.focus();
      input.select();
      showNotice('העתקה אוטומטית לא עבדה — הקישור מסומן, אפשר להעתיק ידנית.');
    } else {
      showNotice('הקישור: ' + url);
    }
  }
}

function doLeave() {
  cancelOnlineNextHand();
  const cred = activeCred();
  if (cred) clearStoredSeat(cred.roomId);
  creds.host = null;
  creds.friends = {};
  activeRole = null;
  state = null;
  advice = null;
  adviceContextKey = null;
  adviceGeneration += 1;
  raiseAmount = null;
  joinParams = null;
  try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch { /* ignore */ }
  managePolling();
  clearError();
  render();
}

// ---------- רינדור ----------
function render() {
  document.body.classList.toggle('in-room', !!(state && activeCred()));
  document.body.classList.toggle('host-view', !!(state && activeCred() && isHostView()));
  demoBannerEl.hidden = !DEMO;
  modeChipEl.hidden = false;
  modeChipEl.textContent = DEMO ? 'הדגמה מקומית' : 'משחק מרחוק';
  if (!state || !activeCred()) {
    appEl.innerHTML = startScreenHtml();
  } else {
    appEl.innerHTML = roomHtml();
  }
  if (window.PokerSounds) window.PokerSounds.updateToggleButtons();
}

function startScreenHtml() {
  const joinFirst = !!joinParams;
  const totalSeats = Math.min(6, Math.max(3, Number(formValues.totalSeats) || 6));
  const friendSeats = Math.min(totalSeats - 1, Math.max(1, Number(formValues.friendSeats) || 1));
  const botSeats = totalSeats - 1 - friendSeats;
  const createCard = `
    <section class="panel">
      <h2>יצירת חדר חדש</h2>
      <p class="hint">אתה המארח. כל חבר מקבל קישור נפרד לכיסא שלו, תקף שעתיים וחד־פעמי, והבוטים ממלאים את שאר הכיסאות. השולחן נסגר אחרי שעתיים בלי פעילות.</p>
      <form data-form="create">
        <label class="field">השם שלך
          <input type="text" id="host-name" maxlength="30" autocomplete="name" value="${esc(formValues.hostName)}">
        </label>
        <label class="field">סך משתתפים בשולחן (כולל בוטים)
          <select id="total-seats">
            ${[3, 4, 5, 6].map((n) => `<option value="${n}" ${totalSeats === n ? 'selected' : ''}>${n} משתתפים</option>`).join('')}
          </select>
        </label>
        <label class="field">חברים אנושיים להזמין
          <select id="friend-seats">
            ${Array.from({ length: totalSeats - 1 }, (_, i) => i + 1).map((n) => `<option value="${n}" ${friendSeats === n ? 'selected' : ''}>${n} ${n === 1 ? 'חבר' : 'חברים'}</option>`).join('')}
          </select>
        </label>
        <p class="table-summary" aria-live="polite">בשולחן: אתה + ${friendSeats} ${friendSeats === 1 ? 'חבר' : 'חברים'} + ${botSeats} ${botSeats === 1 ? 'בוט' : 'בוטים'} = ${totalSeats}</p>
        <button type="submit" class="btn-primary btn-big" ${busy ? 'disabled' : ''}>צור חדר</button>
      </form>
    </section>`;
  const joinCard = `
    <section class="panel">
      <h2>הצטרפות לחדר של חבר</h2>
      ${joinParams
        ? `<p class="hint">הגעת מקישור הזמנה לכיסא שלך. רק שם ואישור גיל — וזהו.</p>
           ${readStoredSeat(joinParams.roomId)?.seatToken ? `<button type="button" class="btn-ghost" data-action="resume-seat" ${busy ? 'disabled' : ''}>חזרה לכיסא השמור שלי בחדר הזה</button>` : ''}`
        : `<p class="hint">בדרך כלל מצטרפים מהקישור שהמארח שולח. אם יש לך קוד חדר וקוד הזמנה, אפשר להזין כאן.</p>
           <label class="field">קוד חדר
             <input type="text" id="manual-room" dir="ltr" value="${esc(formValues.manualRoomId)}">
           </label>
           <label class="field">קוד הזמנה
             <input type="text" id="manual-token" dir="ltr" value="${esc(formValues.manualInviteToken)}">
           </label>`}
      <form data-form="join">
        <label class="field">השם שלך
          <input type="text" id="join-name" maxlength="30" autocomplete="name" value="${esc(formValues.joinName)}">
        </label>
        <label class="check-field">
          <input type="checkbox" id="age-confirm" ${formValues.ageConfirmed ? 'checked' : ''}>
          אני בן 18 ומעלה
        </label>
        <button type="submit" class="btn-primary btn-big" ${busy ? 'disabled' : ''}>הצטרף לחדר</button>
      </form>
    </section>`;
  const notice = expiredNotice
    ? `<section class="panel expired-panel" role="alert"><h2>פג תוקף</h2><p>${esc(expiredNotice)}</p></section>`
    : '';
  return `${notice}<div class="start-grid">${joinFirst ? joinCard + createCard : createCard + joinCard}</div>`;
}

/* מי הבא בתור אחרי השחקן שבתורו: הבא בסדר המושבים שעוד ביד ולא בכל הערימה.
   רק סימון חזותי מהמצב המסונן שכבר הגיע מהשרת — לא חושף שום מידע חדש. */
function nextTurnSeat() {
  if (!state || state.phase !== 'playing' || state.turn == null) return null;
  const seats = [...(state.seats || [])].sort((a, b) => a.seat - b.seat);
  const idx = seats.findIndex((s) => s.seat === state.turn);
  if (idx < 0) return null;
  for (let i = 1; i <= seats.length; i++) {
    const s = seats[(idx + i) % seats.length];
    if (s.seat !== state.turn && !s.folded && !s.allin) return s.seat;
  }
  return null;
}

function seatHtml(seat) {
  const you = state.you;
  const isYou = you && seat.seat === you.seat;
  const isTurn = Boolean(seat.isTurn && state.phase === 'playing');
  const isNext = !isTurn && state.phase === 'playing' && seat.seat === nextTurnSeat();
  let cards = '';
  if (isYou && you.hole && you.hole.length && state.phase !== 'lobby') {
    cards = you.hole.map((c) => cardHtml(c, true)).join('');
  } else if (Array.isArray(seat.cards) && seat.cards.length) {
    cards = seat.cards.map((c) => cardHtml(c, true)).join('');
  } else if (state.phase === 'playing' && !seat.folded) {
    cards = cardBackHtml() + cardBackHtml();
  }
  const badges = [];
  if (isYou) badges.push('<span class="badge you-b">אתה</span>');
  if (seat.isDealer) badges.push('<span class="badge dealer">דילר</span>');
  if (isTurn) badges.push(`<span class="badge turn">▶ ${isYou ? 'התור שלך' : 'התור שלו'}</span>`);
  if (isNext) badges.push('<span class="badge next-b">⏭ הבא בתור</span>');
  if (seat.waiting) badges.push('<span class="badge waiting-b">ממתין להצטרפות</span>');
  else if (seat.role === 'friend' && state.phase === 'lobby') badges.push('<span class="badge joined-b">הצטרף ✓</span>');
  if (seat.folded && state.phase !== 'lobby' && !seat.waiting) badges.push('<span class="badge folded-b">קיפל</span>');
  if (seat.allin) badges.push('<span class="badge allin-b">כל הערימה</span>');
  const meta = [];
  if (seat.bet > 0) meta.push(`הימר ${ltr(num(seat.bet))}`);
  if (seat.contributed > 0 && seat.contributed !== seat.bet) meta.push(`סך ביד ${num(seat.contributed)}`);
  if (seat.lastAction) meta.push(esc(actionLabel(seat.lastAction)));
  return `
    <div class="seat ${isTurn ? 'is-turn' : ''} ${isNext ? 'is-next' : ''} ${isYou ? 'is-you' : ''} ${seat.folded && state.phase !== 'lobby' ? 'folded' : ''} ${seat.waiting ? 'is-waiting' : ''}"${isTurn ? ` aria-label="${esc(seat.name || ('כיסא ' + seat.seat))} — ${isYou ? 'התור שלך' : 'התור שלו'}"` : ''}>
      <div class="seat-name">${esc(seat.name || ('כיסא ' + seat.seat))}</div>
      <div class="seat-role">${esc(ROLE_LABELS[seat.role] || seat.role || '')}</div>
      <div class="seat-cards">${cards}</div>
      <div class="seat-stack">${ltr(num(seat.stack))} נק׳</div>
      <div class="seat-meta">${meta.join(' · ')}</div>
      ${badges.length ? `<div class="badges">${badges.join('')}</div>` : ''}
    </div>`;
}

function boardHtml() {
  const board = Array.isArray(state.board) ? state.board : [];
  const slots = [];
  for (let i = 0; i < 5; i++) slots.push(cardHtml(board[i] || null, false));
  return `<div class="board" aria-label="קלפי השולחן">${slots.join('')}</div>`;
}

function infoBarHtml() {
  if (state.phase === 'lobby') {
    const joined = state.joinedFriendCount ?? (state.friendJoined ? 1 : 0);
    const totalFriends = state.friendSeats ?? 1;
    const bots = state.botSeats ?? Math.max(0, (state.seats || []).filter((x) => x.role === 'champion').length);
    return `<div class="info-bar"><span>חברים: ${num(joined)} מתוך ${num(totalFriends)} הצטרפו</span><span>בוטים: ${num(bots)}</span><span>סך משתתפים: ${num(state.totalSeats ?? (state.seats || []).length)}</span></div>`;
  }
  const parts = [`<span class="pot">קופה: ${num(state.pot)} נק׳</span>`];
  if (state.street) parts.push(`<span>${esc(STREET_LABELS[state.street] || state.street)}</span>`);
  if (state.phase === 'playing') {
    if (state.currentBet > 0) parts.push(`<span>הימור נוכחי: ${num(state.currentBet)}</span>`);
    if (isMyTurn() && state.toCall > 0) parts.push(`<span>להשוות: ${num(state.toCall)}</span>`);
  }
  return `<div class="info-bar">${parts.join('')}</div>`;
}

function inviteHtml() {
  const host = creds.host;
  if (!isHostView() || !host) return '';
  const friendSeats = (state.seats || []).filter((x) => x.role === 'friend');
  if (!friendSeats.length) return '';
  const rows = friendSeats.map((seat) => {
    const invite = hostInvite(seat.seat);
    const status = seat.waiting
      ? `<span class="invite-status waiting">ממתין</span>${seat.inviteExpiresAt ? ` <span class="invite-expiry">קישור: <span data-expiry="invite-seat" data-seat="${seat.seat}">${esc(remainingText(seat.inviteExpiresAt))}</span></span>` : ''}`
      : '<span class="invite-status joined">הצטרף ✓</span>';
    const inviteControls = seat.waiting && invite ? `
      <div class="invite-row">
        <input id="invite-url-${seat.seat}" type="text" readonly value="${esc(inviteUrl(host.roomId, invite.inviteToken))}" aria-label="קישור הזמנה לכיסא ${seat.seat}">
        <button type="button" data-action="copy-invite" data-seat="${seat.seat}" ${busy ? 'disabled' : ''}>העתק קישור</button>
      </div>` : seat.waiting ? '<p class="hint">הקישור לא שמור בדפדפן הזה. אפס את הכיסא כדי ליצור קישור חדש.</p>' : '';
    return `
      <div class="invite-seat">
        <div class="invite-seat-head">
          <strong>כיסא ${seat.seat}: ${esc(seat.name)}</strong>
          <span>${status}</span>
        </div>
        ${inviteControls}
        <div class="row-buttons invite-actions">
          <button type="button" class="btn-small" data-action="reset-seat" data-seat="${seat.seat}" ${busy ? 'disabled' : ''}>איפוס כיסא ${seat.seat} וקישור חדש</button>
        </div>
      </div>`;
  }).join('');
  return `
    <section class="panel">
      <h2>הזמנות חברים</h2>
      <p class="hint">${DEMO
        ? 'בהדגמה המקומית הקישורים לא יעבדו במכשיר אחר — השתמש ב״צרף חבר מדומה״. במשחק מרחוק כל קישור שייך רק לכיסא שלו.'
        : 'שלח לכל חבר רק את הקישור של הכיסא שלו. כל קישור חד־פעמי ותקף שעתיים.'}</p>
      <div class="invite-list">${rows}</div>
    </section>`;
}

function demoToggleHtml() {
  if (!DEMO || !creds.host) return '';
  const friendButtons = Object.keys(creds.friends).map(Number).sort((a, b) => a - b).map((seat) => `
        <button type="button" data-action="view-friend" data-seat="${seat}" class="${activeRole === friendRole(seat) ? 'active' : ''}" ${busy ? 'disabled' : ''}>חבר ${seat}</button>`).join('');
  return `
    <section class="panel">
      <h2>מתג תצוגה (הדגמה)</h2>
      <div class="toggle-row" role="group" aria-label="מתג תצוגה">
        <button type="button" data-action="view-host" class="${activeRole === 'host' ? 'active' : ''}" ${busy ? 'disabled' : ''}>תומר</button>
        ${friendButtons}
      </div>
      ${friendButtons ? '<p class="hint">עוברים בין התצוגות כדי לבדוק את הזרימה מכל הצדדים.</p>' : '<p class="hint">קודם צריך לצרף חבר מדומה מהלובי.</p>'}
    </section>`;
}

/* v0.35.0 — שלד מסך אחד: סרגל קצר, יריבים, לוח+קופה, יד שלי גדולה,
   רצועת סטטוס/המלצה בגובה קבוע, ודוק כפתורים תחתון. הזמנות ופירוט
   המלצה במגירה צפה שלא דוחפת את הכפתורים. חבר בלי אזור המלצה בכלל. */
function ltr(value) { return `<bdi class="ltr-num">${esc(value)}</bdi>`; }

function dockHtml() {
  if (state.phase !== 'playing') return lobbyDockHtml();
  if (!isMyTurn()) {
    // המתנה בלי קפיצת מסך: אותם שלושה כפתורים באותו מקום, נעולים, עם סטטוס באמצע.
    const me = (state.seats || []).find((s) => s.seat === state.you?.seat);
    const turnSeat = (state.seats || []).find((s) => s.seat === state.turn);
    const who = turnSeat ? turnSeat.name : 'שחקן אחר';
    const status = busy ? (pendingLabel || 'שולח…')
      : me?.folded ? 'קיפלת · צופה בשקט'
      : `התור של ${who}…`;
    return `<div class="dock-row dock-waiting-row" role="status" aria-label="${esc(status)}">
      <button type="button" class="btn-fold dock-btn" disabled aria-disabled="true">קיפול</button>
      <button type="button" class="btn-call dock-btn dock-status-btn" disabled aria-disabled="true">${esc(status)}</button>
      <button type="button" class="btn-raise dock-btn" disabled aria-disabled="true">העלאה</button>
    </div>`;
  }
  const you = state.you;
  const toCall = Number(state.toCall) || 0;
  const maxRaiseTo = Number(state.maxRaiseTo) || 0;
  const minRaiseTo = Math.min(Number(state.minRaiseTo) || 0, maxRaiseTo);
  const canRaise = maxRaiseTo > (Number(state.currentBet) || 0) && you.stack > toCall;
  if (canRaise && (raiseAmount === null || raiseAmount < minRaiseTo || raiseAmount > maxRaiseTo)) {
    raiseAmount = (advice && advice.raiseIntent)
      ? Math.max(minRaiseTo, Math.min(maxRaiseTo, advice.raiseIntent.sizing))
      : minRaiseTo;
  }
  const callLabel = toCall >= you.stack
    ? `השוואה ${num(you.stack)} · הכול`
    : `השוואה ${num(toCall)}`;
  const mainButtons = `
    <button type="button" class="btn-fold dock-btn" data-action="act-fold" ${busy ? 'disabled' : ''}>קיפול</button>
    ${toCall === 0
      ? `<button type="button" class="btn-call dock-btn" data-action="act-check" ${busy ? 'disabled' : ''}>צ׳ק</button>`
      : `<button type="button" class="btn-call dock-btn" data-action="act-call" ${busy ? 'disabled' : ''}>${esc(callLabel)}</button>`}`;
  if (!canRaise) return `<div class="dock-row">${mainButtons}</div>`;
  if (!raiseOpen) {
    return `<div class="dock-row">${mainButtons}
      <button type="button" class="btn-raise dock-btn" data-action="raise-open" ${busy ? 'disabled' : ''}>העלאה ▸</button>
    </div>`;
  }
  const pot = Number(state.pot) || 0;
  const presets = [
    ['מינימום', minRaiseTo],
    ['חצי קופה', Math.max(minRaiseTo, Math.min(maxRaiseTo, (Number(state.currentBet) || 0) + Math.round(pot / 2)))],
    ['קופה', Math.max(minRaiseTo, Math.min(maxRaiseTo, (Number(state.currentBet) || 0) + pot))],
    ['הכול', maxRaiseTo],
  ].filter((p, i, a) => a.findIndex((x) => x[1] === p[1]) === i);
  return `
    <div class="raise-picker" aria-label="בחירת סכום העלאה">
      <div class="raise-presets">
        ${presets.map(([label, v]) => `<button type="button" class="preset ${raiseAmount === v ? 'active' : ''}" data-action="raise-preset" data-amount="${v}" ${busy ? 'disabled' : ''}>${label} ${ltr(num(v))}</button>`).join('')}
      </div>
      <div class="raise-controls">
        <input type="range" id="raise-slider" min="${minRaiseTo}" max="${maxRaiseTo}" step="1" value="${raiseAmount}" aria-label="סכום העלאה" ${busy ? 'disabled' : ''}>
        <input type="number" id="raise-number" min="${minRaiseTo}" max="${maxRaiseTo}" step="1" value="${raiseAmount}" aria-label="סכום העלאה במספר" ${busy ? 'disabled' : ''}>
      </div>
      <div class="dock-row">
        <button type="button" class="dock-btn" data-action="raise-close" ${busy ? 'disabled' : ''}>חזרה</button>
        <button type="button" class="btn-raise dock-btn dock-confirm" id="raise-button" data-action="act-raise" ${busy ? 'disabled' : ''}>העלאה ל־${num(raiseAmount)}</button>
      </div>
    </div>`;
}

function lobbyDockHtml() {
  scheduleOnlineNextHand();
  const host = isHostView();
  const parts = [];
  if (state.phase === 'hand_over') parts.push(onlineNextHandHtml());
  if (host) {
    const waiting = state.waitingFriendCount ?? (state.seats || []).filter((x) => x.waiting).length;
    const buttons = [];
    if (DEMO && waiting > 0) {
      buttons.push(`<button type="button" class="btn-primary dock-btn" data-action="simulate-friend" ${busy ? 'disabled' : ''}>צרף חבר מדומה</button>`);
    }
    buttons.push(`<button type="button" class="btn-primary dock-btn" data-action="start" ${busy || !state.canStart ? 'disabled' : ''}>${state.phase === 'hand_over' ? 'יד חדשה' : 'התחל משחק'}</button>`);
    if (waiting > 0) {
      buttons.push(`<button type="button" class="dock-btn" data-action="start-with-bots" ${busy || !state.canStartWithBots ? 'disabled' : ''}>החלף ממתינים בבוטים</button>`);
    }
    parts.push(`<div class="dock-row">${buttons.join('')}</div>`);
    if (waiting > 0 && state.phase !== 'hand_over') {
      parts.push(`<p class="dock-note">ממתינים ל־${num(waiting)} חברים — הזמנות בכפתור למעלה.</p>`);
    }
  } else if (state.phase !== 'hand_over') {
    parts.push('<div class="dock-waiting" role="status">ממתין שהמארח יתחיל…</div>');
  }
  return parts.join('');
}


/* רצועה אחת בגובה קבוע: למארח המלצה קצרה בלחיצה, לחבר רק סטטוס תור.
   ככה המתנה/סוף יד/המלצה לא מקפיצים את הכפתורים. */

/* v0.37.3 — שורה אחת קצרה למארח; פירוט מלא במגירה. */
function shortHandTag(title = '') {
  return String(title)
    .replace(/^יד פתיחה (.+) שלך$/, '$1')
    .replace(/^אין זוג — רק (.+) גבוה שלך$/, '$1 גבוה בלבד')
    .replace(/^אין זוג שלך — הלוח נותן לכולם זוג (.+)$/, 'זוג $1 בלוח')
    .replace(/^שני זוגות: זוג (.+) שלך \+ זוג (.+) מהלוח$/, 'שני זוגות $1/$2')
    .replace(/^אין שני זוגות שלך — הלוח נותן לכולם (.+) ו(.+)$/, 'שני זוגות בלוח')
    .replace(/^שלישיית (.+) עם קלף אחד שלך$/, 'שלישיית $1 שלך')
    .replace(/^אין שלישייה שלך — הלוח נותן לכולם שלישיית (.+)$/, 'שלישיית $1 בלוח')
    .replace(/^אין (.+) שלך — היא על הלוח לכולם$/, '$1 בלוח')
    .replace(/^אין יד אישית — (.+) על הלוח לכולם$/, '$1 בלוח')
    .replace(/ עם (?:שני הקלפים שלך|קלף אחד שלך)$/, ' שלך')
    .replace(/ בכיס שלך/g, ' שלך')
    .replace(/ שלך · /g, ' · ')
    .trim();
}
function shortAdviceLine(a) {
  if (!a) return 'המלצה';
  if (a.shortLine) return String(a.shortLine).slice(0, 45);
  const amount = a.raiseIntent?.sizing || Number(String(a.headline || '').match(/\d+/)?.[0] || 0);
  if (a.action === 'fold') return 'קיפול · המחיר גבוה מהסיכוי';
  if (a.action === 'check') return 'צ׳ק · אין יתרון ברור כרגע';
  if (a.action === 'call') return `השוואה ${amount} · סיכוי טוב למחיר`;
  if (a.raiseIntent?.kind === 'semi') return `חצי־בלוף ל־${amount} · קיפול או שיפור`;
  if (a.raiseIntent?.kind === 'bluff') return `בלוף ל־${amount} · שיקפלו בלי סיכון מיותר`;
  if (a.raiseIntent?.kind === 'thin') return `ערך דק ל־${amount} · שישוו או יקפלו`;
  return `העלאת ערך ל־${amount} · שישוו מיד חלשה`;
}

function advicePinButtonHtml() {
  if (!isHostView()) return ''; // חבר בלי כפתור נעיצה
  return `<button type="button" class="advice-pin-btn${advicePinned ? ' is-pinned' : ''}" data-action="advice-pin" aria-pressed="${advicePinned}" aria-label="${advicePinned ? 'בטל נעיצת המלצה' : 'נעץ המלצה: תוצג אוטומטית בכל יד'}" title="${advicePinned ? 'המלצה נעוצה — לחיצה מבטלת' : 'נעץ המלצה'}">📌</button>`;
}
function adviceStripHtml() {
  const pinBtn = advicePinButtonHtml();
  if (state.phase === 'hand_over') {
    // v0.38.2: תיקו מציג את כל הזוכים ברצועה אחת, גופן מתכווץ לפי אורך.
    const winners = state.winners || [];
    const nameOf = (seatNum) => ((state.seats || []).find((x) => x.seat === seatNum) || {}).name || ('כיסא ' + seatNum);
    const hand = winners.length && winners.every((w) => w.hand === winners[0].hand) ? winners[0].hand : '';
    const text = winners.length
      ? `🏆 ${winners.map((w) => `${nameOf(w.seat)} +${num(w.amount)}`).join(' · ')}${hand ? ' · ' + hand : ''}`
      : 'היד הסתיימה';
    return `<div class="advice-strip is-result" role="status"><strong style="--chars:${text.length}">${esc(text)}</strong>${advicePinned ? pinBtn : ''}</div>`;
  }
  if (state.phase !== 'playing') {
    return `<div class="advice-strip" role="status"><span>${esc(state.message || 'לובי — ממתינים להתחלה')}</span>${advicePinned ? pinBtn : ''}</div>`;
  }
  const meFolded = !!(state.seats || []).find((seat) => seat.seat === state.you?.seat)?.folded;
  if (meFolded) {
    return `<div class="advice-strip" role="status"><span>קיפלת · צופה בשקט עד היד הבאה</span>${advicePinned ? pinBtn : ''}</div>`;
  }
  if (!isHostView()) {
    return `<div class="advice-strip" role="status"><span>${isMyTurn() ? 'התור שלך — בחר פעולה למטה' : esc(state.message || 'ממתין לתור')}</span></div>`;
  }
  if (!isMyTurn()) {
    return `<div class="advice-strip" role="status"><span>${esc(state.message || 'ממתין לתור שלך')}</span>${advicePinned ? pinBtn : ''}</div>`;
  }
  if (!advice) {
    return `<div class="advice-strip"><button type="button" class="advice-open-btn" data-action="advice" ${busy ? 'disabled' : ''}>💡 המלצה</button>${pinBtn}<span class="advice-hint">${advicePinned ? 'נעוצה · נטענת…' : 'רק בלחיצה · 📌 לנעיצה'}</span></div>`;
  }
  // v0.36.2: רצועה מקופלת — שורה אחת בלבד, פעולה וסכום.
  // הסיבה, הסיכוי ומה לא לעשות עוברים למגירת הפירוט בלחיצה.
  const line = shortAdviceLine(advice);
  return `
    <div class="advice-strip is-open" role="status">
      <button type="button" class="advice-one-line" data-action="advice-detail" aria-label="פתח פירוט המלצה">
        <span aria-hidden="true">💡</span><strong style="--chars:${line.length}">${esc(line)}</strong><span class="advice-more" aria-hidden="true">›</span>
      </button>
      ${pinBtn}
      <button type="button" class="advice-close-x" data-action="advice-close" aria-label="${advicePinned ? 'סגור ובטל נעיצת המלצה' : 'סגור המלצה'}">✕</button>
    </div>`;
}

function adviceDrawerHtml() {
  if (!advice || !isHostView()) return '';
  const equity = pct(advice.equityPct);
  const required = pct(advice.requiredPct);
  return `
    <h2>פירוט המלצה</h2>
    <p class="headline">${esc(advice.headline || 'המלצה')}</p>
    ${advice.raiseIntent ? `<p class="raise-intent raise-intent-${esc(advice.raiseIntent.kind)}">${esc(advice.raiseIntent.shortText)}</p>` : ''}
    ${advice.personalHand ? `<p class="advice-personal"><strong>היד האישית שלך:</strong> ${esc(advice.personalHand.text)} · ${esc(advice.relativeStrength || '')}</p>` : ''}
    ${advice.detail ? `<p>${esc(advice.detail)}</p>` : ''}
    ${equity || required ? `<p class="advice-chance-line">${equity ? `סיכוי לנצח ${ltr(equity)}` : ''}${required && Number(advice.requiredPct) > 0 ? ` · סיכוי נדרש ${ltr(required)}` : ''}</p>` : ''}
    <div class="advice-nums">
      ${equity ? `<span class="num">סיכוי לנצח: ${ltr(equity)}</span>` : ''}
      ${required ? `<span class="num">סיכוי נדרש: ${ltr(required)}</span>` : ''}
      ${advice.pot != null ? `<span class="num">קופה: ${ltr(num(advice.pot))}</span>` : ''}
      ${advice.spr != null ? `<span class="num">SPR: ${ltr(advice.spr)}</span>` : ''}
    </div>
    <p class="hint">הערכת לימוד, לא הבטחת ניצחון.</p>`;
}

function drawerHtml() {
  if (!drawerOpen) return '';
  let inner = '';
  if (drawerOpen === 'invites') inner = inviteHtml() || '<p class="hint">אין הזמנות פתוחות.</p>';
  else if (drawerOpen === 'advice') inner = adviceDrawerHtml();
  else if (drawerOpen === 'demo') inner = demoToggleHtml();
  if (!inner) return '';
  return `
    <div class="drawer-backdrop" data-action="drawer-close"></div>
    <section class="drawer" role="dialog" aria-label="חלונית">
      <button type="button" class="drawer-x" data-action="drawer-close" aria-label="סגור">✕</button>
      ${inner}
    </section>`;
}

function heroHtml() {
  const you = state.you;
  const seat = (state.seats || []).find((x) => x.seat === you.seat) || {};
  const hole = (you.hole && you.hole.length && state.phase !== 'lobby') ? you.hole : [];
  const cards = hole.length
    ? hole.map((c) => cardHtml(c, false)).join('')
    : '<div class="card empty hero-empty" aria-hidden="true"></div><div class="card empty hero-empty" aria-hidden="true"></div>';
  const bits = [`ערימה ${ltr(num(seat.stack ?? you.stack ?? 0))}`];
  if (seat.bet > 0) bits.push(`הימרת ${ltr(num(seat.bet))}`);
  if (seat.isDealer) bits.push('דילר');
  if (seat.folded && state.phase === 'playing') bits.push('קיפלת');
  if (seat.allin) bits.push('כל הערימה');
  const ownHand = hole.length ? describeOwnHand(hole, Array.isArray(state.board) ? state.board : []) : null;
  return `
    <div class="hero-zone ${isMyTurn() ? 'is-turn' : ''}">
      <div class="hero-cards" aria-label="הקלפים שלך">${cards}</div>
      <div class="hero-info">
        <strong>${esc(seat.name || you.name || 'אתה')}</strong>
        ${ownHand ? `<span class="own-hand-tag" aria-label="מה יש לך עם השולחן: ${esc(ownHand.text)}"><b style="--chars:${('יש לך: ' + shortHandTag(ownHand.title)).length}">יש לך: ${esc(shortHandTag(ownHand.title))}</b></span>` : ''}
        <span>${bits.join(' · ')}</span>
        ${isMyTurn() ? '<span class="badge turn">▶ התור שלך</span>' : ''}
      </div>
    </div>`;
}

function roomHtml() {
  const cred = activeCred();
  const seats = [...(state.seats || [])].sort((a, b) => a.seat - b.seat);
  const opponents = seats.filter((s) => !state.you || s.seat !== state.you.seat);
  const waitingInvite = isHostView()
    ? seats.find((x) => x.waiting && hostInvite(x.seat))
    : null;
  return `
  <div class="game-shell ${raiseOpen ? 'is-raise-open' : ''}">
    <div class="status-strip">
      <span class="status-main">${state.phase === 'lobby'
        ? `חברים ${ltr(num(state.joinedFriendCount ?? 0))}/${ltr(num(state.friendSeats ?? 0))} · בוטים ${ltr(num(state.botSeats ?? 0))}`
        : `קופה ${ltr(num(state.pot))}${state.street ? ' · ' + esc(STREET_LABELS[state.street] || state.street) : ''}${state.currentBet > 0 ? ' · הימור ' + ltr(num(state.currentBet)) : ''}`}</span>
      <span class="status-btns">
        ${DEMO && creds.host ? `<button type="button" class="btn-ghost" data-action="drawer-demo">תצוגה</button>` : ''}
        ${isHostView() ? `<button type="button" class="btn-ghost" data-action="drawer-invites">הזמנות${waitingInvite ? ' ●' : ''}</button>` : ''}
        <button type="button" class="btn-ghost sound-toggle" data-sound-toggle aria-pressed="true" aria-label="השתקת צלילי משחק" title="השתקת צלילי משחק">🔊</button>
        <button type="button" class="btn-ghost" data-action="leave" ${busy ? 'disabled' : ''}>צא</button>
      </span>
    </div>
    ${expiryLineHtml()}
    <div class="opponents" style="--opp:${Math.max(1, opponents.length)}" aria-label="יריבים">${opponents.map(seatHtml).join('')}</div>
    <section class="board-zone" aria-label="שולחן">
      <p class="message-line" aria-live="polite">${esc(state.message || '')}</p>
      ${boardHtml()}
    </section>
    ${heroHtml()}
    ${adviceStripHtml()}
    <div class="action-dock" aria-busy="${busy ? 'true' : 'false'}">${dockHtml()}</div>
    ${drawerHtml()}
  </div>`;
}
// ---------- אירועים (delegation, שורד רינדורים) ----------
appEl.addEventListener('submit', (event) => {
  const form = event.target.closest('form[data-form]');
  if (!form) return;
  event.preventDefault();
  syncFormValues();
  if (form.dataset.form === 'create') run(doCreate);
  if (form.dataset.form === 'join') run(doJoin);
});

appEl.addEventListener('click', (event) => {
  if (event.target.classList && event.target.classList.contains('drawer-backdrop')) { drawerOpen = null; render(); return; }
  const btn = event.target.closest('button[data-action]');
  if (!btn || btn.disabled) return;
  const action = btn.dataset.action;
  if (busy && !['drawer-close', 'advice-close', 'advice-pin'].includes(action)) return;
  if (action === 'resume-seat' && joinParams) { const roomId = joinParams.roomId; joinParams = null; run(() => resumeStoredSeat(roomId)); }
  else if (action === 'simulate-friend') run(doSimulateFriend);
  else if (action === 'view-host') run(() => doToggleView('host'));
  else if (action === 'view-friend') run(() => doToggleView(friendRole(Number(btn.dataset.seat) || 1)));
  else if (action === 'next-hand-now') run(() => doStart(false), { refreshOnError: true });
  else if (action === 'next-hand-pause') run(() => doControlNextHand('pause'), { refreshOnError: true });
  else if (action === 'next-hand-resume') run(() => doControlNextHand('resume'), { refreshOnError: true });
  else if (action === 'next-hand-cancel') run(() => doControlNextHand('cancel'), { refreshOnError: true });
  else if (action === 'start') run(() => doStart(false), { refreshOnError: true });
  else if (action === 'start-with-bots') run(() => doStart(true), { refreshOnError: true });
  else if (action === 'reset-seat') run(() => doResetSeat(Number(btn.dataset.seat)), { refreshOnError: true });
  else if (action === 'act-fold') run(() => doAct('fold'), { refreshOnError: true, label: 'שולח פעולה…' });
  else if (action === 'act-check') run(() => doAct('check'), { refreshOnError: true, label: 'שולח פעולה…' });
  else if (action === 'act-call') run(() => doAct('call'), { refreshOnError: true, label: 'שולח פעולה…' }); // v0.38.3: השוואה מיד, בלי אשר/ביטול
  else if (action === 'act-raise') run(() => doAct('raise'), { refreshOnError: true, label: 'שולח פעולה…' });
  else if (action === 'advice') run(doAdvice);
  else if (action === 'advice-pin') { if (isHostView()) setAdvicePinned(!advicePinned); }
  else if (action === 'advice-close') { if (advicePinned) setAdvicePinned(false); else { advice = null; adviceContextKey = null; if (drawerOpen === 'advice') drawerOpen = null; render(); } }
  else if (action === 'advice-detail') { drawerOpen = 'advice'; render(); }
  else if (action === 'drawer-invites') { drawerOpen = 'invites'; render(); }
  else if (action === 'drawer-demo') { drawerOpen = 'demo'; render(); }
  else if (action === 'drawer-close') { drawerOpen = null; render(); }
  else if (action === 'raise-open') { if (drawerOpen === 'advice') drawerOpen = null; raiseOpen = true; render(); }
  else if (action === 'raise-close') { raiseOpen = false; render(); }
  else if (action === 'raise-preset') { raiseAmount = Number(btn.dataset.amount) || raiseAmount; render(); }
  else if (action === 'copy-invite') run(() => doCopyInvite(Number(btn.dataset.seat)));
  else if (action === 'leave') doLeave();
});

appEl.addEventListener('input', (event) => {
  const id = event.target.id;
  if (id === 'raise-slider' || id === 'raise-number') {
    const slider = document.getElementById('raise-slider');
    const number = document.getElementById('raise-number');
    const label = document.getElementById('raise-amount-label');
    const button = document.getElementById('raise-button');
    let value = Math.round(Number(event.target.value));
    if (!Number.isFinite(value)) return;
    if (slider) {
      const min = Number(slider.min), max = Number(slider.max);
      if (id === 'raise-number') value = Math.max(min, Math.min(max, value));
      slider.value = value;
    }
    if (number && id === 'raise-slider') number.value = value;
    raiseAmount = value;
    if (label) label.textContent = num(value);
    if (button) button.textContent = `העלאה ל־${num(value)}`;
    return;
  }
  syncFormValues();
});
appEl.addEventListener('change', (event) => {
  syncFormValues();
  if (event.target.id === 'total-seats' || event.target.id === 'friend-seats') render();
});

function syncFormValues() {
  const hostName = document.getElementById('host-name');
  if (hostName) formValues.hostName = hostName.value;
  const totalSeats = document.getElementById('total-seats');
  if (totalSeats) formValues.totalSeats = Math.min(6, Math.max(3, Number(totalSeats.value) || 6));
  const friendSeats = document.getElementById('friend-seats');
  if (friendSeats) formValues.friendSeats = Number(friendSeats.value);
  formValues.friendSeats = Math.min(formValues.totalSeats - 1, Math.max(1, Number(formValues.friendSeats) || 1));
  const joinName = document.getElementById('join-name');
  if (joinName) formValues.joinName = joinName.value;
  const age = document.getElementById('age-confirm');
  if (age) formValues.ageConfirmed = age.checked;
  const manualRoom = document.getElementById('manual-room');
  if (manualRoom) formValues.manualRoomId = manualRoom.value;
  const manualToken = document.getElementById('manual-token');
  if (manualToken) formValues.manualInviteToken = manualToken.value;
}

window.addEventListener('hashchange', () => {
  const parsed = parseJoinHash();
  if (parsed && !state) {
    joinParams = parsed;
    render();
  }
});

// חזרה ללשונית/לרשת = רענון מיידי, בלי לחכות ל-poll הבא (לשונית לא פעילה נחנקת בדפדפן).
function resumeQuietly() {
  // חזרה ללשונית/רשת: סנכרון שקט של המצב העדכני, בלי replay סאונד ישן.
  soundBaselinePending = true;
  pollOnce();
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) resumeQuietly(); });
window.addEventListener('focus', () => pollOnce());
window.addEventListener('pageshow', () => resumeQuietly());
window.addEventListener('online', () => resumeQuietly());

// ---------- אתחול ----------
async function init() {
  render();
  if (DEMO) return; // בהדגמה החדר חי רק בדף; רענון מתחיל מחדש.
  // v0.38.2: קישור הזמנה קודם לכיסא שמור — פתיחת #join= מציגה טופס
  // הצטרפות, לא מחזירה מארח/חבר קודם לכיסא שלו. חזרה לכיסא שמור
  // היא בלחיצה מפורשת על כפתור במסך הפתיחה.
  if (joinParams) return;
  const roomId = readLastRoom();
  if (!roomId) return;
  await resumeStoredSeat(roomId);
}

async function resumeStoredSeat(roomId) {
  const stored = readStoredSeat(roomId);
  if (!stored || !stored.seatToken) return;
  busy = true;
  pendingLabel = 'חוזר לכיסא שלך…';
  soundBaselinePending = true;
  render();
  try {
    const fresh = await api.getState({ roomId, seatToken: stored.seatToken });
    if (fresh.you?.role === 'host') {
      creds.host = { roomId, seatToken: stored.seatToken, invites: normalizeInvites(stored.invites, stored.inviteToken) };
      activeRole = 'host';
    } else {
      const seat = fresh.you?.seat ?? 1;
      creds.friends[seat] = { roomId, seatToken: stored.seatToken };
      activeRole = friendRole(seat);
    }
    applyState(fresh);
  } catch (err) {
    if (isExpiryError(err)) {
      activeRole = (stored.invites?.length || stored.inviteToken) ? 'host' : friendRole(1);
      handleExpired(err);
    } else if (err && [401, 403, 404].includes(err.status)) {
      // טוקן לא תקף/כיסא אופס: רק אז מוחקים, ונשארים במסך הפתיחה.
      clearStoredSeat(roomId);
      if (joinParams) showError(new Error('הכיסא הקודם כבר לא תקף. אפשר להצטרף שוב מהקישור.'));
    } else {
      // ניתוק חולף: לא מוחקים טוקן ולא מאבדים כיסא; מנסים שוב לבד.
      showError(new Error('החיבור נקטע. הכיסא שלך שמור — מנסים לחזור אליו…'));
      setTimeout(() => { if (!state && !busy && !joinParams) resumeStoredSeat(roomId); }, 3000);
    }
  } finally {
    busy = false;
    pendingLabel = '';
    render();
    if (pollQueued) { pollQueued = false; pollOnce(); }
  }
}

init();
