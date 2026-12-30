/* v0.37.0 — צלילי פעולה קצרים ב־WebAudio, בלי קבצי שמע.
   כוונון Lovable: בעיקר הפעולה שלי, תורי וניצחון שלי. חבר חלש ומוגבל,
   בלי רצף בוטים, בלי צליל לפתיחת המלצה, שקט בלשונית מוסתרת/קריינות,
   מינימום 120ms בין צלילים ובלי replay בחזרה ללשונית. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.PokerSounds = api;
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';
  const STORAGE_KEY = 'poker-sound-enabled-v1';
  const SOUND_KINDS = ['fold', 'check', 'call', 'raise', 'allin', 'win', 'turn', 'card'];
  const MIN_GAP_MS = 120;
  const RETURN_SYNC_WINDOW_MS = 1500;
  const VOLUMES = { me: 1, friend: 0.35, system: 0.4 };
  let enabled = true;
  let context = null;
  let unlocked = false;
  let nextAvailableAtMs = 0;
  let narrationActive = false;
  let tabHidden = typeof document !== 'undefined' && !!document.hidden;
  let wasHidden = tabHidden;
  let returnSyncPending = false;
  let returnSyncUntilMs = 0;
  const activeSources = new Set();

  try {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
    if (saved !== null) enabled = saved === '1';
  } catch { /* אחסון חסום: ברירת מחדל מופעל, בלי לחסום משחק */ }

  function normalizeAction(action) {
    if (!action) return '';
    const kind = String(action.kind || '').toLowerCase();
    const label = String(action.label || action.lastAction || '');
    if (action.allin || label.includes('אול־אין') || label.includes('אול-אין') || kind === 'allin') return 'allin';
    if (kind === 'bet' || kind === 'raise' || label.startsWith('העלאה') || label.startsWith('הימור')) return 'raise';
    if (kind === 'call' || label.startsWith('השוואה')) return 'call';
    if (kind === 'check' || label === 'צ׳ק' || label === "צ'ק") return 'check';
    if (kind === 'fold' || label === 'קיפול') return 'fold';
    return '';
  }

  function actorForSeat(snapshot, seat, action) {
    if (String(seat) === String(snapshot.mySeat)) return 'me';
    const raw = String(
      (action && (action.actor || action.actorType || action.role)) ||
      (snapshot.actors && snapshot.actors[seat]) || ''
    ).toLowerCase();
    if (raw === 'me' || raw === 'self' || raw === 'hero') return 'me';
    if (raw === 'bot' || raw === 'champion' || raw === 'opponent-bot') return 'bot';
    /* ברירת מחדל לשחקן אחר היא חבר אנושי: חלש ומוגבל, לא בוט. */
    return 'friend';
  }

  function detail(kind, actor, priority) {
    return { kind, actor, volume: VOLUMES[actor] ?? VOLUMES.system, priority };
  }

  /* מעבר מצב -> אירועי צליל מפורטים.
     snapshot: {handId, phase, boardCount, turnSeat, mySeat, winners:[seat],
                actions:{seat:{kind,label,allin,actor}}, actors:{seat:'me'|'friend'|'bot'}}
     שינוי adviceOpen בלבד אינו אירוע צליל. */
  function eventDetailsForTransition(prev, next) {
    if (!prev || !next) return [];
    const mine = [];
    const friend = [];
    const system = [];
    const newHand = prev.handId !== next.handId && next.phase === 'playing';

    if (newHand) {
      system.push(detail('card', 'system', 2));
    } else {
      const prevActions = prev.actions || {};
      const nextActions = next.actions || {};
      Object.keys(nextActions).sort((a, b) => Number(a) - Number(b)).forEach((seat) => {
        const before = normalizeAction(prevActions[seat]);
        const after = normalizeAction(nextActions[seat]);
        const beforeLabel = String((prevActions[seat] || {}).label || '');
        const afterLabel = String((nextActions[seat] || {}).label || '');
        if (!after || (after === before && afterLabel === beforeLabel)) return;
        const actor = actorForSeat(next, seat, nextActions[seat]);
        if (actor === 'me') mine.push(detail(after, 'me', 4));
        else if (actor === 'friend') friend.push(detail(after, 'friend', 1));
        /* בוטים/אלופים לא יוצרים רצף צלילים. */
      });
      if ((next.boardCount || 0) > (prev.boardCount || 0)) {
        system.push(detail('card', 'system', 2));
      }
    }

    const wonNow = next.phase === 'hand_over' && prev.phase !== 'hand_over' &&
      Array.isArray(next.winners) && next.winners.includes(next.mySeat);
    const myTurnNow = next.phase === 'playing' && next.turnSeat !== null &&
      next.turnSeat !== undefined && next.turnSeat === next.mySeat &&
      (newHand || prev.turnSeat !== next.turnSeat || prev.phase !== 'playing');

    /* חבר: לכל היותר צליל חלש אחד במעבר, האחרון שנראה במעבר. */
    const events = [...mine.slice(-1), ...friend.slice(-1), ...system.slice(-1)];
    if (wonNow) events.push(detail('win', 'me', 5));
    else if (myTurnNow) events.push(detail('turn', 'me', 5));

    /* לא מעצבן: לכל היותר 3 צלילים. בעומס מוותרים קודם על חבר, אחר כך
       על קלף; הפעולה שלי, תורי וניצחון שלי לא נדחקים. */
    while (events.length > 3) {
      const dropAt = events.findIndex((event) => event.actor === 'friend');
      const systemAt = events.findIndex((event) => event.actor === 'system');
      events.splice(dropAt >= 0 ? dropAt : systemAt, 1);
    }
    return events;
  }

  function eventsForTransition(prev, next) {
    return eventDetailsForTransition(prev, next).map((event) => event.kind);
  }

  function planPlayback(events, nowMs = Date.now(), availableAtMs = nextAvailableAtMs) {
    let cursor = Math.max(nowMs, availableAtMs || 0);
    const planned = (events || []).map((event) => {
      const scheduledAtMs = cursor;
      cursor += MIN_GAP_MS;
      return { ...event, scheduledAtMs, delayMs: scheduledAtMs - nowMs };
    });
    return { planned, nextAvailableAtMs: cursor };
  }

  function narrationIsActive() {
    if (narrationActive) return true;
    try {
      return typeof speechSynthesis !== 'undefined' &&
        !!(speechSynthesis.speaking || speechSynthesis.pending);
    } catch { return false; }
  }

  function isSilentNow(nowMs = Date.now()) {
    if (!enabled || tabHidden || narrationIsActive()) return true;
    if (returnSyncPending) {
      if (nowMs <= returnSyncUntilMs) return true;
      returnSyncPending = false;
    }
    return false;
  }

  function stopScheduledSounds() {
    activeSources.forEach((source) => {
      try { source.stop(); } catch { /* כבר נעצר */ }
    });
    activeSources.clear();
    nextAvailableAtMs = 0;
  }

  function setNarrationActive(active) {
    narrationActive = !!active;
    if (narrationActive) stopScheduledSounds();
    return narrationActive;
  }

  function noteVisibility(hidden, nowMs = Date.now()) {
    tabHidden = !!hidden;
    if (tabHidden) {
      wasHidden = true;
      returnSyncPending = false;
      stopScheduledSounds();
    } else if (wasHidden) {
      /* הסנכרון הראשון אחרי חזרה הוא baseline בלבד, בלי replay. */
      wasHidden = false;
      returnSyncPending = true;
      returnSyncUntilMs = nowMs + RETURN_SYNC_WINDOW_MS;
    }
    return tabHidden;
  }

  function ensureContext() {
    if (context) return context;
    const AudioCtor = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
    if (!AudioCtor) return null;
    try { context = new AudioCtor(); } catch { context = null; }
    return context;
  }
  function unlock() {
    if (unlocked) return;
    unlocked = true;
    const ctx = ensureContext();
    if (ctx && ctx.state === 'suspended' && !tabHidden) ctx.resume().catch(() => {});
  }
  function registerSource(source) {
    activeSources.add(source);
    source.onended = () => activeSources.delete(source);
  }
  function tone(freq, at, duration, type = 'sine', gainValue = 0.045, slideTo = null) {
    const ctx = context;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, at);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, at + duration);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, gainValue), at + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    osc.connect(gain).connect(ctx.destination);
    registerSource(osc);
    osc.start(at);
    osc.stop(at + duration + 0.02);
  }
  function noise(at, duration, gainValue, filterFreq) {
    const ctx = context;
    const length = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = filterFreq;
    filter.Q.value = 0.8;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(Math.max(0.0002, gainValue), at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    source.connect(filter).connect(gain).connect(ctx.destination);
    registerSource(source);
    source.start(at);
  }
  function playOne(kind, delaySeconds = 0, volume = 1, nowMs = Date.now()) {
    if (!unlocked || !SOUND_KINDS.includes(kind) || isSilentNow(nowMs)) return false;
    const ctx = ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});

    const desiredAtMs = nowMs + Math.max(0, delaySeconds) * 1000;
    const scheduledAtMs = Math.max(desiredAtMs, nextAvailableAtMs);
    nextAvailableAtMs = scheduledAtMs + MIN_GAP_MS;
    const at = ctx.currentTime + Math.max(0, scheduledAtMs - nowMs) / 1000;
    const v = Math.max(0, Math.min(1, Number(volume) || 0));
    if (!v) return false;
    try {
      if (kind === 'fold') { noise(at, 0.09, 0.025 * v, 900); tone(220, at, 0.1, 'sine', 0.025 * v, 150); }
      else if (kind === 'check') { tone(180, at, 0.06, 'triangle', 0.05 * v); tone(180, at + 0.085, 0.06, 'triangle', 0.04 * v); }
      else if (kind === 'call') { noise(at, 0.07, 0.04 * v, 2600); noise(at + 0.055, 0.07, 0.035 * v, 3200); }
      else if (kind === 'raise') { noise(at, 0.08, 0.045 * v, 2400); noise(at + 0.06, 0.08, 0.04 * v, 3000); tone(520, at + 0.03, 0.11, 'triangle', 0.035 * v, 740); }
      else if (kind === 'allin') { [0, 0.07, 0.14].forEach((d, i) => noise(at + d, 0.09, 0.05 * v, 2200 + i * 500)); tone(392, at, 0.22, 'triangle', 0.045 * v, 784); }
      else if (kind === 'win') { [523, 659, 784].forEach((f, i) => tone(f, at + i * 0.09, 0.16, 'triangle', 0.045 * v)); }
      else if (kind === 'turn') { tone(880, at, 0.09, 'sine', 0.04 * v); tone(1175, at + 0.1, 0.11, 'sine', 0.035 * v); }
      else if (kind === 'card') { noise(at, 0.08, 0.03 * v, 1800); }
    } catch { return false; }
    return true;
  }
  function playTransition(prev, next, options = {}) {
    const nowMs = Number.isFinite(options.nowMs) ? options.nowMs : Date.now();
    const details = eventDetailsForTransition(prev, next);
    if (!details.length) return [];
    if (isSilentNow(nowMs)) {
      /* מעבר שקט נצרך כ-baseline אצל הקורא; לא נשמר ל-replay. */
      if (returnSyncPending && nowMs <= returnSyncUntilMs) returnSyncPending = false;
      return [];
    }
    const plan = planPlayback(details, nowMs, nextAvailableAtMs);
    plan.planned.forEach((event) => playOne(event.kind, event.delayMs / 1000, event.volume, nowMs));
    return plan.planned.map((event) => event.kind);
  }
  function setEnabled(value) {
    enabled = !!value;
    try { localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0'); } catch { /* ממשיכים בלי שמירה */ }
    updateToggleButtons();
    if (!enabled) stopScheduledSounds();
    else unlock();
    return enabled;
  }
  function updateToggleButtons() {
    if (typeof document === 'undefined') return;
    document.querySelectorAll('[data-sound-toggle]').forEach((button) => {
      button.textContent = enabled ? '🔊' : '🔇';
      button.setAttribute('aria-pressed', String(enabled));
      button.setAttribute('aria-label', enabled ? 'השתקת צלילי משחק' : 'הפעלת צלילי משחק');
      button.title = enabled ? 'השתקת צלילי משחק' : 'הפעלת צלילי משחק';
    });
  }
  function init() {
    if (typeof document === 'undefined') return;
    noteVisibility(!!document.hidden);
    updateToggleButtons();
    document.addEventListener('click', (event) => {
      if (event.target.closest && event.target.closest('[data-sound-toggle]')) setEnabled(!enabled);
    });
    document.addEventListener('visibilitychange', () => noteVisibility(!!document.hidden));
    ['pointerdown', 'keydown', 'touchstart'].forEach((name) => {
      document.addEventListener(name, unlock, { once: true, passive: true });
    });
  }
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  }
  function resetForTests() {
    enabled = true;
    unlocked = false;
    nextAvailableAtMs = 0;
    narrationActive = false;
    tabHidden = false;
    wasHidden = false;
    returnSyncPending = false;
    returnSyncUntilMs = 0;
    activeSources.clear();
  }
  return {
    SOUND_KINDS, STORAGE_KEY, MIN_GAP_MS, VOLUMES,
    eventsForTransition, eventDetailsForTransition, normalizeAction, planPlayback,
    playTransition, playOne, setEnabled, isEnabled: () => enabled,
    setNarrationActive, noteVisibility, isSilentNow, stopScheduledSounds,
    isUnlocked: () => unlocked, unlock, updateToggleButtons, resetForTests
  };
});
