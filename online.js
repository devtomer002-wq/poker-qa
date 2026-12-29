// ממשק לקוח לחדר פוקר ללמידה עם חברים — בלי כסף.
// שני מצבים:
// 1) functionUrl ריק ב-online-config.js — הדגמה מקומית עם PokerRoomService בתוך הדף.
// 2) functionUrl מלא — fetch POST JSON {op, ...} לשרת, polling חכם (1.5–4 שניות לפי מצב)
//    + האזנת Realtime broadcast {v} בלבד אם אפשר; polling תמיד נשאר גיבוי.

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
let pollTimer = null;
let pollInFlight = false;
let pollQueued = false;
let pollFailures = 0;
let realtimeWs = null;
let realtimeRoomId = null;
let realtimeHeartbeat = null;
let advice = null;                   // המלצה פתוחה (מארח בלבד)
let adviceContextKey = null;
let raiseAmount = null;              // נשמר בין רינדורים כדי לא לאפס סליידר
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
      <button type="button" data-action="next-hand-now" ${busy || !state.canStart ? 'disabled' : ''}>יד הבאה עכשיו</button>
      <button type="button" data-action="next-hand-resume" ${busy ? 'disabled' : ''}>המשך ספירה 3 שניות</button>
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
    <button type="button" data-action="next-hand-now" ${busy || !state.canStart ? 'disabled' : ''}>יד הבאה עכשיו</button>
    <button type="button" data-action="next-hand-pause" ${busy ? 'disabled' : ''}>השהיה</button>
    <button type="button" data-action="next-hand-cancel" ${busy ? 'disabled' : ''}>ביטול מעבר אוטומטי</button>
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

// ---------- sessionStorage ----------
function seatStorageKey(roomId) { return `poker-online:seat:${roomId}`; }
function normalizeInvites(invites, legacyToken) {
  if (Array.isArray(invites)) {
    return invites.filter((x) => x && x.inviteToken).map((x) => ({
      seat: Number(x.seat) || 1, inviteToken: x.inviteToken, inviteExpiresAt: x.inviteExpiresAt || null,
    }));
  }
  return legacyToken ? [{ seat: 1, inviteToken: legacyToken, inviteExpiresAt: null }] : [];
}
function storeSeat(roomId, seatToken, invites) {
  try {
    const list = normalizeInvites(invites, typeof invites === 'string' ? invites : null);
    sessionStorage.setItem(seatStorageKey(roomId), JSON.stringify({
      seatToken, invites: list, inviteToken: list[0]?.inviteToken || null,
    }));
    sessionStorage.setItem('poker-online:last-room', roomId);
  } catch { /* אחסון חסום — ממשיכים בלי שמירה */ }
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
  try {
    const raw = sessionStorage.getItem(seatStorageKey(roomId));
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}
function clearStoredSeat(roomId) {
  try {
    sessionStorage.removeItem(seatStorageKey(roomId));
    if (sessionStorage.getItem('poker-online:last-room') === roomId) {
      sessionStorage.removeItem('poker-online:last-room');
    }
  } catch { /* ignore */ }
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
function setHashToInvite(roomId, inviteToken) {
  try {
    history.replaceState(null, '', `#join=${encodeURIComponent(roomId)}.${encodeURIComponent(inviteToken)}`);
  } catch { /* ignore */ }
  joinParams = { roomId, inviteToken };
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
  return [s.phase, s.street || '', (s.board || []).join(','), hole, s.turn ?? ''].join('|');
}

// ---------- עדכון מצב ----------
function applyState(newState) {
  if (!newState || typeof newState !== 'object') {
    throw new Error('התקבל מצב לא תקין מהשירות.');
  }
  state = newState;
  stateReceivedAt = Date.now();
  scheduleOnlineNextHand();
  // המלצה נסגרת ביד/תור חדש, ולא מוצגת לחבר בשום מקרה.
  if (advice && (!isHostView() || adviceKeyFor(state) !== adviceContextKey)) {
    advice = null;
    adviceContextKey = null;
  }
  render();
  managePolling();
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
    if (!state || fresh.v !== state.v) {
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
async function run(fn, { refreshOnError = false } = {}) {
  if (busy) return;
  busy = true;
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
  if (invites[0]) setHashToInvite(result.roomId, invites[0].inviteToken);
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
  setHashToInvite(cred.roomId, result.inviteToken);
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
  advice = null;
  adviceContextKey = null;
  const fresh = await api.act(payload);
  applyState(fresh);
}

async function doAdvice() {
  const cred = activeCred();
  const result = await api.advice({ roomId: cred.roomId, seatToken: cred.seatToken });
  advice = result;
  adviceContextKey = adviceKeyFor(state);
  render();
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
  raiseAmount = null;
  joinParams = null;
  try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch { /* ignore */ }
  managePolling();
  clearError();
  render();
}

// ---------- רינדור ----------
function render() {
  demoBannerEl.hidden = !DEMO;
  modeChipEl.hidden = false;
  modeChipEl.textContent = DEMO ? 'הדגמה מקומית' : 'משחק מרחוק';
  if (!state || !activeCred()) {
    appEl.innerHTML = startScreenHtml();
  } else {
    appEl.innerHTML = roomHtml();
  }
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
        ? '<p class="hint">הגעת מקישור הזמנה לכיסא שלך. רק שם ואישור גיל — וזהו.</p>'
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
  if (seat.bet > 0) meta.push(`הימר ${num(seat.bet)}`);
  if (seat.contributed > 0 && seat.contributed !== seat.bet) meta.push(`סך ביד ${num(seat.contributed)}`);
  if (seat.lastAction) meta.push(esc(actionLabel(seat.lastAction)));
  return `
    <div class="seat ${isTurn ? 'is-turn' : ''} ${isNext ? 'is-next' : ''} ${isYou ? 'is-you' : ''} ${seat.folded && state.phase !== 'lobby' ? 'folded' : ''} ${seat.waiting ? 'is-waiting' : ''}"${isTurn ? ` aria-label="${esc(seat.name || ('כיסא ' + seat.seat))} — ${isYou ? 'התור שלך' : 'התור שלו'}"` : ''}>
      <div class="seat-name">${esc(seat.name || ('כיסא ' + seat.seat))}</div>
      <div class="seat-role">${esc(ROLE_LABELS[seat.role] || seat.role || '')}</div>
      <div class="seat-cards">${cards}</div>
      <div class="seat-stack">${num(seat.stack)} נק׳</div>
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

function winnersHtml() {
  if (state.phase !== 'hand_over' || !Array.isArray(state.winners) || !state.winners.length) return '';
  const nameOf = (seatNum) => {
    const s = (state.seats || []).find((x) => x.seat === seatNum);
    return s ? s.name : ('כיסא ' + seatNum);
  };
  const lines = state.winners.map((w) =>
    `<div>🏆 ${esc(nameOf(w.seat))} זכה ב-${num(w.amount)} נקודות${w.hand ? ' — ' + esc(w.hand) : ''}</div>`
  ).join('');
  return `<div class="winners">${lines}</div>`;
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

function lobbyPanelHtml() {
  scheduleOnlineNextHand();
  const host = isHostView();
  const parts = [];
  if (state.phase === 'hand_over') parts.push(onlineNextHandHtml());
  if (host) {
    const waiting = state.waitingFriendCount ?? (state.seats || []).filter((x) => x.waiting).length;
    if (DEMO && waiting > 0) {
      parts.push(`<button type="button" class="btn-primary btn-big" data-action="simulate-friend" ${busy ? 'disabled' : ''}>צרף חבר מדומה לכיסא הבא</button>`);
    }
    parts.push(`
      <button type="button" class="btn-primary btn-big" data-action="start" ${busy || !state.canStart ? 'disabled' : ''}>
        ${state.phase === 'hand_over' ? 'יד חדשה' : 'התחל משחק'}
      </button>
      ${waiting > 0 ? `<p class="hint">עוד ממתינים ל־${num(waiting)} חברים. ההתחלה הרגילה תתאפשר כשכולם יצטרפו.</p>
      <button type="button" class="btn-big" data-action="start-with-bots" ${busy || !state.canStartWithBots ? 'disabled' : ''}>החלף ממתינים בבוטים והתחל</button>` : ''}`);
  } else {
    parts.push(`<p class="waiting">${state.phase === 'hand_over' ? 'היד הבאה תתחיל אוטומטית…' : 'ממתין שהמארח יתחיל את המשחק…'}</p>`);
  }
  return `<section class="panel"><h2>${state.phase === 'hand_over' ? 'היד הסתיימה' : 'לובי'}</h2>${parts.join('')}</section>`;
}

function actionsHtml() {
  if (!isMyTurn()) {
    const turnSeat = (state.seats || []).find((s) => s.seat === state.turn);
    const who = turnSeat ? turnSeat.name : 'שחקן אחר';
    return `<section class="panel"><p class="waiting">התור של ${esc(who)}…</p></section>`;
  }
  const you = state.you;
  const toCall = Number(state.toCall) || 0;
  const maxRaiseTo = Number(state.maxRaiseTo) || 0;
  const minRaiseTo = Math.min(Number(state.minRaiseTo) || 0, maxRaiseTo);
  const canRaise = maxRaiseTo > (Number(state.currentBet) || 0) && you.stack > toCall;
  if (canRaise) {
    if (raiseAmount === null || raiseAmount < minRaiseTo || raiseAmount > maxRaiseTo) {
      raiseAmount = minRaiseTo;
    }
  }
  const callLabel = toCall >= you.stack
    ? `להשוות ${num(you.stack)} (כל הערימה)`
    : `להשוות ${num(toCall)}`;
  return `
    <section class="panel">
      <h2>התור שלך</h2>
      <div class="actions">
        <button type="button" class="btn-fold btn-big" data-action="act-fold" ${busy ? 'disabled' : ''}>קיפול</button>
        ${toCall === 0
          ? `<button type="button" class="btn-call btn-big" data-action="act-check" ${busy ? 'disabled' : ''}>צ׳ק</button>`
          : `<button type="button" class="btn-call btn-big" data-action="act-call" ${busy ? 'disabled' : ''}>${esc(callLabel)}</button>`}
        ${canRaise ? `
        <div class="btn-raise-wrap">
          <p class="raise-label">העלאה ל־<span id="raise-amount-label">${num(raiseAmount)}</span> נקודות</p>
          <div class="raise-controls">
            <input type="range" id="raise-slider" min="${minRaiseTo}" max="${maxRaiseTo}" step="1" value="${raiseAmount}" aria-label="סכום העלאה" ${busy ? 'disabled' : ''}>
            <input type="number" id="raise-number" min="${minRaiseTo}" max="${maxRaiseTo}" step="1" value="${raiseAmount}" aria-label="סכום העלאה במספר" ${busy ? 'disabled' : ''}>
          </div>
          <p class="raise-fit" id="raise-fit" aria-live="polite">${esc(raiseFitText(raiseAmount))}</p>
          <button type="button" class="btn-raise btn-big" id="raise-button" data-action="act-raise" style="width:100%" ${busy ? 'disabled' : ''}>העלאה ל־${num(raiseAmount)}</button>
        </div>` : ''}
      </div>
    </section>`;
}

function raiseFitText(amount) {
  // רק מארח עם המלצה פתוחה רואה התאמה למטרה; חבר בלי המלצות בכלל.
  if (!isHostView() || !advice || !advice.raiseIntent) return '';
  const intent = advice.raiseIntent;
  const ratio = intent.sizing > 0 ? amount / intent.sizing : 1;
  const behind = Math.max(0, (state.you.stack || 0) - Math.max(0, amount - (state.currentBet - state.toCall)));
  const base = `${intent.label} · מומלץ ל־${num(intent.sizing)} · קופה ${num(intent.pot)} · נשאר לך ${num(behind)} · ערימות יריבים ${(intent.opponentStacks || []).join('/')}`;
  if (ratio >= 0.85 && ratio <= 1.18) return `${base} · הסכום מתאים למטרה.`;
  if (ratio < 0.85) return `${base} · קטן מהמומלץ: ${intent.kind === 'value' || intent.kind === 'thin' ? 'תגבה פחות ותיתן מחיר טוב למשיכות.' : 'עלול לא לקפל מספיק.'}`;
  return `${base} · גדול מהמומלץ: ${intent.kind === 'value' ? 'עלול להבריח ידיים חלשות שרצית שישוו.' : intent.kind === 'thin' ? 'גדול מדי לערך דק — יד חלשה תברח ויד חזקה תישאר.' : 'מסכן יותר בלי תוספת קיפולים שמצדיקה את זה.'}`;
}

function adviceHtml() {
  // חבר לא רואה כפתור המלצה, סיכויים או משוב — בכלל לא מרונדר.
  if (!isHostView() || state.phase !== 'playing') return '';
  if (!advice) {
    return `
      <section class="panel">
        <button type="button" class="btn-primary" data-action="advice" ${busy ? 'disabled' : ''}>הצג המלצה</button>
        <p class="hint">ההמלצה מופיעה רק בלחיצה, ונסגרת בתור או ביד חדשים.</p>
      </section>`;
  }
  const equity = pct(advice.equityPct);
  const required = pct(advice.requiredPct);
  return `
    <section class="panel advice-panel">
      <p class="headline">${esc(advice.headline || 'המלצה')}</p>
      ${advice.raiseIntent ? `<p class="raise-intent raise-intent-${esc(advice.raiseIntent.kind)}">${esc(advice.raiseIntent.shortText)}</p>` : ''}
      ${advice.detail ? `<p>${esc(advice.detail)}</p>` : ''}
      <div class="advice-nums">
        ${equity ? `<span class="num">סיכוי לנצח: ${equity}</span>` : ''}
        ${required ? `<span class="num">סיכוי נדרש להשוות: ${required}</span>` : ''}
      </div>
      <div class="row-buttons">
        <button type="button" class="btn-small" data-action="advice-close">סגור המלצה</button>
      </div>
    </section>`;
}

function roomHtml() {
  const cred = activeCred();
  const seats = [...(state.seats || [])].sort((a, b) => a.seat - b.seat);
  const sideParts = [];
  sideParts.push(demoToggleHtml());
  sideParts.push(inviteHtml());
  if (state.phase === 'playing') {
    sideParts.push(actionsHtml());
    sideParts.push(adviceHtml());
  } else {
    sideParts.push(lobbyPanelHtml());
  }
  return `
    <div class="room-line">
      <span class="room-id">חדר: ${esc(state.roomId || cred.roomId)}</span>
      <span>
        ${isHostView() && state.phase === 'playing' && (state.seats || []).some((x) => x.waiting && hostInvite(x.seat))
          ? `<button type="button" class="btn-ghost" data-action="copy-invite" data-seat="${(state.seats || []).find((x) => x.waiting && hostInvite(x.seat)).seat}" ${busy ? 'disabled' : ''}>העתק קישור ממתין</button>` : ''}
        <button type="button" class="btn-ghost" data-action="leave" ${busy ? 'disabled' : ''}>צא מהחדר</button>
      </span>
    </div>
    ${expiryLineHtml()}
    <div class="layout">
      <section class="table-panel" aria-label="שולחן">
        ${infoBarHtml()}
        <p class="message-line" aria-live="polite">${esc(state.message || '')}</p>
        ${boardHtml()}
        <div class="seats">${seats.map(seatHtml).join('')}</div>
        ${winnersHtml()}
      </section>
      <div class="side-panel">${sideParts.join('')}</div>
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
  const btn = event.target.closest('button[data-action]');
  if (!btn || btn.disabled) return;
  const action = btn.dataset.action;
  if (action === 'simulate-friend') run(doSimulateFriend);
  else if (action === 'view-host') run(() => doToggleView('host'));
  else if (action === 'view-friend') run(() => doToggleView(friendRole(Number(btn.dataset.seat) || 1)));
  else if (action === 'next-hand-now') run(() => doStart(false), { refreshOnError: true });
  else if (action === 'next-hand-pause') run(() => doControlNextHand('pause'), { refreshOnError: true });
  else if (action === 'next-hand-resume') run(() => doControlNextHand('resume'), { refreshOnError: true });
  else if (action === 'next-hand-cancel') run(() => doControlNextHand('cancel'), { refreshOnError: true });
  else if (action === 'start') run(() => doStart(false), { refreshOnError: true });
  else if (action === 'start-with-bots') run(() => doStart(true), { refreshOnError: true });
  else if (action === 'reset-seat') run(() => doResetSeat(Number(btn.dataset.seat)), { refreshOnError: true });
  else if (action === 'act-fold') run(() => doAct('fold'), { refreshOnError: true });
  else if (action === 'act-check') run(() => doAct('check'), { refreshOnError: true });
  else if (action === 'act-call') run(() => doAct('call'), { refreshOnError: true });
  else if (action === 'act-raise') run(() => doAct('raise'), { refreshOnError: true });
  else if (action === 'advice') run(doAdvice);
  else if (action === 'advice-close') { advice = null; adviceContextKey = null; render(); }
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
    const fit = document.getElementById('raise-fit');
    if (fit) fit.textContent = raiseFitText(value);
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
document.addEventListener('visibilitychange', () => { if (!document.hidden) pollOnce(); });
window.addEventListener('focus', () => pollOnce());
window.addEventListener('pageshow', () => pollOnce());
window.addEventListener('online', () => pollOnce());

// ---------- אתחול ----------
async function init() {
  render();
  if (DEMO) return; // בהדגמה החדר חי רק בדף; רענון מתחיל מחדש.
  // משחק מרחוק: ניסיון חזרה לחדר קיים מה-sessionStorage (לפי חדר).
  let roomId = joinParams ? joinParams.roomId : null;
  if (!roomId) {
    try { roomId = sessionStorage.getItem('poker-online:last-room'); } catch { roomId = null; }
  }
  if (!roomId) return;
  const stored = readStoredSeat(roomId);
  if (!stored || !stored.seatToken) return;
  busy = true;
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
    } else {
      // טוקן ישן/לא תקף: נשארים במסך הפתיחה (הצטרפות מהקישור אם יש).
      clearStoredSeat(roomId);
      if (joinParams) showError(new Error('לא הצלחנו לחזור לחדר הקודם. אפשר להצטרף שוב מהקישור.'));
    }
  } finally {
    busy = false;
    render();
    if (pollQueued) { pollQueued = false; pollOnce(); }
  }
}

init();
