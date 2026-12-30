/* v0.38.0 — צופה שקט אחרי קיפול. v0.37.4 — צלילי פעולה קצרים ב־WebAudio, בלי קבצי שמע.
   זכייה בכסף: מפל של הרבה מטבעות מתכתיים, חזק וגבוה יותר וארוך מעט,
   רק אצל הזוכה במעבר להצגת הזכייה. השתקה נשמרת כרגיל.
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
  /* מתכוני סאונד מפורשים לפי בקשת תומר; גם ניתנים לבדיקה בלי חומרת שמע. */
  const SOUND_RECIPES = Object.freeze({
    fold: Object.freeze([
      { type: 'felt-slide', delay: 0, duration: 0.24, gain: 0.075, from: 1500, to: 650 }
    ]),
    check: Object.freeze([
      { type: 'table-knock', delay: 0, duration: 0.075, gain: 0.18, frequency: 150 },
      { type: 'table-knock', delay: 0.115, duration: 0.075, gain: 0.16, frequency: 138 }
    ]),
    call: Object.freeze([
      { type: 'coin-clink', delay: 0, duration: 0.075, gain: 0.105, frequency: 4300 },
      { type: 'coin-clink', delay: 0.045, duration: 0.07, gain: 0.095, frequency: 5400 },
      { type: 'coin-clink', delay: 0.09, duration: 0.08, gain: 0.088, frequency: 4800 }
    ]),
    raise: Object.freeze([
      { type: 'coin-clink', delay: 0, duration: 0.08, gain: 0.11, frequency: 4100 },
      { type: 'coin-clink', delay: 0.04, duration: 0.075, gain: 0.105, frequency: 5200 },
      { type: 'coin-clink', delay: 0.08, duration: 0.075, gain: 0.1, frequency: 4600 },
      { type: 'coin-clink', delay: 0.12, duration: 0.085, gain: 0.095, frequency: 5900 },
      { type: 'coin-clink', delay: 0.165, duration: 0.09, gain: 0.09, frequency: 5000 }
    ]),
    allin: Object.freeze([
      { type: 'coin-clink', delay: 0, duration: 0.09, gain: 0.045, frequency: 3900 },
      { type: 'coin-clink', delay: 0.045, duration: 0.085, gain: 0.043, frequency: 5100 },
      { type: 'coin-clink', delay: 0.09, duration: 0.085, gain: 0.04, frequency: 4500 },
      { type: 'coin-clink', delay: 0.135, duration: 0.09, gain: 0.037, frequency: 5800 },
      { type: 'coin-clink', delay: 0.185, duration: 0.1, gain: 0.033, frequency: 4900 },
      { type: 'coin-clink', delay: 0.24, duration: 0.11, gain: 0.028, frequency: 5500 }
    ]),
    turn: Object.freeze([
      { type: 'high-bell', delay: 0, duration: 0.42, gain: 0.12, frequency: 1568 }
    ]),
    /* מפל מטבעות לזוכה בלבד: 20 נקישות מתכת גבוהות וצפופות,
       חזקות מהשוואה/העלאה/אול־אין ודועכות בהדרגה לאורך כ־0.70 שניות. */
    win: Object.freeze([
      { type: 'coin-clink', delay: 0.000, duration: 0.100, gain: 0.082, frequency: 4600 },
      { type: 'coin-clink', delay: 0.021, duration: 0.095, gain: 0.077, frequency: 6300 },
      { type: 'coin-clink', delay: 0.043, duration: 0.100, gain: 0.080, frequency: 5400 },
      { type: 'coin-clink', delay: 0.067, duration: 0.090, gain: 0.073, frequency: 7000 },
      { type: 'coin-clink', delay: 0.093, duration: 0.100, gain: 0.077, frequency: 4900 },
      { type: 'coin-clink', delay: 0.120, duration: 0.095, gain: 0.071, frequency: 6600 },
      { type: 'coin-clink', delay: 0.147, duration: 0.100, gain: 0.074, frequency: 5700 },
      { type: 'coin-clink', delay: 0.176, duration: 0.090, gain: 0.068, frequency: 7300 },
      { type: 'coin-clink', delay: 0.206, duration: 0.100, gain: 0.072, frequency: 5200 },
      { type: 'coin-clink', delay: 0.236, duration: 0.095, gain: 0.066, frequency: 6800 },
      { type: 'coin-clink', delay: 0.267, duration: 0.100, gain: 0.069, frequency: 6000 },
      { type: 'coin-clink', delay: 0.299, duration: 0.090, gain: 0.063, frequency: 7400 },
      { type: 'coin-clink', delay: 0.332, duration: 0.100, gain: 0.066, frequency: 5500 },
      { type: 'coin-clink', delay: 0.366, duration: 0.095, gain: 0.060, frequency: 6900 },
      { type: 'coin-clink', delay: 0.400, duration: 0.100, gain: 0.063, frequency: 6100 },
      { type: 'coin-clink', delay: 0.435, duration: 0.090, gain: 0.057, frequency: 7200 },
      { type: 'coin-clink', delay: 0.471, duration: 0.100, gain: 0.060, frequency: 5800 },
      { type: 'coin-clink', delay: 0.508, duration: 0.095, gain: 0.054, frequency: 6700 },
      { type: 'coin-clink', delay: 0.546, duration: 0.100, gain: 0.056, frequency: 6300 },
      { type: 'coin-clink', delay: 0.584, duration: 0.120, gain: 0.050, frequency: 7000 }
    ]),
    card: Object.freeze([
      { type: 'felt-slide', delay: 0, duration: 0.09, gain: 0.022, from: 1800, to: 1100 }
    ])
  });
  function recipeForKind(kind) {
    return (SOUND_RECIPES[kind] || []).map((step) => ({ ...step }));
  }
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
  let recentDirectAction = null;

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
     snapshot: {handId, phase, boardCount, turnSeat, mySeat, winners:[seat], winAmount,
                actions:{seat:{kind,label,allin,actor}}, actors:{seat:'me'|'friend'|'bot'}}
     שינוי adviceOpen בלבד אינו אירוע צליל. */
  function eventDetailsForTransition(prev, next) {
    if (!prev || !next) return [];
    const mine = [];
    const friend = [];
    const system = [];
    const newHand = prev.handId !== next.handId && next.phase === 'playing';
    /* v0.38.0 צופה שקט: אחרי שקיפלתי אין צלילי ביניים (חבר/קלף/סוף יד)
       עד היד הבאה. צליל הקיפול עצמו מנוגן ישירות בלחיצה. */
    if (!newHand && (prev.spectating || next.spectating)) return [];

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

    const wonMoney = !Number.isFinite(next.winAmount) || next.winAmount > 0;
    const wonNow = next.phase === 'hand_over' && prev.phase !== 'hand_over' &&
      Array.isArray(next.winners) && next.winners.includes(next.mySeat) && wonMoney;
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
    unlocked = true;
    const ctx = ensureContext();
    if (ctx && ctx.state !== 'running' && !tabHidden && ctx.resume) {
      try { return Promise.resolve(ctx.resume()).catch(() => {}); } catch { return Promise.resolve(); }
    }
    return Promise.resolve();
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
  function noise(at, duration, gainValue, options = {}) {
    const ctx = context;
    const length = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = options.type || 'bandpass';
    const from = options.from || options.frequency || 1800;
    filter.frequency.setValueAtTime(from, at);
    if (options.to) filter.frequency.exponentialRampToValueAtTime(options.to, at + duration);
    filter.Q.value = options.q ?? 0.8;
    const gain = ctx.createGain();
    const peak = Math.max(0.0002, gainValue);
    const attack = Math.min(duration / 2, options.attack ?? 0.002);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(peak, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    source.connect(filter).connect(gain).connect(ctx.destination);
    registerSource(source);
    source.start(at);
  }
  function playRecipeStep(step, at, volume) {
    const start = at + step.delay;
    const gain = step.gain * volume;
    if (step.type === 'coin-clink') {
      /* רעש מטבעות: נקישת מתכת קצרה + הרמוניות גבוהות, בלי צליל משחקי. */
      noise(start, step.duration, gain, { frequency: step.frequency, q: 14, attack: 0.001 });
      tone(step.frequency, start, step.duration, 'sine', gain * 0.55);
      tone(step.frequency * 1.51, start, step.duration * 0.72, 'sine', gain * 0.28);
    } else if (step.type === 'table-knock') {
      /* דפיקה על שולחן: גוף נמוך ומכה עמומה קצרה. */
      noise(start, step.duration, gain * 0.8, { type: 'lowpass', frequency: 420, q: 0.7, attack: 0.001 });
      tone(step.frequency, start, step.duration, 'triangle', gain, step.frequency * 0.72);
    } else if (step.type === 'felt-slide') {
      /* החלקת קלפים רכה על בד: רעש מסונן שיורד בתדר, בלי טון. */
      noise(start, step.duration, gain, {
        from: step.from, to: step.to, q: 0.65, attack: Math.min(0.04, step.duration / 3)
      });
    } else if (step.type === 'high-bell') {
      /* פעמון גבוה וברור לתורי, גם במכשיר של החבר שתורו. */
      tone(step.frequency, start, step.duration, 'sine', gain);
      tone(step.frequency * 2.76, start, step.duration * 0.55, 'sine', gain * 0.32);
      tone(step.frequency * 5.4, start, step.duration * 0.28, 'sine', gain * 0.12);
    } else if (step.type === 'tone') {
      tone(step.frequency, start, step.duration, 'triangle', gain);
    }
  }
  function playOne(kind, delaySeconds = 0, volume = 1, nowMs = Date.now(), options = {}) {
    if (!SOUND_KINDS.includes(kind) || (!options.direct && (!unlocked || isSilentNow(nowMs)))) return false;
    if (options.direct && !enabled) return false;
    const ctx = ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});

    const desiredAtMs = nowMs + Math.max(0, delaySeconds) * 1000;
    const scheduledAtMs = options.direct ? desiredAtMs : Math.max(desiredAtMs, nextAvailableAtMs);
    nextAvailableAtMs = scheduledAtMs + MIN_GAP_MS;
    const at = ctx.currentTime + Math.max(0, scheduledAtMs - nowMs) / 1000;
    const v = Math.max(0, Math.min(1, Number(volume) || 0));
    if (!v) return false;
    try {
      recipeForKind(kind).forEach((step) => playRecipeStep(step, at, v));
    } catch { return false; }
    return true;
  }
  /* פעולה שלי מנוגנת מיד בלחיצה/אישור, לא ממעבר מצב שעלול להימחק
     כששרת/בוטים מקדמים רחוב ומאפסים lastAction לפני שהמצב חוזר.
     עוקף baseline/קריינות/rate-limit, אבל מכבד השתקה. */
  function playMyAction(action, options = {}) {
    const kind = normalizeAction(typeof action === 'string' ? { kind: action } : action);
    if (!kind || !enabled) return false;
    const nowMs = Number.isFinite(options.nowMs) ? options.nowMs : Date.now();
    recentDirectAction = { kind, atMs: nowMs };
    unlocked = true;
    const ctx = ensureContext();
    if (!ctx) return false;
    const start = () => playOne(kind, 0, 1, Date.now(), { direct: true });
    if (ctx.state !== 'running' && ctx.resume) {
      try { Promise.resolve(ctx.resume()).then(start).catch(start); } catch { start(); }
    } else start();
    return true;
  }
  function playTransition(prev, next, options = {}) {
    const nowMs = Number.isFinite(options.nowMs) ? options.nowMs : Date.now();
    let details = eventDetailsForTransition(prev, next);
    if (recentDirectAction && nowMs - recentDirectAction.atMs < 3000) {
      details = details.filter((event) => !(event.actor === 'me' && event.kind === recentDirectAction.kind));
    }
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
      document.addEventListener(name, unlock, { passive: true });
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
    recentDirectAction = null;
  }
  return {
    SOUND_KINDS, SOUND_RECIPES, recipeForKind, STORAGE_KEY, MIN_GAP_MS, VOLUMES,
    eventsForTransition, eventDetailsForTransition, normalizeAction, planPlayback,
    playTransition, playOne, playMyAction, setEnabled, isEnabled: () => enabled,
    setNarrationActive, noteVisibility, isSilentNow, stopScheduledSounds,
    isUnlocked: () => unlocked, unlock, updateToggleButtons, resetForTests
  };
});
