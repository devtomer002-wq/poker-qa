'use strict';
/* סדנת דמה 18+: טריקים בפוקר במצבים עם חבובה — נבנתה לפי עקרונות הסדנה שלנו:
   רקע בתחילת כל שיעור וסרטון, קריינות לכל מקטע, שלבים רצופים 1..6,
   סיכום ובוחן בסוף וגם בטאב למעלה, בלי עלות ובלי כסף אמיתי. */

const STAGES = [
  {
    id: 1, title: 'מיקום: לשחק אחרון זה כוח', minutes: 15,
    background: 'מי שפועל אחרון רואה מה כולם עשו ומחליט עם יותר מידע. אותה יד יכולה להיות קיפול בהתחלה והזדמנות על הכפתור.',
    segments: [
      { title: 'העיקרון', text: 'מיקום הוא יתרון של סדר פעולה: פועלים אחרונים, עם יותר מידע. מהכפתור פותחים יותר ידיים מאשר מהמיקום הראשון.' },
      { title: 'הטריק במצב', text: 'גניבת בליינדים היא העלאת בלוף מהכפתור: מסכנים מעט כדי שהבליינדים יקפלו ותזכה בקופה מיד.' },
      { title: 'טעות נפוצה', text: 'לפתוח אותן ידיים מכל מיקום. בהתחלה פועלים ראשונים ובלי מידע — שם מקפלים יותר.' }
    ],
    scenes: [
      { cards: '🂠 🂠', caption: 'כולם קיפלו. התור אצלך, על הכפתור.' },
      { cards: '7♣ 5♣', caption: 'יד בינונית, אבל נשארו רק שני בליינדים.' },
      { cards: 'BTN → 2.5', caption: 'העלאה קטנה יכולה לזכות בבליינדים מיד.' }
    ],
    scenario: {
      prompt: 'כולם קיפלו עד אליך על הכפתור. יש לך 7♣5♣, והבליינדים מקפלים הרבה. מה הפעולה הנכונה?',
      options: ['לקפל, כי היד חלשה מדי מכל מיקום', 'להעלות ל־2.5 ולנסות לזכות בקופה עכשיו', 'להעלות ל־10 בליינדים כדי להפחיד אותם'],
      correct: 1,
      explain: 'העלאה קטנה מסכנת מעט וזוכה מיד לעיתים קרובות. העלאה ענקית מסכנת הרבה לאותה קופה.'
    },
    quiz: [
      { q: 'למה מיקום מאוחר חזק?', options: ['כי מקבלים קלפים טובים יותר', 'כי רואים מה היריבים עשו לפני שמחליטים', 'כי מותר להמר פעמיים'], correct: 1, explain: 'היתרון הוא סדר פעולה ומידע.' },
      { q: 'מאיזה מיקום פותחים הכי הרבה ידיים?', options: ['מהמיקום הראשון', 'מהבליינד הקטן', 'מהכפתור'], correct: 2, explain: 'על הכפתור פועלים אחרונים אחרי הפלופ.' }
    ]
  },
  {
    id: 2, title: 'גודל הימור: שיד חלשה יותר תשלם לך', minutes: 15,
    background: 'עם יד חזקה רוצים שיד חלשה יותר תשווה ותשלם. הימור גדול מדי מבריח אותה; קטן מדי משאיר כסף מאחור.',
    segments: [
      { title: 'העיקרון', text: 'הימור ערך מזמין השוואה מידיים חלשות יותר. בוחרים גודל שהן מוכנות להשוות, לפי הקופה והערימות.' },
      { title: 'הטריק במצב', text: 'לוח יבש: הימור ערך קטן־בינוני מקבל יותר השוואות. לוח רטוב: מהמרים גדול יותר, שמשיכה תשווה ביוקר.' },
      { title: 'טעות נפוצה', text: 'להמר תמיד חצי קופה. הגודל הנכון תלוי בלוח, בקופה ובכמה נשאר מאחור.' }
    ],
    scenes: [
      { cards: 'A♠ K♦', caption: 'זוג אס על לוח יבש. ליריב כנראה זוג חלש יותר.' },
      { cards: 'A♣ 7♦ 2♠', caption: 'אין משיכות מסוכנות. רוצים שהזוג החלש ישווה.' },
      { cards: 'POT 100 → 35', caption: 'הימור קטן־בינוני מזמין השוואה מיד חלשה.' }
    ],
    scenario: {
      prompt: 'קופה 100. יש לך A♠K♦ על A♣7♦2♠. ליריב כנראה זוג חלש או אס עם קיקר נמוך. מה הפעולה הנכונה?',
      options: ['להמר 35 כדי לקבל השוואה מידיים חלשות יותר', 'להמר 200 כדי שכולם יקפלו', 'לעשות צ׳ק כדי לא להפחיד אף אחד'],
      correct: 0,
      explain: 'על לוח יבש, כשליש קופה מזמין השוואה מיד חלשה. הימור ענק מבריח אותה; צ׳ק מוותר על ערך.'
    },
    quiz: [
      { q: 'הימור ערך מכוון בעיקר ל…', options: ['ידיים חזקות מאיתנו', 'ידיים חלשות יותר שישוו', 'ידיים שכבר קיפלו'], correct: 1, explain: 'מרוויחים כשיד חלשה משווה.' },
      { q: 'על לוח עם משיכות רבות, בדרך כלל…', options: ['מהמרים גדול יותר כדי שהמשיכות ישוו במחיר גבוה', 'מהמרים הכי קטן שאפשר', 'תמיד עושים צ׳ק'], correct: 0, explain: 'משיכה צריכה להשוות ביוקר.' }
    ]
  },
  {
    id: 3, title: 'בלוף: רק כשהסיפור הגיוני', minutes: 15,
    background: 'בלוף טוב הוא סיפור עקבי שהיריב מאמין לו. אם הסיפור לא מתאים לרחובות הקודמים, ישוו לך.',
    segments: [
      { title: 'העיקרון', text: 'חצי־בלוף מרוויח מקיפול, ואם ישוו עדיין יש סיכוי להשתפר. בוחרים את הגודל הקטן שמפעיל לחץ אמיתי.' },
      { title: 'הטריק במצב', text: 'בלוף בריבר רק אם הסיפור עקבי מהרחובות הקודמים. בודקים קופה, ערימות וכמה קיפולים צריך.' },
      { title: 'טעות נפוצה', text: 'לבלף מול מי שלא מקפל, או מול כמה יריבים. מישהו כבר ישווה.' }
    ],
    scenes: [
      { cards: '8♠ 7♠', caption: 'אין לך יד מוכנה, אבל יש משיכת צבע ורצף.' },
      { cards: '9♠ 6♦ 2♣', caption: 'הימור יכול לזכות מיד. אם ישוו, אפשר להשתפר.' },
      { cards: 'SEMI-BLUFF', caption: 'חצי־בלוף: קיפול של היריב, או שיפור היד.' }
    ],
    scenario: {
      prompt: 'יש לך 8♠7♠ על 9♠6♦2♣. יריב אחד עשה צ׳ק אליך. מה הפעולה הנכונה?',
      options: ['לעשות צ׳ק ולחכות לקלף חינם', 'להמר: אפשר לזכות מיד, ויש משיכות חזקות אם ישוו', 'ללכת אול־אין תמיד, כי בלוף חייב להיות גדול'],
      correct: 1,
      explain: 'זה חצי־בלוף: מרוויח מקיפול, ואם ישוו יש סיכוי להשתפר. אול־אין מסכן הכול בלי צורך.'
    },
    quiz: [
      { q: 'מהו חצי־בלוף?', options: ['בלוף עם משיכה שיכולה להשתפר', 'בלוף בחצי מהקופה', 'הימור קטן מאוד'], correct: 0, explain: 'אם ישוו, עדיין יש סיכוי להשתפר ולנצח.' },
      { q: 'מול מי לא מבלפים?', options: ['מול שחקן שמקפל הרבה', 'מול שחקן שמשווה כמעט תמיד', 'מול יריב אחד עם יד מוגבלת'], correct: 1, explain: 'בלוף מרוויח רק מקיפול.' }
    ]
  },
  {
    id: 4, title: 'סיכויי קופה: מתי השוואה משתלמת', minutes: 15,
    background: 'השוואה זולה לקופה גדולה יכולה להשתלם גם בסיכוי נמוך. מחיר גבוה הופך אותה להפסד.',
    segments: [
      { title: 'העיקרון', text: 'מחיר ההשוואה חלקי הקופה אחרי ההשוואה. 20 לקופה של 100 דורש 20% סיכוי.' },
      { title: 'הטריק במצב', text: 'כל אאוט שווה כ־2% לרחוב אחד, כ־4% לשניים. משיכת צבע (9 אאוטים): כ־19% לקלף הבא.' },
      { title: 'טעות נפוצה', text: 'עלות שקועה: כסף שכבר שמת לא חוזר. מחליטים רק על המחיר הבא מול הסיכוי הבא.' }
    ],
    scenes: [
      { cards: 'K♥ Q♥', caption: 'ארבעה לבבות, חסר אחד לצבע. בקופה 80.' },
      { cards: '9 OUTS ≈ 19%', caption: '9 אאוטים: כ־19% לקלף הבא.' },
      { cards: 'CALL 20 / 100 = 20%', caption: 'המחיר דורש 20%. גבולי — תלוי בהמשך.' }
    ],
    scenario: {
      prompt: 'בקופה 80, להשוות 20. לך משיכת צבע עם 9 אאוטים. מה החשבון הנכון?',
      options: ['השוואה של 20 לקופה סופית 100 דורשת כ־20% סיכוי, והמשיכה נותנת כ־19% לקלף אחד, אז זה גבולי ותלוי בהמשך', 'תמיד משווים למשיכת צבע בכל מחיר', 'תמיד מקפלים משיכה, כי היא לא יד מוכנה'],
      correct: 0,
      explain: 'גבולי: 19% מול מחיר של 20%. אם תרוויח עוד כשתפגע, ההשוואה משתפרת.'
    },
    quiz: [
      { q: 'השוואה של 25 לקופה שתהיה 100 דורשת סיכוי של…', options: ['25%', '50%', '5%'], correct: 0, explain: '25 חלקי 100 הם 25 אחוז.' },
      { q: 'כמה אאוטים יש למשיכת צבע רגילה?', options: ['4', '9', '13'], correct: 1, explain: 'נשארו 9 קלפים מאותו סוג.' }
    ]
  },
  {
    id: 5, title: 'קריאת יריב: טווח, לא ניחוש', minutes: 15,
    background: 'לא מנחשים יד אחת. בונים טווח: כל הידיים שמתאימות לפעולות היריב, ומחליטים מולן.',
    segments: [
      { title: 'העיקרון', text: 'כל פעולה מצמצמת את הטווח. מי שעצר בטורן כנראה בלי היד החזקה ביותר — הטווח שלו מוגבל.' },
      { title: 'הטריק במצב', text: 'מול טווח מוגבל על לוח מפחיד, הימור יכול לקפל ידיים בינוניות רבות.' },
      { title: 'טעות נפוצה', text: 'להסתמך על סימן גוף אחד. דפוס חוזר שווה הרבה יותר.' }
    ],
    scenes: [
      { cards: 'RAISE → BET → CHECK', caption: 'היריב העלה, הימר, ואז עצר. מה הטווח שלו?' },
      { cards: 'RANGE', caption: 'לא מנחשים יד אחת — בונים טווח.' },
      { cards: 'CAPPED?', caption: 'אם היד החזקה הייתה ממשיכה להמר, הטווח מוגבל. אפשר ללחוץ.' }
    ],
    scenario: {
      prompt: 'יריב העלה, הימר בפלופ, ועשה צ׳ק בטורן על קלף מפחיד. אין לך יד מוכנה, אבל יש משיכה. מה הפעולה הנכונה?',
      options: ['הוא בטוח מחזיק את היד החזקה ביותר', 'הטווח שלו כנראה מוגבל, והימור יכול לקפל ידיים בינוניות רבות', 'אי אפשר לדעת כלום, אז תמיד מקפלים'],
      correct: 1,
      explain: 'הצ׳ק מצמצם את הטווח לטווח מוגבל. עם משיכה, הימור הוא חצי־בלוף שיקפל הרבה.'
    },
    quiz: [
      { q: 'מהו טווח של יריב?', options: ['הקלף המדויק שהוא מחזיק', 'כל הידיים שמתאימות לפעולות שלו', 'כמות הצ׳יפים שלו'], correct: 1, explain: 'מחליטים מול קבוצת ידיים, לא ניחוש.' },
      { q: 'מה אמין יותר מסימן גוף חד־פעמי?', options: ['דפוס שחוזר לאורך ידיים רבות', 'צבע החולצה', 'מהירות ההימור ביד אחת'], correct: 0, explain: 'דפוס חוזר הוא מידע. אירוע אחד הוא רעש.' }
    ]
  },
  {
    id: 6, title: 'משמעת: הטריק ששומר על הכסף', minutes: 15,
    background: 'אחרי הפסד כואב רוצים להחזיר מיד — וזה מוחק רווחים. קובעים גבולות לפני שמתחילים.',
    segments: [
      { title: 'העיקרון', text: 'תקציב בידור קבוע, גבול הפסד וגבול זמן. הגעת לאחד מהם? עוצרים.' },
      { title: 'הטריק במצב', text: 'סימני טילט: הימורים גדולים מהרגיל ורדיפה אחרי הפסד. מזהים שניים? קמים להפסקה.' },
      { title: 'טעות נפוצה', text: 'לעלות רמה כדי להחזיר הפסד. זה מגדיל את ההפסד כשהשיקול הכי חלש.' }
    ],
    scenes: [
      { cards: 'STOP LOSS', caption: 'לפני המשחק קבעת גבול הפסד וזמן.' },
      { cards: 'TILT?', caption: 'הפסדת ומתחשק להמר גדול מיד? סימן אזהרה.' },
      { cards: 'BREAK', caption: 'קמים להפסקה. חוזרים רק בראש שקט.' }
    ],
    scenario: {
      prompt: 'הגעת לגבול ההפסד ומתחשק להמשיך כדי להחזיר. מה הפעולה הנכונה?',
      options: ['לעלות רמה כדי להחזיר מהר', 'לעצור להיום, כי הגבול נקבע בדיוק לרגע הזה', 'להמשיך רק יד אחת אחרונה'],
      correct: 1,
      explain: 'הגבול נקבע בראש שקט בדיוק לרגע הזה. עוצרים.'
    },
    quiz: [
      { q: 'מתי קובעים גבול הפסד?', options: ['אחרי ההפסד הראשון', 'לפני שמתחילים לשחק', 'רק כשמרוויחים'], correct: 1, explain: 'לפני שמתחילים, בראש שקט.' },
      { q: 'מהו סימן לטילט?', options: ['רדיפה אחרי הפסדים בהימורים גדולים מהרגיל', 'קיפול יד חלשה', 'הפסקת מים'], correct: 0, explain: 'רדיפה היא הסימן הקלאסי לאובדן משמעת.' }
    ]
  }
];

const GLOSSARY = [
  ['כפתור (Button)', 'מקום הדילר. מדבר אחרון אחרי הפלופ.'],
  ['בליינדים', 'הימורי חובה שמתחילים כל יד.'],
  ['טווח (Range)', 'כל הידיים שהיריב יכול להחזיק לפי מה שעשה.'],
  ['הימור ערך', 'הימור עם יד טובה, כדי שיד חלשה יותר תשווה.'],
  ['חצי־בלוף', 'הימור עם משיכה: מרוויח מקיפול וגם משיפור היד.'],
  ['אאוטים', 'קלפים שנשארו בחפיסה ומשפרים את היד שלך.'],
  ['סיכויי קופה', 'היחס בין מחיר ההשוואה לגודל הקופה אחרי ההשוואה.'],
  ['לוח יבש / רטוב', 'יבש: מעט משיכות. רטוב: משיכות רבות.'],
  ['טווח מוגבל (Capped)', 'טווח שכמעט לא מכיל את הידיים החזקות ביותר.'],
  ['טילט', 'מצב רגשי אחרי הפסד שגורם להחלטות גרועות ורדיפה.'],
  ['גניבת בליינדים', 'העלאת בלוף ממיקום מאוחר כדי לזכות בבליינדים.'],
  ['קיקר', 'הקלף הנוסף לזוג. מכריע בין זוגות שווים.']
];

const CHECKLIST = [
  'קבעתי תקציב בידור שאני יכול להפסיד.',
  'קבעתי גבול הפסד וגבול זמן לפני היד הראשונה.',
  'אני משחק ברמה שמתאימה לתקציב.',
  'אני יודע את המיקום והטווח שלי ממנו.',
  'לפני כל פעולה: מה יש ליריב, כמה זה עולה, מה המטרה, מה הלאה.',
  'לפני בלוף: הסיפור עקבי? מה הגודל הקטן שיקפל?',
  'אני מזהה סימני טילט ומוכן לקום להפסקה.',
  'בלי רמאות: לא סימון קלפים ולא שיתוף מידע.'
];

const SUMMARY_PRINCIPLES = [
  'מיקום: לפעול אחרון זה יתרון. גניבת בליינדים היא העלאת בלוף.',
  'ערך: הימור שמזמין השוואה מיד חלשה. לוח יבש — קטן־בינוני.',
  'בלוף: רק עם סיפור עקבי. חצי־בלוף מרוויח מקיפול ומשיפור.',
  'מחיר: משווים סיכוי למחיר. כסף שכבר שמת הוא עלות שקועה.',
  'טווח: מחליטים מול קבוצת ידיים. טווח מוגבל אפשר ללחוץ.',
  'משמעת: גבולות לפני המשחק. בטילט קמים להפסקה.'
];

const FINAL_QUIZ = STAGES.flatMap((s) => s.quiz.map((q) => ({ ...q, stage: s.id })));

const KEY = 'poker-tricks-demo-v1';
let state = load();
let view = 'table'; /* מתחילים ישר במשחק; הלימוד נשאר בטאב נפרד */
let currentStage = 1;
let sceneIndex = 0;
let sceneTimer = null;

function emptyState() { return { done: {}, checks: {}, final: null }; }
function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (!raw || typeof raw !== 'object') return emptyState();
    return {
      done: raw.done && typeof raw.done === 'object' ? raw.done : {},
      checks: raw.checks && typeof raw.checks === 'object' ? raw.checks : {},
      final: Number.isFinite(raw.final) ? raw.final : null
    };
  } catch { return emptyState(); }
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* אחסון חסום: ממשיכים בלי שמירה */ } }
function clearProgress() {
  state = emptyState();
  try { localStorage.removeItem(KEY); } catch { /* אין מה למחוק */ }
  render();
  announce('ההתקדמות השמורה במכשיר נמחקה.');
}
function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function announce(msg) { document.getElementById('live').textContent = msg; }

/* קריינות לכל מקטע: קול הדפדפן בעברית, חינם ובלי מפתחות.
   זו לא קריינות AI מוקלטת; הקול משתנה ממכשיר למכשיר (מתועד כחסר ב־README). */
function narrate(text) {
  if (!('speechSynthesis' in window)) { announce('הדפדפן לא תומך בקריינות'); return; }
  speechSynthesis.cancel();
  if (window.PokerSounds) window.PokerSounds.setNarrationActive(true);
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'he-IL'; u.rate = 0.95;
  const voice = speechSynthesis.getVoices().find((v) => v.lang && v.lang.startsWith('he'));
  if (voice) u.voice = voice;
  const done = () => { if (window.PokerSounds) window.PokerSounds.setNarrationActive(false); };
  u.onend = done;
  u.onerror = done;
  speechSynthesis.speak(u);
}
function narrateBtn(text, label) {
  return `<button type="button" class="narrate" data-narrate="${esc(text)}">🔊 קריינות: ${esc(label)}</button>`;
}

/* ---------- שולחן תרגול: חלוקה, פלופ/טרן/ריבר והמלצה בכל שלב ---------- */
const SUITS = ['♠', '♥', '♦', '♣'];
const STREET_NAMES = ['לפני הפלופ', 'פלופ', 'טרן', 'ריבר'];
const BOARD_COUNTS = [0, 3, 4, 5];
const POSITION_LABELS = {
  early: 'מיקום מוקדם', middle: 'מיקום אמצעי', cutoff: 'קאטאוף',
  button: 'כפתור', smallBlind: 'בליינד קטן', bigBlind: 'בליינד גדול'
};
let tableSettings = { position: 'button', opponents: 2, pot: 6, bet: 2, showAdvice: false };
let adviceDrawerOpen = false;
let table = null;
/* פאנל העלאה: נפתח רק אחרי לחיצה על כפתור ההעלאה/הימור,
   והסכום שבו הוא סכום־יעד (להעלות ל־X), לא תוספת. null = סגור. */
let raisePicker = null;
/* פאנל אישור השוואה: לחיצה על "השוואה" לא משווה מיד. נפתח פאנל
   על השולחן עם המלצת חבובה לאותו מצב, מחיר לפי קופה וערימות,
   ורק "אשר השוואה" מבצע בדיוק את הסכום שעל הכפתור. null = סגור. */
let callPicker = null;
/* טיימר יד הבאה (יחיד): אחרי קיפול או סוף יד סופרים 3-2-1 ועוברים.
   השהיה עוצרת, צפייה ידנית מבטלת ליד הזו עד הצגת הקלפים. */
let nextHandCountdown = null; // {key,left,paused,timer}
let nextHandSuppressedHand = null;
function cancelNextHandCountdown() {
  if (nextHandCountdown && nextHandCountdown.timer) clearInterval(nextHandCountdown.timer);
  nextHandCountdown = null;
}
function nextHandCountdownKey() {
  if (!table || !tableSession) return null;
  return [tableSession.handNumber, table.folded ? 'fold' : '', table.showdown ? 'showdown' : '',
    table.endedByFold ? 'ended' : '', table.street].join('|');
}
function scheduleNextHandCountdown() {
  if (view !== 'table' || !table || !tableSession) { cancelNextHandCountdown(); return; }
  const over = table.folded || table.showdown || table.endedByFold;
  if (!over) { cancelNextHandCountdown(); return; }
  if (table.folded && !table.showdown && !table.endedByFold &&
      nextHandSuppressedHand === tableSession.handNumber) { cancelNextHandCountdown(); return; }
  const key = nextHandCountdownKey();
  if (nextHandCountdown && nextHandCountdown.key === key) return;
  cancelNextHandCountdown();
  const countdown = { key, left: 3, paused: false, timer: null };
  nextHandCountdown = countdown;
  countdown.timer = setInterval(() => {
    if (nextHandCountdown !== countdown || countdown.paused) return;
    countdown.left -= 1;
    const el = document.querySelector('[data-next-hand-count]');
    if (el) el.textContent = String(Math.max(0, countdown.left));
    if (countdown.left <= 0) {
      cancelNextHandCountdown();
      dealTableHand();
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, 1000);
}
function nextHandCountdownHtml(spectating) {
  if (!nextHandCountdown) return '';
  return `<div class="next-hand-countdown" role="status" aria-live="polite">
    <strong>יד הבאה בעוד <span data-next-hand-count>${nextHandCountdown.left}</span></strong>
    <button type="button" data-next-hand-now>יד הבאה עכשיו</button>
    <button type="button" data-next-hand-pause aria-pressed="${nextHandCountdown.paused}">${nextHandCountdown.paused ? 'המשך ספירה' : 'השהיה'}</button>
    ${spectating ? '<button type="button" data-next-hand-watch>לצפות עד הסוף</button>' : ''}
  </div>`;
}
/* משחק רציף: אתה יושב תמיד באותו כיסא, אבל כפתור הדילר עובר כיסא אחד
   בכל יד חדשה, ולכן הפוזיציה שלך משתנה מיד ליד כמו במשחק אמיתי.
   הצ׳יפים והבליינדים ממשיכים מיד ליד עד שמאפסים את המשחק. */
const SMALL_BLIND = 2;
const BIG_BLIND = 4;
const STARTING_STACK = 200;
/* מצבי משחק משתנים: בכל יד נשלף מצב אחר מחפיסת מצבים מעורבבת,
   בלי חזרה עד שכל המצבים עברו. כך יש גם ידיים שאף אחד לא מעלה בהן,
   גם שולחן שמקפל הרבה, גם תחנת השוואות שלא מבלפים מולה וגם שולחן תוקפני.
   בכל מצב היריבים הם אלופים בסגנון אחר: הם מחליטים לפי הקלפים שלהם,
   המיקום, הלוח, הקופה והערימות — ולא רואים את קלפי הלומד. */
const TABLE_SCENARIOS = [
  {
    id: 'no-raise-passive', label: 'אף אחד לא העלה · שולחן פסיבי',
    detail: 'אלופים זהירים: בעיקר משווים ועושים צ׳ק, ומהמרים כשיש ערך, משיכה או בלוף עם סיפור.',
    preflop: 'limp',
    foldEquity: 0.55, bluffFriendly: true
  },
  {
    id: 'folded-to-hero', label: 'כולם קיפלו עד אליך · בליינדים אלופים',
    detail: 'אף אחד לא העלה לפניך. הבליינדים מגנים לפי יד, מיקום ומחיר — לא מקפלים אוטומטית.',
    preflop: 'folded',
    foldEquity: 0.58, bluffFriendly: true
  },
  {
    id: 'limped-calling-station', label: 'אף אחד לא העלה · תחנת השוואות',
    detail: 'אלופים שמשווים רחב מדי בכוונה לתרגול: משווים הרבה, אבל לא משווים בכל מחיר עם כלום. בלוף כאן יקר.',
    preflop: 'limp',
    foldEquity: 0.24, bluffFriendly: false
  },
  {
    id: 'capped-weak', label: 'טווח מוגבל · יריבים חלשים אחרי צ׳ק',
    detail: 'אין העלאה חזקה לפניך; הטווח מוגבל, אבל האלופים עדיין מגנים עם זוג ומשיכה במחיר נכון.',
    preflop: 'limp',
    foldEquity: 0.56, bluffFriendly: true
  },
  {
    id: 'aggressive', label: 'שולחן תוקפני · מעלים ומהמרים',
    detail: 'אלופים תוקפנים ומאוזנים: פותחים רחב ממיקום, מהמרים ערך וחצי־בלוף, וגם מבלפים עם חוסמים.',
    preflop: 'raise',
    foldEquity: 0.38, bluffFriendly: false
  },
  {
    id: 'strong-range', label: 'טווח חזק · הימורים גדולים',
    detail: 'אלוף עם טווח חזק ומקוטב: הימורים גדולים הם בעיקר ערך, עם מעט בלופים נבחרים.',
    preflop: 'raise',
    foldEquity: 0.3, bluffFriendly: false
  }
];
let tableSession = null;
function shuffledScenarioDeck(excludeId = '') {
  const deck = shuffled(TABLE_SCENARIOS.map((scenario) => scenario.id));
  if (excludeId && deck[0] === excludeId && deck.length > 1) [deck[0], deck[1]] = [deck[1], deck[0]];
  return deck;
}
function newTableSession() {
  return {
    handNumber: 0,
    dealerSeat: 0,
    heroStack: STARTING_STACK,
    opponentStacks: Array.from({ length: 5 }, () => STARTING_STACK),
    completedHands: 0,
    sequence: [],
    scenarioDeck: shuffledScenarioDeck(),
    lastScenarioId: ''
  };
}
function drawTableScenario() {
  if (!tableSession.scenarioDeck.length) {
    tableSession.scenarioDeck = shuffledScenarioDeck(tableSession.lastScenarioId);
  }
  const id = tableSession.scenarioDeck.shift();
  tableSession.lastScenarioId = id;
  return TABLE_SCENARIOS.find((scenario) => scenario.id === id) || TABLE_SCENARIOS[0];
}
function playerCount() { return tableSettings.opponents + 1; }
function seatName(seat) { return seat === 0 ? 'אתה' : `אלוף ${seat}`; }
function positionForSeat(seat, dealerSeat = tableSession.dealerSeat, players = playerCount()) {
  const offset = (seat - dealerSeat + players) % players;
  if (players === 2) return offset === 0 ? 'button' : 'bigBlind';
  if (offset === 0) return 'button';
  if (offset === 1) return 'smallBlind';
  if (offset === 2) return 'bigBlind';
  if (players === 4) return 'cutoff';
  if (players === 5) return offset === 3 ? 'early' : 'cutoff';
  return offset === 3 ? 'early' : offset === 4 ? 'middle' : 'cutoff';
}
function seatBadges(seat) {
  const badges = [];
  if (seat === tableSession.dealerSeat) badges.push('D דילר');
  const pos = positionForSeat(seat);
  if (playerCount() === 2 && pos === 'button') badges.push('בליינד קטן');
  else if (pos === 'smallBlind') badges.push('בליינד קטן');
  else if (pos === 'bigBlind') badges.push('בליינד גדול');
  return badges;
}
/* ערימה גלויה בכל כיסא: שבב צהוב עם המילה "ערימה" והסכום, לא מספר
   קטן בלי תווית שיכול להיחתך. מופיע תמיד — גם בקיפול, גם באול־אין
   (ערימה 0 באדום), גם בהצגת קלפים — כדי להשוות ערימות במבט אחד
   לפני כל פעולה. תגי דילר/בליינד אחרי השבב ויכולים לרדת שורה. */
function seatStackHtml(seat) {
  const stack = stackForSeat(seat);
  return `<span class="seat-stack${stack === 0 ? ' seat-stack-empty' : ''}" aria-label="ערימת ${seatName(seat)}: ${stack} צ׳יפים">ערימה <b>${stack}</b></span>`;
}
/* תווית פעולה לכל שחקן: הפעולה האחרונה של כל כיסא ברחוב הנוכחי
   (בליינד, קיפול, צ׳ק, השוואה/הימור/העלאה עם סכום, אול־אין, או
   טרם פעל/תורך), כדי שרואים במבט אחד מה כל אחד עשה בלי להשוות יומן. */
function setSeatAction(seat, kind, label) {
  if (!table) return;
  if (!table.seatActions) table.seatActions = {};
  table.seatActions[seat] = { kind, label, street: table.street };
}
function seatActionFor(seat) {
  const saved = table && table.seatActions && table.seatActions[seat];
  if (saved && saved.label) return saved;
  if (seat === 0) return table && table.folded
    ? { kind: 'fold', label: 'קיפול' } : { kind: 'turn', label: 'תורך' };
  return table && activeOpponentSeats().includes(seat)
    ? { kind: 'waiting', label: 'טרם פעל' } : { kind: 'fold', label: 'קיפול' };
}
let lastSoundSnapshot = null;
function tableSoundSnapshot() {
  if (!table || !tableSession) return null;
  const over = table.showdown || table.endedByFold;
  const winners = table.endedByFold ? [0]
    : table.showdown ? showdownResult().winners : [];
  const heroShare = (table.settlementShares || []).find((share) => share.seat === 0);
  return {
    handId: tableSession.handNumber,
    phase: over ? 'hand_over' : 'playing',
    boardCount: visibleBoard().length,
    turnSeat: !over && !table.folded ? 0 : null,
    mySeat: 0,
    winners,
    winAmount: winners.includes(0) ? (heroShare ? heroShare.amount : tableSettings.pot) : 0,
    actors: Object.fromEntries(Object.keys(table.seatActions || {}).map((seat) => [seat, Number(seat) === 0 ? 'me' : 'bot'])),
    actions: JSON.parse(JSON.stringify(table.seatActions || {}))
  };
}
function playTableSounds() {
  const next = view === 'table' ? tableSoundSnapshot() : null;
  if (next && window.PokerSounds) window.PokerSounds.playTransition(lastSoundSnapshot, next);
  lastSoundSnapshot = next;
}
function seatActionHtml(seat) {
  const action = seatActionFor(seat);
  return `<span class="seat-action action-${esc(action.kind)}" title="הפעולה האחרונה של ${esc(seatName(seat))}: ${esc(action.label)}">${esc(action.label)}</span>`;
}
function stackForSeat(seat) { return seat === 0 ? tableSession.heroStack : tableSession.opponentStacks[seat - 1]; }
function addToStack(seat, amount) {
  if (seat === 0) tableSession.heroStack += amount;
  else tableSession.opponentStacks[seat - 1] += amount;
  /* החזר עודף באמצע יד מקטין את מה שהשחקן שם בקופה; חלוקת קופה
     בסוף היד לא נספרת כהחזר. */
  if (table && table.contributions && !table.settling && amount > 0) {
    table.contributions[seat] = Math.max(0, (table.contributions[seat] || 0) - amount);
  }
}
function takeFromStack(seat, amount) {
  const paid = Math.max(0, Math.min(amount, stackForSeat(seat)));
  if (seat === 0) tableSession.heroStack -= paid;
  else tableSession.opponentStacks[seat - 1] -= paid;
  if (table && table.contributions && paid > 0) {
    table.contributions[seat] = (table.contributions[seat] || 0) + paid;
  }
  return paid;
}
function nextHeroPosition() {
  const players = playerCount();
  return positionForSeat(0, (tableSession.dealerSeat + 1) % players, players);
}
function settleCurrentHand(reason = 'showdown') {
  if (!table || table.settled) return;
  const players = playerCount();
  let winners;
  let resultText;
  if (reason === 'abandoned') {
    /* יד שהופסקה באמצע לא מחלקת קופה לאף אחד: כל אחד מקבל בחזרה
       בדיוק את מה ששם בקופה ביד הזו, והיומן אומר את זה במפורש. */
    const refunds = Object.entries(table.contributions || {})
      .map(([seat, amount]) => ({ seat: Number(seat), amount }))
      .filter((item) => item.amount > 0)
      .sort((a, b) => a.seat - b.seat);
    const refunded = refunds.reduce((sum, item) => sum + item.amount, 0);
    if (refunded < tableSettings.pot && refunds.length) {
      /* שארית לא מתועדת (לא אמורה לקרות) חוזרת למי ששם הכי הרבה,
         כדי שלא ייעלמו צ׳יפים. */
      refunds[0].amount += tableSettings.pot - refunded;
    }
    table.settling = true;
    table.settlementShares = refunds.map(({ seat, amount }) => {
      addToStack(seat, amount);
      return { seat, amount };
    });
    table.settled = true;
    const refundText = table.settlementShares
      .map(({ seat, amount }) => `${seatName(seat)} קיבל בחזרה ${amount}`).join(' · ');
    table.settlementText = `היד הופסקה לפני הסוף; הקופה לא חולקה. ${refundText}.`;
    tableSession.completedHands += 1;
    tableSession.sequence.unshift({
      handNumber: tableSession.handNumber,
      dealerSeat: tableSession.dealerSeat,
      heroPosition: tableSettings.position,
      scenario: table.scenario ? table.scenario.label : '',
      result: table.settlementText
    });
    tableSession.sequence = tableSession.sequence.slice(0, 8);
    return;
  } else if (reason === 'opponentsFolded') {
    winners = [0];
    resultText = table.foldWinText || 'כולם קיפלו; זכית בקופה בלי הצגת קלפים';
  } else {
    const scores = [bestHand([...table.hero, ...table.board]),
      ...table.opponents.slice(0, tableSettings.opponents).map((hand) => bestHand([...hand, ...table.board]))];
    /* רק יריבים שעדיין פעילים ביד יכולים לזכות; מי שקיפל לפני הפלופ
       לא חוזר בהצגת הקלפים עם היד החזקה ביותר. */
    const eligible = [...(table.folded ? [] : [0]), ...activeOpponentSeats()];
    const best = eligible.reduce((a, b) => compareScores(scores[b], scores[a]) > 0 ? b : a, eligible[0]);
    winners = eligible.filter((i) => compareScores(scores[i], scores[best]) === 0);
    resultText = winners.includes(0)
      ? (winners.length > 1 ? 'חלוקת קופה בהצגת הקלפים' : 'זכית בקופה בהצגת הקלפים')
      : `${winners.map(seatName).join(' ו')} ${winners.length > 1 ? 'חלקו' : 'זכה'} בקופה`;
  }
  const share = Math.floor(tableSettings.pot / winners.length);
  let remainder = tableSettings.pot - share * winners.length;
  /* חלוקה מדויקת וגלויה: כל זוכה והסכום שקיבל. צ׳יפ עודף בקופה
     אי־זוגית הולך לזוכה הראשון משמאל לדילר (סדר הפעולה), לא
     אוטומטית ללומד. הסכומים מסתכמים בדיוק לקופה. */
  const oddChipOrder = [...winners].sort((a, b) =>
    ((a - tableSession.dealerSeat - 1 + players) % players) -
    ((b - tableSession.dealerSeat - 1 + players) % players));
  const oddChipSeats = new Set(oddChipOrder.slice(0, remainder));
  table.settling = true;
  table.settlementShares = winners.map((seat) => {
    const amount = share + (oddChipSeats.has(seat) ? 1 : 0);
    addToStack(seat, amount);
    return { seat, amount };
  });
  table.settled = true;
  const distribution = table.settlementShares
    .map(({ seat, amount }) => `${seatName(seat)} ${amount}`)
    .join(' · ');
  table.settlementText = winners.length > 1
    ? `${resultText}: קופה ${tableSettings.pot} צ׳יפים, חולקה — ${distribution}.`
    : `${resultText}: קופה ${tableSettings.pot} צ׳יפים — ${distribution}.`;
  tableSession.completedHands += 1;
  tableSession.sequence.unshift({
    handNumber: tableSession.handNumber,
    dealerSeat: tableSession.dealerSeat,
    heroPosition: tableSettings.position,
    scenario: table.scenario ? table.scenario.label : '',
    result: table.settlementText
  });
  tableSession.sequence = tableSession.sequence.slice(0, 8);
}
function postBlindsAndSetDecision() {
  const players = playerCount();
  const smallBlindSeat = players === 2 ? tableSession.dealerSeat : (tableSession.dealerSeat + 1) % players;
  const bigBlindSeat = players === 2 ? (tableSession.dealerSeat + 1) % players : (tableSession.dealerSeat + 2) % players;
  const sbPaid = takeFromStack(smallBlindSeat, SMALL_BLIND);
  const bbPaid = takeFromStack(bigBlindSeat, BIG_BLIND);
  tableSettings.pot = sbPaid + bbPaid;
  tableSettings.position = positionForSeat(0);
  table.smallBlindSeat = smallBlindSeat;
  table.bigBlindSeat = bigBlindSeat;
  table.blindPaid = { [smallBlindSeat]: sbPaid, [bigBlindSeat]: bbPaid };
  table.committedBySeat = { ...table.blindPaid };
  table.activeSeats = opponentSeats();
  table.heroCommitted = table.blindPaid[0] || 0;
  table.currentBet = BIG_BLIND;
  tableSettings.bet = Math.max(0, table.currentBet - table.heroCommitted);
  table.seatActions = {};
  for (let seat = 0; seat < players; seat += 1) setSeatAction(seat, 'waiting', 'טרם פעל');
  setSeatAction(smallBlindSeat, 'blind', `בליינד קטן ${sbPaid}${stackForSeat(smallBlindSeat) === 0 && sbPaid > 0 ? ' · אול־אין' : ''}`);
  setSeatAction(bigBlindSeat, 'blind', `בליינד גדול ${bbPaid}${stackForSeat(bigBlindSeat) === 0 && bbPaid > 0 ? ' · אול־אין' : ''}`);
}
function opponentSeats() {
  return Array.from({ length: tableSettings.opponents }, (_, i) => i + 1);
}
function executeChampionPreflopRaise(candidate, scenario) {
  const raiserSeat = candidate.seat;
  const profile = candidate.profile;
  /* גודל פתיחה עקבי לפי מיקום וסגנון, לא לפי חוזק מדויק של היד,
     כדי לא לדלוף אם זו יד פרימיום או גניבה. בערימה קצרה יד חזקה
     יכולה לדחוף אול־אין במקום להשאיר מאחור סכום חסר משמעות. */
  const effectiveStack = Math.min(tableSession.heroStack, stackForSeat(raiserSeat));
  let baseRaise = ['cutoff', 'button'].includes(profile.position) ? BIG_BLIND * 2.5 : BIG_BLIND * 3;
  if (scenario.id === 'strong-range') baseRaise += BIG_BLIND * 0.5;
  if (scenario.id === 'aggressive') baseRaise += BIG_BLIND * 0.25;
  if (effectiveStack < BIG_BLIND * 18 && profile.preflopScore >= 78) baseRaise = effectiveStack + (table.blindPaid[raiserSeat] || 0);
  const raiseTo = Math.min(
    (table.blindPaid[raiserSeat] || 0) + stackForSeat(raiserSeat),
    table.heroCommitted + tableSession.heroStack,
    Math.round(baseRaise));
  const alreadyPaid = table.blindPaid[raiserSeat] || 0;
  const paid = takeFromStack(raiserSeat, Math.max(0, raiseTo - alreadyPaid));
  tableSettings.pot += paid;
  table.committedBySeat[raiserSeat] = alreadyPaid + paid;
  /* מול העלאה ההחלטה היא בעיקר מול המעלה; שאר השולחן לא נספר
     כיריבים אקראיים בסיכוי ובבלוף. */
  table.activeSeats = [raiserSeat];
  table.currentBet = alreadyPaid + paid;
  tableSettings.bet = Math.max(0, table.currentBet - table.heroCommitted);
  table.bettorSeat = raiserSeat;
  table.opponentLastPurpose = candidate.bluffOpen ? 'bluff' : 'value';
  opponentSeats().forEach((seat) => {
    if (seat !== raiserSeat) setSeatAction(seat, 'fold', 'קיפול');
  });
  setSeatAction(raiserSeat, 'raise', `העלאה ל־${table.currentBet}${stackForSeat(raiserSeat) === 0 ? ' · אול־אין' : ''}`);
  setSeatAction(0, 'turn', 'תורך');
  table.actionContext = {
    kind: 'raised', noRaise: false,
    label: `${seatName(raiserSeat)} העלה ל־${table.currentBet}`,
    detail: scenario.detail
  };
}
function setupPreflopAction() {
  let scenario = table.scenario;
  const position = tableSettings.position;
  const nonBigBlindOpponents = opponentSeats().filter((seat) => seat !== table.bigBlindSeat);

  /* אלוף לא מקפל ולא משלים עם יד פרימיום רק כי התסריט אמר "אין
     העלאה": אם מישהו התעורר עם יד חזקה, הוא מעלה. זה נדיר, ולכן
     עדיין נשארות הרבה ידיים בלי העלאה לתרגול. */
  if (scenario.preflop !== 'raise') {
    const premium = championPreflopCandidate(nonBigBlindOpponents, 'premium');
    if (premium && Math.random() < 0.88) {
      table.scenario = { ...TABLE_SCENARIOS.find((item) => item.id === 'aggressive') };
      executeChampionPreflopRaise(premium, table.scenario);
      return;
    }
  }

  if (scenario.preflop === 'raise') {
    /* מי מעלה נקבע לפי היד והמיקום שלו. אם לאף אלוף אין יד שמצדיקה
       פתיחה, לא ממציאים העלאה עם זבל: היד הופכת ליד בלי העלאה. */
    const candidate = championPreflopCandidate(
      nonBigBlindOpponents, scenario.id === 'strong-range' ? 'strong' : 'raise');
    if (candidate) {
      executeChampionPreflopRaise(candidate, scenario);
      return;
    }
    table.scenario = { ...TABLE_SCENARIOS.find((item) =>
      item.id === (scenario.id === 'strong-range' ? 'capped-weak' : 'no-raise-passive')) };
    scenario = table.scenario;
  }

  if (scenario.preflop === 'folded' && position !== 'bigBlind') {
    /* כולם קיפלו: נשארו רק הבליינדים שמאחוריך (מהבליינד הקטן רק הגדול),
       גם בשולחן של שישה. הם יגנו לפי היד והמחיר כשתפתח. */
    table.activeSeats = [table.smallBlindSeat, table.bigBlindSeat].filter((seat) => seat !== 0);
    table.currentBet = BIG_BLIND;
    tableSettings.bet = Math.max(0, BIG_BLIND - table.heroCommitted);
    table.bettorSeat = null;
    opponentSeats().forEach((seat) => {
      if (!table.activeSeats.includes(seat)) setSeatAction(seat, 'fold', 'קיפול');
    });
    setSeatAction(0, 'turn', 'תורך');
    table.actionContext = {
      kind: 'foldedToHero', noRaise: true,
      label: 'כולם קיפלו עד אליך · אף אחד לא העלה',
      detail: 'נשארו הבליינדים האלופים. פתיחה יכולה לזכות בקופה, אבל הם מגנים עם יד ומחיר נכונים.'
    };
    return;
  }

  if (scenario.preflop === 'folded' && position === 'bigBlind') {
    /* מהבליינד הגדול היד ממשיכה ללימפ: התווית לא יכולה לומר
       "כולם קיפלו" כשאלוף עומד להשוות את הבליינד. */
    table.scenario = { ...TABLE_SCENARIOS.find((item) => item.id === 'no-raise-passive') };
    scenario = table.scenario;
  }

  /* יד בלי העלאה: רק אלוף עם יד שמשחקת משלים את הבליינד. תחנת
     השוואות משלימה רחב, אלוף זהיר צר יותר, ויד זבל מקפלת. */
  const nonBlindOpponents = opponentSeats().filter((seat) => !(seat in table.blindPaid));
  const limperSeats = new Set();
  const involvedSeats = new Set([table.smallBlindSeat, table.bigBlindSeat].filter((seat) => seat !== 0));
  const wanted = scenario.id === 'limped-calling-station' ? 3 : scenario.id === 'capped-weak' ? 2 : 1;
  const limperCandidates = nonBlindOpponents
    .map((seat) => ({ seat, profile: opponentHandProfile(seat) }))
    .filter(({ seat }) => {
      const candidate = championPreflopCandidate([seat], 'limp');
      return Boolean(candidate);
    })
    .sort((a, b) => b.profile.preflopScore - a.profile.preflopScore)
    .slice(0, wanted);
  limperCandidates.forEach(({ seat }) => {
    const alreadyPaid = table.blindPaid[seat] || 0;
    const paid = takeFromStack(seat, Math.max(0, BIG_BLIND - alreadyPaid));
    tableSettings.pot += paid;
    table.committedBySeat[seat] = alreadyPaid + paid;
    limperSeats.add(seat);
    involvedSeats.add(seat);
  });

  /* כשהלומד בבליינד הגדול, הבליינד הקטן פועל לפניו: משלים עם יד
     שמשחקת, מקפל זבל, ואם כולם קיפלו הלומד זוכה בבליינדים. */
  if (position === 'bigBlind' && table.smallBlindSeat !== 0) {
    const sbSeat = table.smallBlindSeat;
    const sbProfile = opponentHandProfile(sbSeat);
    const completeThreshold = 34 - championStyle().looseness * 0.5;
    if (sbProfile.preflopScore >= completeThreshold) {
      const alreadyPaid = table.blindPaid[sbSeat] || 0;
      const paid = takeFromStack(sbSeat, Math.max(0, BIG_BLIND - alreadyPaid));
      tableSettings.pot += paid;
      table.committedBySeat[sbSeat] = alreadyPaid + paid;
      limperSeats.add(sbSeat);
      involvedSeats.add(sbSeat);
    } else {
      involvedSeats.delete(sbSeat);
      setSeatAction(sbSeat, 'fold', 'קיפול');
      if (!limperSeats.size) {
        table.activeSeats = [];
        table.currentBet = BIG_BLIND;
        tableSettings.bet = 0;
        table.bettorSeat = null;
        table.endedByFold = true;
        tableSettings.showAdvice = false;
      tableSettings.showAdvice = false;
        table.foldWinText = 'כולם קיפלו עד הבליינד הגדול שלך; זכית בבליינדים בלי לראות פלופ';
        opponentSeats().forEach((seat) => setSeatAction(seat, 'fold', 'קיפול'));
        setSeatAction(0, 'waiting', 'זכית בבליינדים');
        table.actionContext = {
          kind: 'foldedToHero', noRaise: true,
          label: 'כולם קיפלו עד אליך בבליינד הגדול',
          detail: 'גם אלופים מקפלים יד שלא שווה השלמה. ליד הבאה.'
        };
        settleCurrentHand('opponentsFolded');
        return;
      }
    }
  }

  const limpers = limperSeats.size;
  if (!limpers && position !== 'bigBlind') {
    /* אף אלוף לא השלים: זו בפועל גניבת בליינדים, לא יד לימפ. */
    table.scenario = { ...TABLE_SCENARIOS.find((item) => item.id === 'folded-to-hero') };
    scenario = table.scenario;
    table.activeSeats = [table.smallBlindSeat, table.bigBlindSeat].filter((seat) => seat !== 0);
    table.currentBet = BIG_BLIND;
    tableSettings.bet = Math.max(0, BIG_BLIND - table.heroCommitted);
    table.bettorSeat = null;
    opponentSeats().forEach((seat) => {
      if (!table.activeSeats.includes(seat)) setSeatAction(seat, 'fold', 'קיפול');
    });
    setSeatAction(0, 'turn', 'תורך');
    table.actionContext = {
      kind: 'foldedToHero', noRaise: true,
      label: 'כולם קיפלו עד אליך · אף אחד לא העלה',
      detail: scenario.detail
    };
    return;
  }

  /* פעילים ביד: הלימפרים והבליינדים, לא כל מי שיושב בשולחן. */
  table.activeSeats = [...involvedSeats];
  opponentSeats().forEach((seat) => {
    if (limperSeats.has(seat)) {
      setSeatAction(seat, 'call', `השוואה ל־${table.committedBySeat[seat] || BIG_BLIND}${stackForSeat(seat) === 0 ? ' · אול־אין' : ''}`);
    } else if (!involvedSeats.has(seat)) {
      setSeatAction(seat, 'fold', 'קיפול');
    }
  });
  setSeatAction(0, 'turn', 'תורך');
  table.currentBet = BIG_BLIND;
  tableSettings.bet = Math.max(0, BIG_BLIND - table.heroCommitted);
  table.bettorSeat = null;
  table.actionContext = {
    kind: 'limped', noRaise: true,
    label: limpers > 0
      ? `אף אחד לא העלה · ${limpers} ${limpers === 1 ? 'אלוף השווה' : 'אלופים השוו'} את הבליינד`
      : 'אף אחד לא העלה לפניך',
    detail: scenario.detail
  };
}
function activeOpponentSeats() {
  const seats = table && Array.isArray(table.activeSeats) && table.activeSeats.length
    ? table.activeSeats.filter((seat) => seat >= 1 && seat <= tableSettings.opponents)
    : opponentSeats();
  return seats.length ? seats : opponentSeats();
}
function placeOpponentBet(amount, bettorSeat, purpose = '') {
  /* הימור האלוף נכנס לקופה מהערימה שלו. המהמר נבחר לפי היד שלו,
     לא בסבב כיסאות, והגודל נחתך לערימה האפקטיבית. */
  const active = activeOpponentSeats().filter((seat) => stackForSeat(seat) > 0);
  if (!active.length || !active.includes(bettorSeat)) {
    table.currentBet = 0; table.heroCommitted = 0; table.committedBySeat = {};
    tableSettings.bet = 0; table.bettorSeat = null;
    return 0;
  }
  let sizedAmount = Math.min(amount, stackForSeat(bettorSeat), tableSession.heroStack);
  const bettorBehind = stackForSeat(bettorSeat) - sizedAmount;
  if (bettorBehind > 0 && bettorBehind < Math.max(BIG_BLIND * 1.5, tableSettings.pot * 0.2)) {
    sizedAmount = Math.min(stackForSeat(bettorSeat), tableSession.heroStack);
  }
  if (sizedAmount > 0 && sizedAmount < tableSession.heroStack &&
      tableSession.heroStack - sizedAmount < Math.max(BIG_BLIND, tableSettings.pot * 0.15) &&
      sizedAmount >= tableSession.heroStack * 0.75) {
    sizedAmount = Math.min(stackForSeat(bettorSeat), tableSession.heroStack);
  }
  const paid = takeFromStack(bettorSeat, sizedAmount);
  table.bettorAllIn = stackForSeat(bettorSeat) === 0 && paid > 0;
  tableSettings.pot += paid;
  table.currentBet = paid;
  table.heroCommitted = 0;
  table.committedBySeat = { [bettorSeat]: paid };
  tableSettings.bet = paid;
  table.bettorSeat = bettorSeat;
  table.opponentLastPurpose = purpose;
  return paid;
}
function setPostflopAction() {
  const scenario = table.scenario;
  const speaksFirst = !table.folded && ['smallBlind', 'bigBlind'].includes(tableSettings.position);
  table.heroCommitted = 0;
  table.currentBet = 0;
  tableSettings.bet = 0;
  table.bettorSeat = null;
  table.committedBySeat = {};
  table.checkResponseDone = false;
  table.opponentRaisesThisStreet = 0;
  if (!table.folded) setSeatAction(0, 'turn', 'תורך');

  /* סדר פעולה אמיתי: מהבליינדים הלומד מדבר ראשון, והאלוף לא מהמר
     לפניו. אם הלומד יעשה צ׳ק, האלוף יוכל להמר אחריו באותו רחוב. */
  if (speaksFirst) {
    activeOpponentSeats().forEach((seat) => setSeatAction(seat, 'waiting', 'טרם פעל'));
    table.actionContext = {
      kind: 'firstToAct', noRaise: true,
      label: 'אתה מדבר ראשון אחרי הפלופ · האלופים מחכים אחריך',
      detail: 'מהבליינד הגדול אין מידע מהאלופים ברחוב הזה. צ׳ק יכול להזמין הימור, והימור צריך מטרה ברורה.'
    };
    return;
  }

  const decision = chooseChampionBettor();
  if (decision) {
    const paid = placeOpponentBet(decision.amount, decision.seat, decision.purpose);
    if (paid > 0) {
      activeOpponentSeats().forEach((seat) => {
        setSeatAction(seat, seat === table.bettorSeat ? 'bet' : 'check',
          seat === table.bettorSeat ? `הימור ${paid}${table.bettorAllIn ? ' · אול־אין' : ''}` : 'צ׳ק');
      });
      table.actionContext = {
        kind: 'betIntoHero', noRaise: false,
        label: `${seatName(table.bettorSeat)} הימר ${paid}${table.bettorAllIn ? ' · אול־אין' : ''} לפניך`,
        detail: scenario.detail
      };
      return;
    }
  }
  activeOpponentSeats().forEach((seat) => setSeatAction(seat, 'check', 'צ׳ק'));
  table.actionContext = {
    kind: 'checkedToHero', noRaise: true,
    label: 'האלופים עשו צ׳ק עד אליך · אף אחד לא הימר',
    detail: 'הצ׳ק שלהם הוא מידע: הטווח שלהם מוגבל יותר, אבל אלוף עדיין יכול ללכוד יד חזקה.'
  };
}

function makeDeck() {
  const deck = [];
  for (const suit of SUITS) for (let rank = 2; rank <= 14; rank += 1) deck.push({ rank, suit });
  return deck;
}
function shuffled(cards, rng = Math.random) {
  const a = [...cards];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function rankLabel(rank) {
  return rank === 14 ? 'A' : rank === 13 ? 'K' : rank === 12 ? 'Q' : rank === 11 ? 'J' : String(rank);
}
function cardLabel(card) { return `${rankLabel(card.rank)}${card.suit}`; }
function cardHtml(card, hidden = false) {
  if (hidden) return '<span class="playing-card back" aria-label="קלף סגור">♠</span>';
  const red = card.suit === '♥' || card.suit === '♦';
  return `<span class="playing-card ${red ? 'red' : 'black'}" aria-label="${esc(cardLabel(card))}"><span>${rankLabel(card.rank)}</span><span>${card.suit}</span></span>`;
}
function emptyCardHtml(label) {
  return `<span class="playing-card empty" aria-label="${esc(label)}">·</span>`;
}
function visibleBoard() { return table.board.slice(0, BOARD_COUNTS[table.street]); }

function dealTableHand() {
  cancelNextHandCountdown();
  nextHandSuppressedHand = null;
  raisePicker = null;
  callPicker = null;
  /* המלצה לא עוברת ליד הבאה: כל חלוקה מתחילה כשהיא מוסתרת. */
  tableSettings.showAdvice = false;
  if (!tableSession) tableSession = newTableSession();
  if (table) {
    settleCurrentHand(table.showdown || table.folded || table.endedByFold ? 'showdown' : 'abandoned');
    tableSession.dealerSeat = (tableSession.dealerSeat + 1) % playerCount();
  }
  tableSession.handNumber += 1;
  const rebuy = tableSession.heroStack < BIG_BLIND ||
    tableSession.opponentStacks.slice(0, tableSettings.opponents).some((stack) => stack < BIG_BLIND);
  if (tableSession.heroStack < BIG_BLIND) tableSession.heroStack = STARTING_STACK;
  tableSession.opponentStacks = tableSession.opponentStacks.map((stack) => stack < BIG_BLIND ? STARTING_STACK : stack);
  const deck = shuffled(makeDeck());
  table = {
    hero: deck.slice(0, 2),
    opponents: Array.from({ length: 5 }, (_, i) => deck.slice(2 + i * 2, 4 + i * 2)),
    board: deck.slice(12, 17),
    street: 0,
    folded: false,
    foldedStreet: null,
    spectating: false,
    spectatorLoggedStreets: [],
    showdown: false,
    revealedAll: false,
    settled: false,
    settlementText: '',
    settlementShares: [],
    endedByFold: false,
    foldWinText: '',
    scenario: drawTableScenario(),
    actionContext: null,
    currentBet: BIG_BLIND,
    heroCommitted: 0,
    blindPaid: {},
    committedBySeat: {},
    contributions: {},
    activeSeats: [],
    seatActions: {},
    bettorSeat: null,
    history: [],
    feedback: rebuy ? 'ערימה שנגמרה חודשה ל־200.' : '',
    feedbackKind: '',
    analysis: null,
    championProfileCache: {},
    opponentLastPurpose: '',
    opponentRaisesThisStreet: 0,
    checkResponseDone: false
  };
  postBlindsAndSetDecision();
  setupPreflopAction();
  table.analysis = analyzeTable();
  const dealerText = tableSession.dealerSeat === 0 ? 'הדילר אצלך' : `הדילר אצל ${seatName(tableSession.dealerSeat)}`;
  announce(`יד ${tableSession.handNumber}. ${dealerText}. הפוזיציה שלך: ${POSITION_LABELS[tableSettings.position]}. מצב: ${table.actionContext.label}. ${tableSettings.showAdvice ? 'ההמלצה מוכנה.' : 'ההמלצה מוסתרת; בחר פעולה לפני החשיפה.'}`);
}
function resetTableGame() {
  tableSession = newTableSession();
  table = null;
  dealTableHand();
  announce('המשחק התחיל מחדש. יד 1, הדילר אצלך, וכל הערימות חזרו ל־200 צ׳יפים.');
}
function evaluate5(cards) {
  const ranks = cards.map((c) => c.rank).sort((a, b) => b - a);
  const flush = cards.every((c) => c.suit === cards[0].suit);
  const unique = [...new Set(ranks)];
  let straightHigh = 0;
  if (unique.length === 5 && unique[0] - unique[4] === 4) straightHigh = unique[0];
  if (unique.join(',') === '14,5,4,3,2') straightHigh = 5;
  const counts = new Map();
  ranks.forEach((r) => counts.set(r, (counts.get(r) || 0) + 1));
  const groups = [...counts.entries()]
    .map(([rank, count]) => ({ rank, count }))
    .sort((a, b) => b.count - a.count || b.rank - a.rank);
  const groupRanks = groups.map((g) => g.rank);
  if (straightHigh && flush) return [8, straightHigh];
  if (groups[0].count === 4) return [7, ...groupRanks];
  if (groups[0].count === 3 && groups[1].count === 2) return [6, ...groupRanks];
  if (flush) return [5, ...ranks];
  if (straightHigh) return [4, straightHigh];
  if (groups[0].count === 3) return [3, ...groupRanks];
  if (groups[0].count === 2 && groups[1].count === 2) return [2, ...groupRanks];
  if (groups[0].count === 2) return [1, ...groupRanks];
  return [0, ...ranks];
}
function compareScores(a, b) {
  for (let i = 0; i < Math.max(a.length, b.length); i += 1) {
    const diff = (a[i] || 0) - (b[i] || 0);
    if (diff) return diff;
  }
  return 0;
}
function bestHand(cards) {
  let best = null;
  const chosen = [];
  function walk(start) {
    if (chosen.length === 5) {
      const score = evaluate5(chosen);
      if (!best || compareScores(score, best) > 0) best = score;
      return;
    }
    for (let i = start; i <= cards.length - (5 - chosen.length); i += 1) {
      chosen.push(cards[i]); walk(i + 1); chosen.pop();
    }
  }
  walk(0);
  return best;
}
const CATEGORY_NAMES = ['קלף גבוה', 'זוג', 'שני זוגות', 'שלישייה', 'סדרה', 'צבע', 'בית מלא', 'רביעייה', 'סדרה בצבע'];

function preflopLabel(hero) {
  const [a, b] = [...hero].sort((x, y) => y.rank - x.rank);
  if (a.rank === b.rank) return `זוג ${rankLabel(a.rank)} ביד`;
  const suited = a.suit === b.suit ? 'אותו סוג' : 'סוגים שונים';
  const connector = a.rank - b.rank === 1 ? ', רצופים' : '';
  return `${rankLabel(a.rank)}-${rankLabel(b.rank)} ${suited}${connector}`;
}
function preflopScore(hero) {
  const [a, b] = [...hero].sort((x, y) => y.rank - x.rank);
  if (a.rank === b.rank) return Math.min(100, 42 + a.rank * 4);
  let score = a.rank * 3 + b.rank * 1.6;
  const suited = a.suit === b.suit;
  if (suited) score += 6;
  const gap = a.rank - b.rank - 1;
  /* עונש פער מוגבל: בלי זה A5s ו־A2o קיבלו ציון של יד זבל וקיפלו
     מהכפתור, למרות שאס חוסם, יכול לעשות צבע/רצף נמוך וגונב בליינדים. */
  score -= Math.min(gap, 4) * 2.5;
  if (gap === 0 && b.rank >= 5) score += 4;
  if (suited && gap <= 2 && b.rank >= 4 && b.rank <= 9) score += 6;
  if (a.rank === 14 && b.rank >= 10) score += 8;
  if (a.rank === 14 && b.rank <= 5) score += suited ? 6 : 3;
  return Math.max(0, Math.min(96, Math.round(score)));
}
function madeHandLabel() {
  const board = visibleBoard();
  if (!board.length) return preflopLabel(table.hero);
  const score = bestHand([...table.hero, ...board]);
  const category = CATEGORY_NAMES[score[0]];
  const [a, b] = table.hero;
  const boardRanks = board.map((c) => c.rank);
  if (score[0] === 3 && a.rank === b.rank && boardRanks.includes(a.rank)) return `סט של ${rankLabel(a.rank)} (שלישייה חזקה ומוסתרת)`;
  if (score[0] === 1) {
    if (a.rank === b.rank && a.rank > Math.max(...boardRanks)) return `זוג עליון ביד מעל הלוח (${rankLabel(a.rank)})`;
    const pairedRank = [a, b].find((c) => boardRanks.includes(c.rank));
    if (pairedRank && pairedRank.rank === Math.max(...boardRanks)) return `זוג עליון בלוח (${rankLabel(pairedRank.rank)})`;
    if (pairedRank) return `זוג בינוני או נמוך בלוח (${rankLabel(pairedRank.rank)})`;
    if (a.rank === b.rank) return `זוג ביד מתחת לחלק מהלוח (${rankLabel(a.rank)})`;
    return 'זוג על הלוח בלבד, בלי זוג פרטי ביד';
  }
  if (board.length === 5 && compareScores(score, bestHand(board)) === 0) {
    return `${category} על הלוח בלבד (כל מי שנשאר משחק את אותה יד)`;
  }
  return category;
}
/* חישוב משיכה לכל יד: של הלומד וגם של כל אלוף, לפי הקלפים שלו בלבד. */
function drawInfoFor(cards, board) {
  if (!board.length || board.length >= 5) return { outs: 0, labels: [], flushOuts: 0, straightOuts: 0, overcardOuts: 0, drawOuts: 0 };
  const known = [...cards, ...board];
  const knownIds = new Set(known.map(cardLabel));
  const currentCategory = bestHand(known)[0];
  const improving = [];
  const flushOuts = [];
  const straightOuts = [];
  const overcardOuts = [];
  for (const card of makeDeck()) {
    if (knownIds.has(cardLabel(card))) continue;
    const handScore = bestHand([...known, card]);
    const nextCategory = handScore[0];
    /* אאוט נחשב רק אם קלפי היד באמת משפרים מעבר למה שהלוח נותן לכולם.
       בלי זה, ארבעה קלפים מאותו סוג על הלוח היו נספרים כמשיכת צבע גם למי שאין לו קלף מהסוג. */
    const boardOnlyScore = board.length + 1 >= 5 ? bestHand([...board, card]) : null;
    const handContributes = !boardOnlyScore || compareScores(handScore, boardOnlyScore) > 0;
    if (!handContributes) continue;
    /* גם זוג מאוברקרד הוא שיפור אמיתי: AQ על K72 לא היה עם 0 אאוטים,
       יש אס ומלכה שיכולים לתת זוג חזק. זוג נמוך מהלוח לא נספר כאאוט. */
    const overcardPairOut = currentCategory === 0 && nextCategory === 1 &&
      cards.some((c) => c.rank === card.rank) && card.rank >= 11;
    if (overcardPairOut) overcardOuts.push(card);
    if (nextCategory >= 5 && currentCategory < 5) flushOuts.push(card);
    if (nextCategory === 4 && currentCategory < 4) straightOuts.push(card);
    /* אאוט משמעותי הוא משיכת צבע/רצף או זוג מאוברקרד. שיפור שהלוח
       עצמו נותן לכולם (למשל J4 על 889, שבו כמעט כל קלף "משפר"
       לשני זוגות/שלישייה של הלוח) אינו משיכה ואינו חצי־בלוף. */
    if (flushOuts.includes(card) || straightOuts.includes(card) || overcardPairOut) improving.push(card);
  }
  const labels = [];
  const flushDraw = SUITS.some((suit) =>
    cards.some((c) => c.suit === suit) && known.filter((c) => c.suit === suit).length === 4);
  if (flushDraw) labels.push('משיכת צבע');
  if (currentCategory === 0 && cards.some((c) => c.rank >= 11 && c.rank > Math.max(...board.map((x) => x.rank)))) {
    labels.push('אוברקרדים לזוג חזק');
  }
  if (straightOuts.length >= 8) labels.push('משיכת רצף פתוחה');
  else if (straightOuts.length >= 4) labels.push('משיכת רצף פנימית');
  else if (straightOuts.length > 0) labels.push('אפשרות רצף מצומצמת');
  return { outs: improving.length, labels, flushOuts: flushOuts.length, straightOuts: straightOuts.length, overcardOuts: overcardOuts.length, drawOuts: new Set([...flushOuts, ...straightOuts].map(cardLabel)).size };
}
function drawInfo() { return drawInfoFor(table.hero, visibleBoard()); }
const RANK_HE = { 14: 'אס', 13: 'מלך', 12: 'מלכה', 11: 'נסיך', 10: '10' };
const pctHe = (value) => `${Math.round(value * 100)}%`;
function rankNameHe(rank) { return RANK_HE[rank] || String(rank); }
function bestComboLocal(cards) {
  let best = null; const chosen = [];
  function walk(start) {
    if (chosen.length === 5) {
      const score = evaluate5(chosen);
      if (!best || compareScores(score, best.score) > 0) best = { score, combo: [...chosen] };
      return;
    }
    for (let i = start; i <= cards.length - (5 - chosen.length); i += 1) { chosen.push(cards[i]); walk(i + 1); chosen.pop(); }
  }
  walk(0); return best;
}
function relativeStrengthText({ equity = 0, opponents = 1, facingBet = false } = {}) {
  const who = opponents === 1 ? 'מול יריב פעיל אחד' : `מול ${opponents} יריבים פעילים`;
  const action = facingBet ? 'אחרי ההימור/העלאה מולך' : 'בלי הימור מולך';
  if (equity >= 0.72) return `חזק ${who} ${action}`;
  if (equity >= 0.56) return `מוביל במעט ${who} ${action}, לא יד לנפח בלי גבול`;
  if (equity >= 0.42) return `בינוני ופגיע ${who} ${action}`;
  return `מאחור ${who} ${action}; צריך מחיר טוב או משיכה`;
}
/* v0.36.1 — אישי, לא של הלוח: מפריד מה שני הקלפים שלי מוסיפים ממה
   שהלוח נותן לכולם. קלף גבוה/זוג שעל הלוח לא מוצג כיד אישית. */
function ownHandDescription() {
  const hole = table.hero; const board = visibleBoard();
    const own = [...hole].sort((a, b) => b.rank - a.rank);
  if (!board.length) {
    const [a, b] = own;
    const suited = a.suit === b.suit;
    const title = a.rank === b.rank
      ? `זוג ${rankNameHe(a.rank)} בכיס שלך`
      : `יד פתיחה ${rankNameHe(a.rank)}-${rankNameHe(b.rank)} שלך`;
    const detail = a.rank === b.rank
      ? 'זוג מוכן משני הקלפים שלך'
      : `אין זוג עדיין · ${suited ? 'אותו סוג' : 'סוגים שונים'}${a.rank - b.rank === 1 ? ' · רצופים' : ''}`;
    return { title, detail, draws: [], relative: a.rank === b.rank ? 'יד מוכנה; החוזק תלוי בגובה הזוג ובפעולות' : 'אין יד מוכנה; החוזק תלוי במיקום ובפעולות', text: `${title} · ${detail}` };
  }

  const known = [...hole, ...board];
  const best = bestComboLocal(known);
  const cat = best.score[0];
  const tie = best.score.slice(1);
  const boardRanks = board.map((c) => c.rank);
  const holeRanks = hole.map((c) => c.rank);
  const boardHigh = Math.max(...boardRanks);
  const ownHigh = Math.max(...holeRanks);
  const countIn = (cards, rank) => cards.filter((c) => c.rank === rank).length;
  const holeInBest = best.combo.filter((c) => hole.includes(c));
  const pairName = (rank) => ({14:'אס',13:'מלכים',12:'מלכות',11:'נסיכים'}[rank] || String(rank));
  const kickerInfo = (rank) => {
    if (!rank) return '';
    const mine = hole.some((c) => c.rank === rank && holeInBest.includes(c));
    return mine ? `קיקר ${rankNameHe(rank)} שלך` : `קיקר ${rankNameHe(rank)} מהלוח לכולם`;
  };
  let title; let personal = ''; let relative = '';

  if (cat === 0) {
    title = `אין זוג — רק ${rankNameHe(ownHigh)} גבוה שלך`;
    personal = ownHigh > boardHigh
      ? `היתרון היחיד שלך הוא ${rankNameHe(ownHigh)} גבוה, מעל ${rankNameHe(boardHigh)} שעל הלוח לכולם`
      : `הלוח נותן לכולם ${rankNameHe(boardHigh)} גבוהה; היא לא יתרון שלך`;
    relative = 'חלש מול כל זוג של יריב';
  } else if (cat === 1) {
    const pairRank = tie[0];
    const inHole = countIn(hole, pairRank);
    const kicker = tie[1];
    if (inHole === 2) {
      const place = pairRank > boardHigh ? 'מעל הלוח' : 'מתחת לחלק מהלוח';
      title = `זוג ${pairName(pairRank)} בכיס שלך · ${place}`;
      personal = `הזוג משני הקלפים שלך · ${kickerInfo(kicker)}`;
      relative = pairRank > boardHigh ? 'חזק יחסית, אבל פגיע לשני זוגות ומעלה' : 'בינוני־חלש: קלפים גבוהים בלוח כבר מעליך';
    } else if (inHole === 1) {
      const sortedBoard = [...new Set(boardRanks)].sort((a, b) => b - a);
      const place = pairRank === sortedBoard[0] ? 'זוג עליון' : pairRank === sortedBoard[1] ? 'זוג שני' : 'זוג נמוך';
      title = `זוג ${pairName(pairRank)} שלך · ${place}`;
      personal = `קלף אחד שלך מתחבר ללוח · ${kickerInfo(kicker)}`;
      relative = place === 'זוג עליון'
        ? (kicker >= 13 ? 'חזק מול זוג עליון חלש, פגיע לשני זוגות ומעלה' : 'בינוני: אותו זוג עם קיקר טוב יותר מנצח אותך')
        : 'בינוני־חלש מול זוג גבוה יותר';
    } else {
      title = `אין זוג שלך — הלוח נותן לכולם זוג ${pairName(pairRank)}`;
      personal = `היתרון האישי היחיד הוא ${kickerInfo(kicker)}`;
      relative = 'חלש: כל קלף שמתחבר ללוח מנצח אותך, רק קיקר מפריד';
    }
  } else if (cat === 2) {
    const [highPair, lowPair] = tie;
    const highMine = countIn(hole, highPair) > 0;
    const lowMine = countIn(hole, lowPair) > 0;
    if (highMine && lowMine) title = `שני זוגות שלך: ${rankNameHe(highPair)} ו${rankNameHe(lowPair)}`;
    else if (highMine || lowMine) {
      const mine = highMine ? highPair : lowPair;
      const boards = highMine ? lowPair : highPair;
      title = `שני זוגות: זוג ${pairName(mine)} שלך + זוג ${pairName(boards)} מהלוח`;
    } else title = `אין שני זוגות שלך — הלוח נותן לכולם ${rankNameHe(highPair)} ו${rankNameHe(lowPair)}`;
    personal = `${highMine && lowMine ? 'שני הקלפים שלך עובדים' : highMine || lowMine ? 'רק זוג אחד שלך' : 'אין זוג אישי'} · ${kickerInfo(tie[2])}`;
    relative = highMine && lowMine ? 'חזק, אבל פגיע לסט ולשני זוגות גבוהים יותר' : 'בינוני: חלק מהיד משותף לכולם';
  } else if (cat === 3) {
    const rank = tie[0]; const inHole = countIn(hole, rank);
    if (inHole === 2) title = `סט ${rankNameHe(rank)} שלך`;
    else if (inHole === 1) title = `שלישיית ${rankNameHe(rank)} עם קלף אחד שלך`;
    else title = `אין שלישייה שלך — הלוח נותן לכולם שלישיית ${rankNameHe(rank)}`;
    personal = `${inHole ? 'הקלפים שלך בונים את השלישייה' : 'רק הקיקר שלך מפריד'} · ${kickerInfo(tie[1])}`;
    relative = inHole ? 'חזק מאוד יחסית לזוג ושני זוגות' : 'בינוני־חלש: היד משותפת ורק קיקר מפריד';
  } else if (cat === 4 || cat === 5 || cat === 8) {
    const name = cat === 4 ? 'סדרה' : cat === 5 ? 'צבע' : tie[0] === 14 ? 'סדרה מלכותית בצבע' : 'סדרה בצבע';
    if (!holeInBest.length) {
      title = `אין ${name} שלך — היא על הלוח לכולם`;
      personal = 'הקלפים שלך לא משפרים את היד שעל הלוח';
      relative = 'היד משותפת; יריב עם קלף משפר מנצח';
    } else {
      title = `${name} שלך עד ${rankNameHe(tie[0])}`;
      personal = holeInBest.length === 2 ? 'שני הקלפים שלך חלק מהיד' : `הקלף שלך ${rankNameHe(holeInBest[0].rank)} משלים אותה`;
      relative = cat === 5 && tie[0] < 14 ? 'חזק, אבל צבע גבוה יותר אפשרי' : 'חזק מאוד מול ידיים רגילות';
    }
  } else if (cat === 6 || cat === 7) {
    const name = cat === 6 ? `בית מלא ${rankNameHe(tie[0])} מעל ${rankNameHe(tie[1])}` : `רביעיית ${rankNameHe(tie[0])}`;
    const mine = holeInBest.length;
    title = mine ? `${name} עם ${mine === 2 ? 'שני הקלפים שלך' : 'קלף אחד שלך'}` : `אין יד אישית — ${name} על הלוח לכולם`;
    personal = mine ? 'הקלפים שלך חלק מהיד החזקה' : 'הקלפים שלך לא משפרים את הלוח';
    relative = mine ? 'חזק מאוד' : 'היד משותפת לכולם';
  }

  const draws = [];
  if (board.length === 3 || board.length === 4) {
    const knownSet = new Set(known.map(cardLabel));
    const unknown = makeDeck().filter((c) => !knownSet.has(cardLabel(c)));
    const flushOuts = []; const straightOuts = []; const pairOuts = [];
    for (const card of unknown) {
      const nextScore = bestHand([...known, card]); const next = { score: nextScore };
      const boardOnlyScore = board.length + 1 >= 5 ? bestHand([...board, card]) : null; const boardOnly = boardOnlyScore ? { score: boardOnlyScore } : null;
      if (boardOnly && compareScores(next.score, boardOnly.score) <= 0) continue;
      if (cat < 5 && (next.score[0] === 5 || next.score[0] === 8)) flushOuts.push(card);
      if (cat < 4 && (next.score[0] === 4 || next.score[0] === 8)) straightOuts.push(card);
      if (cat === 0 && next.score[0] === 1 && holeRanks.includes(card.rank)) pairOuts.push(card);
    }
    const chance = (outs) => {
      const nextCard = outs / unknown.length;
      const byRiver = board.length === 3
        ? 1 - ((unknown.length - outs) * (unknown.length - outs - 1)) / (unknown.length * (unknown.length - 1))
        : nextCard;
      return { nextCard, byRiver };
    };
    if (flushOuts.length) {
      const c = chance(flushOuts.length);
      draws.push({ kind: 'flush', outs: flushOuts.length, ...c,
        text: `משיכת צבע שלך · ${flushOuts.length} אאוטים · ${pctHe(c.nextCard)} לצבע בקלף הבא${board.length === 3 ? ` (${pctHe(c.byRiver)} עד הריבר)` : ''}` });
    }
    if (straightOuts.length) {
      const completingRanks = [...new Set(straightOuts.map((c) => c.rank))].sort((a, b) => a - b);
      const knownRanks = new Set(known.map((c) => c.rank));
      if (knownRanks.has(14)) knownRanks.add(1);
      let openEnded = false;
      for (let low = 2; low <= 11; low++) {
        if ([low, low + 1, low + 2, low + 3].every((r) => knownRanks.has(r)) &&
            completingRanks.includes(low - 1 === 1 ? 14 : low - 1) && completingRanks.includes(low + 4)) openEnded = true;
      }
      const kind = openEnded ? 'משיכת סדרה פתוחה שלך' : completingRanks.length >= 2 ? 'משיכת סדרה כפולה שלך' : 'משיכת סדרה עם חור שלך';
      const c = chance(straightOuts.length);
      draws.push({ kind: 'straight', outs: straightOuts.length, completingRanks, ...c,
        text: `${kind} · ${straightOuts.length} אאוטים · ${pctHe(c.nextCard)} לסדרה בקלף הבא${board.length === 3 ? ` (${pctHe(c.byRiver)} עד הריבר)` : ''}` });
    }
    if (pairOuts.length && !draws.length) {
      const c = chance(pairOuts.length);
      const targets = [...new Set(pairOuts.map((c) => c.rank))].sort((a, b) => b - a).map(rankNameHe).join('/');
      draws.push({ kind: 'pair', outs: pairOuts.length, ...c,
        text: `${pairOuts.length} אאוטים לזוג ${targets} שלך · ${pctHe(c.nextCard)} בקלף הבא${board.length === 3 ? ` (${pctHe(c.byRiver)} עד הריבר)` : ''}` });
    }
  }
  const detail = [personal, relative, ...draws.map((d) => d.text)].filter(Boolean).join(' · ');
  return { title, detail, draws, category: cat, personal, relative, text: `${title} · ${detail}` };
}

function boardTexture() {
  const board = visibleBoard();
  if (!board.length) return 'עדיין אין קלפים משותפים; ההחלטה תלויה ביד, במיקום ובמחיר.';
  const suitMax = Math.max(...SUITS.map((suit) => board.filter((c) => c.suit === suit).length));
  const paired = new Set(board.map((c) => c.rank)).size < board.length;
  const ranks = board.map((c) => c.rank).sort((a, b) => a - b);
  const connected = ranks[ranks.length - 1] - ranks[0] <= 4 && new Set(ranks).size >= 3;
  const parts = [];
  if (paired) parts.push('הלוח מזווג, ולכן פול האוס ורביעייה אפשריים');
  if (suitMax >= 3) parts.push('יש שלושה קלפים או יותר מאותו סוג, וצבע כבר אפשרי');
  else if (suitMax === 2) parts.push('יש אפשרות למשיכת צבע');
  if (connected) parts.push('הקלפים רצופים ויוצרים אפשרויות רצף');
  if (!parts.length) parts.push('לוח יבש יחסית, עם מעט משיכות ברורות');
  return `${parts.join('; ')}.`;
}
function simulateEquityDetail() {
  const board = visibleBoard();
  const knownIds = new Set([...table.hero, ...board].map(cardLabel));
  const unknown = makeDeck().filter((c) => !knownIds.has(cardLabel(c)));
  const opponents = activeOpponentSeats().length;
  const iterations = opponents >= 4 ? 900 : 1600;
  /* הדמיה עם זרע קבוע לפי הקלפים: אותו מצב נותן אותה המלצה בכל
     רענון, במקום להתהפך בין קריאה לקיפול בגלל רעש אקראי. */
  let seed = 2166136261;
  for (const card of [...table.hero, ...board]) seed = Math.imul(seed ^ (card.rank * 4 + SUITS.indexOf(card.suit)), 16777619);
  seed = Math.imul(seed ^ opponents, 16777619) >>> 0;
  let wins = 0;
  let ties = 0;
  let losses = 0;
  let tiePoints = 0;
  const rng = () => {
    seed = (seed + 0x6D2B79F5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  let points = 0;
  for (let n = 0; n < iterations; n += 1) {
    const sample = shuffled(unknown, rng);
    const fullBoard = [...board, ...sample.slice(opponents * 2, opponents * 2 + (5 - board.length))];
    const heroScore = bestHand([...table.hero, ...fullBoard]);
    let bestOpponent = null;
    for (let i = 0; i < opponents; i += 1) {
      const score = bestHand([...sample.slice(i * 2, i * 2 + 2), ...fullBoard]);
      if (!bestOpponent || compareScores(score, bestOpponent) > 0) bestOpponent = score;
    }
    const cmp = compareScores(heroScore, bestOpponent);
    if (cmp > 0) { points += 1; wins += 1; }
    else if (cmp === 0) {
      let tied = 0;
      for (let i = 0; i < opponents; i += 1) {
        if (compareScores(bestHand([...sample.slice(i * 2, i * 2 + 2), ...fullBoard]), heroScore) === 0) tied += 1;
      }
      const share = 1 / (tied + 1);
      points += share;
      tiePoints += share;
      ties += 1;
    } else losses += 1;
  }
  return {
    equity: points / iterations,
    iterations,
    opponents,
    unknownCount: unknown.length,
    boardLeft: 5 - board.length,
    winRate: wins / iterations,
    tieRate: ties / iterations,
    lossRate: losses / iterations,
    tieShareRate: tiePoints / iterations
  };
}
function simulateEquity() { return simulateEquityDetail().equity; }
function analyzeTable() {
  const board = visibleBoard();
  const equityDetail = simulateEquityDetail();
  return {
    equity: equityDetail.equity,
    equityDetail,
    handLabel: ownHandDescription().title,
    ownHand: ownHandDescription(),
    category: board.length ? bestHand([...table.hero, ...board])[0] : 0,
    draw: drawInfo(),
    texture: boardTexture(),
    preflopScore: preflopScore(table.hero)
  };
}
function roundChips(value) { return Math.max(2, Math.round(value / 2) * 2); }

/* ===== יריבים אלופים =====
   כל אלוף מחליט כמו שחקן חזק: טווח ומחיר, מיקום יחסית לדילר, לוח,
   קופה, ערימה שלו ושל הלומד, SPR, משיכות וחוסמים. הוא משתמש רק
   בקלפים שלו ובמידע גלוי — קלפי הלומד אינם חלק מהחישוב שלו.
   הסגנון משתנה לפי מצב התרגול (זהיר, תחנת השוואות, תוקפני, טווח חזק),
   אבל בתוך כל סגנון ההחלטה מקצועית: לא מקפלים יד חזקה לבלוף קטן,
   לא משווים במחיר גדול עם כלום, מבלפים מעט ועם חוסם/סיפור, ומעלים
   בחזרה עם ערך, חצי־בלוף ולעיתים בלוף מאוזן. מטרת הפעולה נשמרת
   פנימית בלבד ולא מוצגת ללומד בזמן היד, כדי לא לדלוף את היד. */
function championStyle() {
  const styles = {
    'no-raise-passive': { aggression: 0.72, looseness: -3, bluff: 0.16, callBias: -0.01, valueThreshold: 0.6, sizing: 0.88 },
    'folded-to-hero': { aggression: 0.85, looseness: 0, bluff: 0.22, callBias: 0, valueThreshold: 0.58, sizing: 0.95 },
    'limped-calling-station': { aggression: 0.62, looseness: 10, bluff: 0.05, callBias: 0.07, valueThreshold: 0.54, sizing: 1.08 },
    'capped-weak': { aggression: 0.78, looseness: -1, bluff: 0.2, callBias: -0.015, valueThreshold: 0.59, sizing: 0.92 },
    aggressive: { aggression: 1.18, looseness: 6, bluff: 0.34, callBias: 0.015, valueThreshold: 0.56, sizing: 1.05 },
    'strong-range': { aggression: 1.05, looseness: -7, bluff: 0.2, callBias: -0.03, valueThreshold: 0.62, sizing: 1.18 }
  };
  return styles[table.scenario.id] || styles.aggressive;
}
function opponentCards(seat) { return table.opponents[seat - 1]; }
function opponentEquityVsRange(seat, board) {
  /* סיכוי מול יד אקראית אחת מהטווח הלא־ידוע. קלפי הלומד נשארים
     בחפיסה הלא־ידועה מבחינת האלוף, בדיוק כמו במשחק אמיתי. */
  const cards = opponentCards(seat);
  const knownIds = new Set([...cards, ...board].map(cardLabel));
  const unknown = makeDeck().filter((card) => !knownIds.has(cardLabel(card)));
  let seed = 2166136261;
  for (const card of [...cards, ...board]) seed = Math.imul(seed ^ (card.rank * 4 + SUITS.indexOf(card.suit)), 16777619);
  seed = Math.imul(seed ^ (seat * 97 + table.street * 13), 16777619) >>> 0;
  const rng = () => {
    seed = (seed + 0x6D2B79F5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const iterations = board.length >= 5 ? 420 : 240;
  const sampleCount = 2 + (5 - board.length);
  let points = 0;
  for (let n = 0; n < iterations; n += 1) {
    /* דגימה חלקית בלי ערבוב כל החפיסה: מהיר בנייד, אותה התפלגות. */
    const pool = [...unknown];
    for (let i = 0; i < sampleCount; i += 1) {
      const j = i + Math.floor(rng() * (pool.length - i));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const sample = pool.slice(0, sampleCount);
    const fullBoard = [...board, ...sample.slice(2, 2 + (5 - board.length))];
    const ownScore = bestHand([...cards, ...fullBoard]);
    const rivalScore = bestHand([...sample.slice(0, 2), ...fullBoard]);
    const cmp = compareScores(ownScore, rivalScore);
    if (cmp > 0) points += 1;
    else if (cmp === 0) points += 0.5;
  }
  return points / iterations;
}
function opponentHandProfile(seat) {
  const cards = opponentCards(seat);
  const board = visibleBoard();
  const cacheKey = `${seat}|${table.street}|${board.map(cardLabel).join('')}`;
  if (!table.championProfileCache) table.championProfileCache = {};
  let cached = table.championProfileCache[cacheKey];
  if (!cached) {
    const category = board.length ? bestHand([...cards, ...board])[0] : 0;
    const boardPlays = board.length === 5 &&
      compareScores(bestHand([...cards, ...board]), bestHand(board)) === 0;
    let pairQuality = 0;
    if (board.length && !boardPlays) {
      const boardRanks = board.map((card) => card.rank);
      const topBoard = Math.max(...boardRanks);
      const pocketPair = cards[0].rank === cards[1].rank;
      const pairedCard = cards.find((card) => boardRanks.includes(card.rank));
      if (category >= 3) pairQuality = 5;
      else if (category === 2) pairQuality = 4;
      else if (category === 1 && pocketPair && cards[0].rank > topBoard) pairQuality = 3;
      else if (category === 1 && pairedCard && pairedCard.rank === topBoard) {
        const kicker = cards.find((card) => card !== pairedCard);
        pairQuality = kicker && kicker.rank >= 11 ? 3 : 2;
      } else if (category === 1 && (pairedCard || pocketPair)) pairQuality = 1;
    }
    const flushBlocker = SUITS.some((suit) =>
      board.filter((card) => card.suit === suit).length >= 3 &&
      cards.some((card) => card.rank === 14 && card.suit === suit));
    const aceBlocker = cards.some((card) => card.rank === 14);
    const highBlocker = cards.some((card) => card.rank >= 13);
    cached = {
      category,
      boardPlays,
      pairQuality,
      draw: drawInfoFor(cards, board),
      equity: board.length ? opponentEquityVsRange(seat, board) : null,
      flushBlocker,
      aceBlocker,
      highBlocker,
      blockers: flushBlocker || aceBlocker || highBlocker
    };
    table.championProfileCache[cacheKey] = cached;
  }
  const position = positionForSeat(seat);
  const stack = stackForSeat(seat);
  const effectiveStack = Math.min(stack, tableSession.heroStack);
  return {
    seat,
    cards,
    board,
    position,
    late: ['button', 'cutoff'].includes(position),
    blind: ['smallBlind', 'bigBlind'].includes(position),
    stack,
    effectiveStack,
    spr: tableSettings.pot > 0 ? effectiveStack / tableSettings.pot : 99,
    preflopScore: preflopScore(cards),
    suitedAce: cards.some((card) => card.rank === 14) && cards[0].suit === cards[1].suit,
    suitedConnector: cards[0].suit === cards[1].suit && Math.abs(cards[0].rank - cards[1].rank) <= 2,
    pocketPair: cards[0].rank === cards[1].rank,
    ...cached
  };
}
function championOpenThreshold(position, style = championStyle()) {
  const base = { early: 62, middle: 58, cutoff: 52, button: 46, smallBlind: 50, bigBlind: 54 }[position] ?? 56;
  return base - style.looseness;
}
function championPreflopCandidate(seats, mode = 'raise') {
  const style = championStyle();
  let best = null;
  seats.forEach((seat) => {
    if (stackForSeat(seat) <= 0) return;
    const profile = opponentHandProfile(seat);
    let threshold = championOpenThreshold(profile.position, style);
    if (mode === 'strong') threshold += 12;
    if (mode === 'premium') threshold = 86;
    if (mode === 'limp') {
      threshold = table.scenario.id === 'limped-calling-station' ? 27
        : table.scenario.id === 'capped-weak' ? 42 : 38;
      threshold -= Math.max(0, style.looseness) * 0.4;
    }
    /* יד שמתאימה לבלוף פתיחה: אס באותו סוג או רצופים באותו סוג
       ממיקום מאוחר, לא זבל ממיקום מוקדם. */
    const bluffOpen = mode === 'raise' && profile.late &&
      (profile.suitedAce || profile.suitedConnector) && profile.preflopScore >= threshold - 8;
    const margin = profile.preflopScore - threshold + (profile.late ? 2 : 0);
    if ((profile.preflopScore >= threshold || bluffOpen) && (!best || margin > best.margin)) {
      best = { seat, profile, margin, bluffOpen: bluffOpen && profile.preflopScore < threshold };
    }
  });
  return best;
}
function championBetSizing(profile, purpose) {
  const style = championStyle();
  const board = profile.board;
  const suitMax = board.length ? Math.max(...SUITS.map((suit) => board.filter((card) => card.suit === suit).length)) : 0;
  const paired = board.length > 0 && new Set(board.map((card) => card.rank)).size < board.length;
  const wet = suitMax >= 2 || (board.length >= 3 &&
    Math.max(...board.map((card) => card.rank)) - Math.min(...board.map((card) => card.rank)) <= 4);
  let fraction;
  if (purpose === 'value') {
    fraction = table.street === 3
      ? (profile.equity >= 0.78 ? 0.85 : 0.5)
      : wet ? 0.62 : 0.42;
    if (table.scenario.id === 'limped-calling-station') fraction += 0.12;
  } else if (purpose === 'semi') {
    fraction = wet ? 0.62 : 0.52;
  } else {
    fraction = table.street === 3 ? 0.78 : wet ? 0.58 : 0.4;
  }
  fraction *= style.sizing;
  if (profile.spr < 1.2 && purpose === 'value') fraction = Math.max(fraction, 0.95);
  const maxUseful = Math.min(profile.stack, tableSession.heroStack);
  let amount = Math.min(maxUseful, roundChips(Math.max(BIG_BLIND, tableSettings.pot * fraction)));
  const behind = profile.stack - amount;
  if (behind > 0 && behind < Math.max(BIG_BLIND * 1.5, tableSettings.pot * 0.2)) amount = maxUseful;
  return amount;
}
function championBetDecision(seat, { afterHeroCheck = false } = {}) {
  const profile = opponentHandProfile(seat);
  const style = championStyle();
  const activeCount = activeOpponentSeats().length;
  if (profile.stack <= 0 || tableSession.heroStack <= 0 || table.street === 0) {
    return { seat, action: 'check', amount: 0, purpose: 'none', profile, score: -1 };
  }
  const equity = profile.equity ?? 0;
  const strongDraw = table.street < 3 && (profile.draw.flushOuts >= 7 ||
    profile.draw.straightOuts >= 8 || profile.draw.drawOuts >= 8);
  const someDraw = table.street < 3 && profile.draw.outs >= 6;
  const board = profile.board;
  const suitMax = Math.max(...SUITS.map((suit) => board.filter((card) => card.suit === suit).length));
  const dry = suitMax <= 2 && new Set(board.map((card) => card.rank)).size === board.length;
  const scare = table.street >= 2 && board.length &&
    (board[board.length - 1].rank >= 13 || suitMax >= 3);
  const positionBonus = profile.late ? 0.08 : profile.blind ? -0.1 : 0;
  const checkBonus = afterHeroCheck ? (profile.late ? 0.1 : 0.02) : 0;
  const multiwayPenalty = Math.max(0, activeCount - 1) * 0.09;

  /* ערך: מהמרים כשמובילים, אבל שולטים בקופה עם יד בינונית מחוץ
     למיקום ובערימה עמוקה, ולא חושפים חוזק בגודל קבוע מדי. */
  const valueThreshold = style.valueThreshold + multiwayPenalty * 0.5 +
    (table.street === 3 ? 0.03 : 0) - (afterHeroCheck && profile.late ? 0.02 : 0);
  if (equity >= valueThreshold && (profile.category >= 1 || equity >= 0.72)) {
    let betChance = equity >= 0.82 ? 0.94 : equity >= 0.72 ? 0.88 : equity >= 0.64 ? 0.78 : 0.6;
    betChance += positionBonus + checkBonus - multiwayPenalty;
    if (profile.spr > 8 && equity < 0.64 && !profile.late) betChance -= 0.18;
    if (profile.spr < 1.5 && equity >= 0.6) betChance += 0.12;
    if (Math.random() < Math.max(0.08, Math.min(0.97, betChance))) {
      const purpose = strongDraw && profile.category < 2 && equity < 0.72 ? 'semi' : 'value';
      return { seat, action: 'bet', amount: championBetSizing(profile, purpose), purpose, profile, score: 3 + equity };
    }
    return { seat, action: 'check', amount: 0, purpose: 'pot-control', profile, score: 0 };
  }
  /* חצי־בלוף: משיכה אמיתית בלבד, פחות מול כמה יריבים ומחוץ למיקום. */
  if (strongDraw || (someDraw && equity >= 0.34)) {
    let betChance = (strongDraw ? 0.68 : 0.42) * style.aggression + positionBonus + checkBonus - multiwayPenalty;
    if (table.scenario.id === 'limped-calling-station') betChance *= 0.55;
    if (Math.random() < Math.max(0.04, Math.min(0.9, betChance))) {
      return { seat, action: 'bet', amount: championBetSizing(profile, 'semi'), purpose: 'semi', profile, score: 2 + equity };
    }
    return { seat, action: 'check', amount: 0, purpose: 'draw-check', profile, score: 0 };
  }
  /* בלוף טהור: מעט, בעיקר מול יריב אחד, עם חוסם או לוח/קלף שמספר
     סיפור חזק, ואחרי צ׳ק של הלומד או ממיקום מאוחר. */
  const bluffStory = profile.blockers || dry || scare || afterHeroCheck;
  if (equity <= 0.4 && profile.pairQuality <= 1 && activeCount <= 2 && bluffStory) {
    let betChance = style.bluff + positionBonus + checkBonus;
    if (profile.flushBlocker) betChance += 0.1;
    if (table.street === 3 && profile.blockers) betChance += 0.08;
    if (table.street === 1 && dry) betChance += 0.06;
    if (!profile.late && !afterHeroCheck) betChance *= 0.55;
    if (Math.random() < Math.max(0.01, Math.min(0.62, betChance))) {
      return { seat, action: 'bet', amount: championBetSizing(profile, 'bluff'), purpose: 'bluff', profile, score: 1 + (profile.blockers ? 0.2 : 0) };
    }
  }
  return { seat, action: 'check', amount: 0, purpose: 'check', profile, score: 0 };
}
function chooseChampionBettor({ afterHeroCheck = false } = {}) {
  const candidates = activeOpponentSeats()
    .filter((seat) => stackForSeat(seat) > 0)
    .map((seat) => championBetDecision(seat, { afterHeroCheck }))
    .filter((decision) => decision.action === 'bet' && decision.amount > 0)
    .sort((a, b) => b.score - a.score);
  return candidates[0] || null;
}
function championRaiseTo(profile, { heroTotal, heroPaid, potBeforeHero, purpose }) {
  const maxTotal = Math.min(
    ((table.committedBySeat && table.committedBySeat[profile.seat]) || 0) + profile.stack,
    (table.heroCommitted || 0) + tableSession.heroStack);
  let raiseTo;
  if (table.street === 0) {
    const multiplier = profile.late ? 3 : 3.5;
    raiseTo = Math.round(heroTotal * multiplier);
    if (profile.effectiveStack < BIG_BLIND * 18 && profile.preflopScore >= 78) raiseTo = maxTotal;
  } else {
    const increment = purpose === 'bluff'
      ? Math.max(BIG_BLIND * 2, potBeforeHero * 0.65, heroPaid * 1.25)
      : purpose === 'semi'
        ? Math.max(BIG_BLIND * 2, potBeforeHero * 0.55, heroPaid * 1.1)
        : Math.max(BIG_BLIND * 2, potBeforeHero * 0.5, heroPaid * 1.15);
    raiseTo = heroTotal + roundChips(increment);
    if (profile.spr < 1.3 && purpose === 'value') raiseTo = maxTotal;
  }
  raiseTo = Math.min(maxTotal, raiseTo);
  const behind = (((table.committedBySeat && table.committedBySeat[profile.seat]) || 0) + profile.stack) - raiseTo;
  if (behind > 0 && behind < Math.max(BIG_BLIND * 1.5, tableSettings.pot * 0.2)) raiseTo = maxTotal;
  return raiseTo;
}
function championResponseDecision(seat, { heroTotal, heroPaid, potBeforeHero, canRaise = true } = {}) {
  const profile = opponentHandProfile(seat);
  const style = championStyle();
  const alreadyPaid = (table.committedBySeat && table.committedBySeat[seat]) || 0;
  const maxTotal = alreadyPaid + profile.stack;
  const effectiveTotal = Math.min(heroTotal, maxTotal);
  const callAdditional = Math.max(0, effectiveTotal - alreadyPaid);
  const effectivePot = Math.max(1, tableSettings.pot - Math.max(0, heroTotal - effectiveTotal));
  const required = callAdditional > 0 ? callAdditional / (effectivePot + callAdditional) : 0;
  const activeCount = activeOpponentSeats().length;
  const makeRaise = (purpose) => {
    if (!canRaise) return null;
    const raiseTo = championRaiseTo(profile, { heroTotal, heroPaid, potBeforeHero, purpose });
    if (raiseTo <= heroTotal) return null;
    return { seat, action: 'raise', raiseTo, purpose, profile, required };
  };

  if (table.street === 0) {
    const raiseSizeBb = heroTotal / BIG_BLIND;
    const defendBase = { early: 54, middle: 50, cutoff: 45, button: 42, smallBlind: 46, bigBlind: 40 }[profile.position] ?? 48;
    const defendThreshold = defendBase - style.looseness * 0.7 +
      Math.max(0, raiseSizeBb - 2.5) * 4 + Math.max(0, activeCount - 2) * 2;
    const premium = profile.preflopScore >= 80 || (profile.pocketPair && profile.cards[0].rank >= 11);
    if (premium || profile.preflopScore >= 74) {
      const raise = makeRaise('value');
      if (raise && Math.random() < (premium ? 0.94 : 0.72)) return raise;
    }
    /* העלאה בחזרה כבלוף רק עם חוסם/יד שמשתפרת וממיקום מתאים. */
    if ((profile.suitedAce || profile.suitedConnector) && profile.preflopScore >= 42 &&
        (profile.late || profile.blind) && raiseSizeBb <= 3.5 &&
        Math.random() < style.bluff * 0.55) {
      const raise = makeRaise('bluff');
      if (raise) return raise;
    }
    if (profile.preflopScore >= defendThreshold) {
      return { seat, action: 'call', purpose: 'defend', profile, required };
    }
    return { seat, action: 'fold', purpose: 'fold', profile, required };
  }

  const equity = profile.equity ?? 0;
  const heroFraction = heroPaid / Math.max(1, potBeforeHero);
  /* טווח ההימור/ההעלאה של הלומד חזק מיד אקראית; ככל שהגודל גדול,
     הסיכוי האמיתי נמוך מהסיכוי מול אקראי. */
  const rangeDiscount = heroFraction >= 1.5 ? 0.23 : heroFraction >= 0.9 ? 0.16 : heroFraction >= 0.6 ? 0.1 : heroFraction >= 0.35 ? 0.07 : 0.04;
  let adjustedEquity = Math.max(0, equity - rangeDiscount - Math.max(0, activeCount - 1) * 0.025);
  /* תופס־בלוף מול גודל מקוטב מנצח בעיקר את הבלופים, לא 80% מהטווח:
     בלי התקרה הזו זוג בינוני היה משלם כל אובר־בט. */
  if (profile.category === 1 && profile.pairQuality <= 2 && heroFraction >= 0.9) {
    adjustedEquity = Math.min(adjustedEquity, heroFraction >= 1.5 ? 0.34 : 0.42);
  }
  const strongDraw = table.street < 3 && (profile.draw.flushOuts >= 7 ||
    profile.draw.straightOuts >= 8 || profile.draw.drawOuts >= 8);
  const futureMoney = Math.min(profile.stack - callAdditional, tableSession.heroStack);
  const impliedDiscount = strongDraw && futureMoney >= callAdditional * 2 ? 0.06
    : profile.draw.outs >= 6 && futureMoney >= callAdditional * 3 ? 0.035 : 0;

  if ((equity >= 0.72 && adjustedEquity >= 0.58) || equity >= 0.9 ||
      (profile.category >= 3 && equity >= 0.64 && adjustedEquity >= 0.52) ||
      (profile.pairQuality >= 3 && profile.spr < 1.5 && equity >= 0.62 && adjustedEquity >= 0.52)) {
    const raise = makeRaise('value');
    /* אלוף לא מעלה עם כל יד חזקה: חלק מהטווח החזק משווה ולוכד,
       אחרת ההשוואה שלו חלשה מדי והלומד יכול לבלף אותו בקלות. */
    let raiseChance = equity >= 0.88 ? 0.9 : equity >= 0.8 ? 0.65 : profile.category >= 3 ? 0.55 : 0.38;
    if (table.scenario.id === 'limped-calling-station') raiseChance += 0.15;
    if (table.scenario.id === 'aggressive') raiseChance += 0.05;
    if (raise && Math.random() < Math.min(0.95, raiseChance)) return raise;
    return { seat, action: 'call', purpose: 'value-call', profile, required, adjustedEquity };
  }
  if (strongDraw && heroFraction <= 0.75 && activeCount <= 2) {
    const raiseChance = 0.52 * style.aggression + (profile.late ? 0.08 : -0.05);
    if (Math.random() < Math.max(0.05, Math.min(0.82, raiseChance))) {
      const raise = makeRaise('semi');
      if (raise) return raise;
    }
  }
  if (table.street === 3 && equity <= 0.3 && profile.blockers && activeCount === 1 &&
      heroFraction <= 0.55 && Math.random() < style.bluff * 0.5) {
    const raise = makeRaise('bluff');
    if (raise) return raise;
  }
  /* הגנה מאוזנת: זוג בינוני ומעלה תופס בלופים במחיר סביר, משיכה
     משווה לפי מחיר וסיכויים מרומזים, ויד בלי כלום לא רודפת. */
  let margin = profile.late ? 0.015 : profile.blind ? 0.045 : 0.03;
  margin += Math.max(0, activeCount - 1) * 0.02;
  if (table.street === 3) margin += 0.015;
  if (required > 0.38) margin += 0.04; /* מחיר מקוטב דורש יד אמיתית, לא רק זוג בינוני */
  margin -= style.callBias;
  const bluffCatch = profile.pairQuality >= 2 && required <= 0.34 && adjustedEquity >= required - 0.05;
  if (adjustedEquity + impliedDiscount >= required + margin || bluffCatch ||
      (adjustedEquity >= 0.55 && required <= 0.42)) {
    return { seat, action: 'call', purpose: bluffCatch ? 'bluff-catch' : 'call', profile, required, adjustedEquity };
  }
  return { seat, action: 'fold', purpose: 'fold', profile, required, adjustedEquity };
}


function activeOpponentStackInfo(candidateSizing = 0) {
  const seats = activeOpponentSeats();
  return seats.map((seat) => {
    const stackBehind = tableSession ? stackForSeat(seat) : STARTING_STACK;
    const committed = (table.committedBySeat && table.committedBySeat[seat]) || 0;
    const callAdditional = Math.max(0, Math.min(stackBehind, candidateSizing - committed));
    return {
      seat, stackBehind, committed, maxTotal: committed + stackBehind,
      callAdditional,
      callShare: stackBehind > 0 ? callAdditional / stackBehind : 0,
      behindAfterCall: Math.max(0, stackBehind - callAdditional)
    };
  });
}
/* הקשר כספי אחד לכל פעולה, לא רק לבלוף: קופה, מחיר, הערימה שלך,
   ערימות היריבים הפעילים, ערימה אפקטיבית, SPR, כמה נשאר מאחור
   וכמה כסף עוד יכול לעבור ביד. כל המלצה — קיפול, צ׳ק, השוואה,
   ערך, ערך דק, פתיחה, העלאה בחזרה ובלוף — עוברת דרך החשבון הזה. */
function moneyContext(candidateSizing = 0) {
  const pot = Math.max(0, tableSettings.pot || 0);
  const bet = Math.max(0, tableSettings.bet || 0);
  const heroStack = tableSession ? tableSession.heroStack : STARTING_STACK;
  const heroCommitted = table && table.heroCommitted ? table.heroCommitted : 0;
  const heroMaxTotal = heroCommitted + heroStack;
  const opponents = activeOpponentStackInfo(candidateSizing);
  const opponentStacks = opponents.map((o) => o.stackBehind);
  const shortestOpponent = opponentStacks.length ? Math.min(...opponentStacks) : heroStack;
  const deepestOpponent = opponentStacks.length ? Math.max(...opponentStacks) : heroStack;
  const effectiveStack = Math.max(0, Math.min(heroStack, shortestOpponent));
  const spr = pot > 0 ? effectiveStack / pot : 0;
  const callAmount = bet > 0 ? Math.min(bet, heroStack) : 0;
  const callShare = heroStack > 0 ? callAmount / heroStack : 0;
  const heroBehindAfterCall = Math.max(0, heroStack - callAmount);
  const potAfterCall = Math.max(0, pot - Math.max(0, bet - callAmount) + callAmount);
  const bettor = table && table.bettorSeat
    ? opponents.find((o) => o.seat === table.bettorSeat) : null;
  const opponentBehind = bettor ? bettor.stackBehind : deepestOpponent;
  const futureMoney = Math.min(heroBehindAfterCall, opponentBehind);
  const sprAfterCall = potAfterCall > 0
    ? Math.min(heroBehindAfterCall, opponentBehind) / potAfterCall : 0;
  return {
    pot, bet, heroStack, heroCommitted, heroMaxTotal, opponents, opponentStacks,
    shortestOpponent, deepestOpponent, effectiveStack, spr,
    effectiveBigBlinds: effectiveStack / BIG_BLIND,
    callAmount, callShare, heroBehindAfterCall, potAfterCall,
    opponentBehind, futureMoney, sprAfterCall,
    streetsLeft: Math.max(0, 3 - (table ? table.street : 0)),
    allInCall: bet > 0 && callAmount >= heroStack && heroStack > 0,
    committedByCall: callShare >= 0.4 ||
      (bet > 0 && heroBehindAfterCall > 0 && heroBehindAfterCall <= potAfterCall * 0.35)
  };
}
function moneyContextText(money = moneyContext()) {
  const opponentText = money.opponentStacks.length
    ? money.opponentStacks.join('/') : String(money.heroStack);
  return `קופה ${money.pot}, הערימה שלך ${money.heroStack}, ערימות יריבים פעילים ${opponentText}, ` +
    `ערימה אפקטיבית ${money.effectiveStack} ו־SPR כ־${money.spr.toFixed(1)}`;
}
/* מחיר משוער־ערימות להשוואה/קיפול: המחיר המיידי מהקופה הוא רק
   ההתחלה. השוואה שמחייבת חלק גדול מהערימה או משאירה מאחור סכום
   קטן יחסית לקופה דורשת סיכוי גבוה יותר, כי ההחלטות הבאות כבר
   כמעט כפויות. מנגד, משיכה עם כסף עתידי אמיתי מאחור (שלך ושל
   היריב) מקבלת הנחת סיכויים מרומזים קטנה — ורק אם באמת נשאר
   כסף לזכות בו ברחובות הבאים. */
function stackAdjustedRequired(required, money, analysis) {
  if (!money.bet || money.callAmount <= 0) {
    return { adjusted: required, commitmentPremium: 0, impliedDiscount: 0 };
  }
  let commitmentPremium = money.callShare >= 0.65 ? 0.06
    : money.callShare >= 0.4 ? 0.035
    : money.callShare >= 0.25 ? 0.015 : 0;
  if (money.streetsLeft > 0 && money.heroBehindAfterCall > 0 &&
      money.heroBehindAfterCall <= money.potAfterCall * 0.35) commitmentPremium += 0.025;
  if (money.sprAfterCall >= 6 && analysis && analysis.category === 1 && money.bet >= money.pot * 0.6) {
    commitmentPremium += 0.01; /* סיכויים מרומזים הפוכים: זוג בינוני עמוק יכול להפסיד קופה גדולה */
  }
  let impliedDiscount = 0;
  const outs = analysis && analysis.draw ? analysis.draw.outs : 0;
  if (money.streetsLeft > 0 && outs >= 5 && money.futureMoney >= money.callAmount * 2) {
    impliedDiscount = Math.min(0.035,
      outs / 400 + Math.min(0.02, money.futureMoney / Math.max(1, money.callAmount * 12) * 0.01));
  }
  return {
    adjusted: Math.max(0, Math.min(0.95, required + commitmentPremium - impliedDiscount)),
    commitmentPremium, impliedDiscount
  };
}
function bluffStackAdjustment(sizing) {
  const heroStack = tableSession ? tableSession.heroStack : STARTING_STACK;
  const opponents = activeOpponentStackInfo(sizing);
  const pot = Math.max(1, tableSettings.pot);
  const risk = Math.max(0, sizing - (table.heroCommitted || 0));
  const shortestOpponent = opponents.length ? Math.min(...opponents.map((o) => o.stackBehind)) : heroStack;
  const effectiveStack = Math.max(0, Math.min(heroStack, shortestOpponent));
  const spr = effectiveStack / pot;
  const callShares = opponents.map((o) => o.callShare);
  const minCallShare = callShares.length ? Math.min(...callShares) : 0;
  const maxCallShare = callShares.length ? Math.max(...callShares) : 0;
  let adjustment = 0;
  /* ערימה קצרה יחסית לקופה = יריב מחויב לקופה וקורא רחב יותר.
     לכן אותו גודל בלוף מקפל פחות כשSPR נמוך או כשההשוואה היא אול־אין. */
  if (spr < 1) adjustment -= 0.07;
  else if (spr < 2) adjustment -= 0.04;
  else if (spr > 10) adjustment -= 0.01;
  if (opponents.some((o) => o.stackBehind > 0 && o.callAdditional >= o.stackBehind)) adjustment -= 0.07;
  else if (maxCallShare >= 0.65) adjustment -= 0.04;
  else if (opponents.length && minCallShare >= 0.15 && maxCallShare <= 0.65) adjustment += Math.min(0.04, (minCallShare - 0.15) * 0.4);
  if (opponents.length && maxCallShare < 0.12) adjustment -= (0.12 - maxCallShare) * 0.33;
  if (heroStack > 0 && risk >= heroStack) {
    adjustment += minCallShare >= 0.3 ? 0.03 : maxCallShare < 0.15 ? -0.03 : 0;
  }
  /* מחיר ההשוואה של היריב: אם הוא צריך רק סיכוי קטן כדי להשוות
     (למשל ערימה קצרה מול קופה גדולה), הוא מקפל פחות. אם המחיר
     דורש סיכוי גבוה, אותו גודל מקפל יותר. */
  const representativeCall = opponents.length ? Math.max(...opponents.map((o) => o.callAdditional)) : 0;
  const opponentRequiredEquity = representativeCall > 0
    ? representativeCall / Math.max(1, pot + risk + representativeCall) : 0;
  if (representativeCall > 0) {
    adjustment += Math.max(-0.06, Math.min(0.04, (opponentRequiredEquity - 0.3) * 0.22));
  }
  return {
    adjustment: Math.max(-0.16, Math.min(0.07, adjustment)),
    heroStack, opponents, effectiveStack, spr, risk, minCallShare, maxCallShare, opponentRequiredEquity
  };
}

function bluffAssessment(candidateSizing = 0) {
  const scenario = table.scenario || TABLE_SCENARIOS[0];
  const board = visibleBoard();
  const late = ['button', 'cutoff'].includes(tableSettings.position);
  const opponents = activeOpponentSeats().length;
  const suitCounts = SUITS.map((suit) => board.filter((card) => card.suit === suit).length);
  const maxSuit = board.length ? Math.max(...suitCounts) : 0;
  const pairedBoard = board.length > 1 && new Set(board.map((card) => card.rank)).size < board.length;
  const latest = board[board.length - 1];
  const scareCard = Boolean(latest && (latest.rank >= 13 || maxSuit >= 3 || pairedBoard));
  const dryBoard = board.length >= 3 && maxSuit <= 2 && !pairedBoard;
  const flushBlocker = board.length >= 3 && SUITS.some((suit) =>
    board.filter((card) => card.suit === suit).length >= 3 &&
    table.hero.some((card) => card.rank === 14 && card.suit === suit));
  const highBlocker = table.hero.some((card) => card.rank >= 13);
  let estimatedFoldEquity = scenario.foldEquity;
  if (late) estimatedFoldEquity += 0.05;
  if (table.actionContext && table.actionContext.kind === 'checkedToHero') estimatedFoldEquity += 0.03;
  if (table.actionContext && table.actionContext.kind === 'foldedToHero') estimatedFoldEquity += 0.02;
  if (scareCard && table.street >= 2) estimatedFoldEquity += 0.05;
  if (flushBlocker || highBlocker) estimatedFoldEquity += 0.03;
  estimatedFoldEquity -= Math.max(0, opponents - 1) * 0.09;
  if (tableSettings.bet > 0 && table.street > 0) estimatedFoldEquity -= 0.08;
  const sizing = candidateSizing || roundChips(Math.max(BIG_BLIND, tableSettings.pot * 0.62));
  /* סיכוי הקיפול תלוי בגודל: הימור גדול מקפל יותר, אבל גם מסכן יותר
     ולכן הסיכוי הנדרש עולה מהר יותר. בלי זה אותו אחוז שימש לכל גודל. */
  if (tableSettings.pot > 0) {
    const ratio = sizing / tableSettings.pot;
    estimatedFoldEquity += table.street > 0
      ? Math.max(-0.05, Math.min(0.06, (ratio - 0.5) * 0.09))
      : Math.max(-0.03, Math.min(0.05, (ratio - 1) * 0.04));
  }
  const stackInfo = bluffStackAdjustment(sizing);
  estimatedFoldEquity += stackInfo.adjustment;
  estimatedFoldEquity = Math.max(0.05, Math.min(0.7, estimatedFoldEquity));
  const risk = Math.max(0, sizing - (table.heroCommitted || 0));
  const neededFoldEquity = risk / Math.max(1, tableSettings.pot + risk);
  const blockers = [];
  if (flushBlocker) blockers.push('יש לך חוסם לצבע החזק ביותר');
  else if (highBlocker) blockers.push('קלף גבוה ביד חוסם חלק מהידיים החזקות');
  return {
    scenario, late, opponents, dryBoard, scareCard, flushBlocker, highBlocker, blockers,
    estimatedFoldEquity, neededFoldEquity, sizing, stackInfo,
    goodSpot: scenario.bluffFriendly && opponents <= 2 &&
      estimatedFoldEquity >= neededFoldEquity + 0.08,
    badSpot: !scenario.bluffFriendly || opponents >= 3 ||
      estimatedFoldEquity < neededFoldEquity
  };
}
function bluffVerdict(kind, reason, assessment, sizingPlan = null) {
  const labels = {
    bluff: 'העלאת בלוף: שיקפלו',
    semi: 'חצי־בלוף: שיקפלו או תשתפר',
    steal: 'העלאת בלוף: שיקפלו את הבליינדים',
    squeeze: 'העלאת בלוף: שיקפלו הלימפרים',
    value: 'העלאת ערך: שישוו',
    thin: 'ערך דק: שישוו, וקיפול גם טוב',
    no: 'בלוף: לא כאן',
    none: 'בלוף: לא רלוונטי'
  };
  return {
    kind,
    label: labels[kind] || labels.none,
    reason,
    estimatedFoldEquity: sizingPlan ? sizingPlan.estimatedFoldEquity : assessment ? assessment.estimatedFoldEquity : 0,
    neededFoldEquity: sizingPlan ? sizingPlan.neededFoldEquity : assessment ? assessment.neededFoldEquity : 0,
    sizingPlan
  };
}

/* גודל בלוף לפי קופה וערימות, לא שבר קבוע מהקופה:
   בודקים כמה גדלים חוקיים ובוחרים את זה עם הערך הצפוי הטוב ביותר
   אחרי סיכון: קיפול משוער מול קיפול נדרש, סיכוי אם נקראים, כמה
   מהערימה שלך נכנס, כמה נשאר מאחור, וכמה היריב צריך להשוות מתוך
   הערימה שלו. גודל מעבר למה שהיריב יכול להשוות לא מוסיף לחץ, וגודל
   שמשאיר מאחור סכום זעיר מוענש לטובת גודל קטן יותר או אול־אין. */
function bluffSizingPlan(kind, equityWhenCalled = 0) {
  const pot = Math.max(1, tableSettings.pot);
  const currentBet = table.currentBet || 0;
  const heroCommitted = table.heroCommitted || 0;
  const heroStack = tableSession ? tableSession.heroStack : STARTING_STACK;
  const heroMaxTotal = heroCommitted + heroStack;
  const opponentInfo = activeOpponentStackInfo(0);
  const maxOpponentTotal = opponentInfo.length ? Math.max(...opponentInfo.map((o) => o.maxTotal)) : heroMaxTotal;
  const usefulMaxTotal = Math.max(0, Math.min(heroMaxTotal, maxOpponentTotal));
  const equity = Math.max(0, Math.min(0.8, equityWhenCalled || 0));
  let raw;
  if (kind === 'steal') raw = [8, 10, 12, 14];
  else if (kind === 'squeeze') raw = [Math.max(12, pot * 0.8), pot * 0.95, pot * 1.1, pot * 1.25, currentBet * 4];
  else if (kind === 'semi' && tableSettings.bet === 0) raw = [pot * 0.4, pot * 0.5, pot * 0.62, pot * 0.75];
  else if (kind === 'bluff' && tableSettings.bet === 0) {
    raw = table.street === 3 ? [pot * 0.55, pot * 0.75, pot * 0.9, pot * 1.1]
      : [pot * 0.5, pot * 0.62, pot * 0.75, pot * 0.9];
  } else raw = [currentBet * 2.2, currentBet * 2.6, currentBet * 3, pot * 0.72];
  /* מועמדי אול־אין רק כשהערימה קצרה יחסית לקופה או כשהגודל הרגיל
     כבר קרוב אליה; לא דוחפים כל הערימה רק כי היא קיימת. */
  if (usefulMaxTotal > currentBet && (heroStack <= pot * 1.6 || usefulMaxTotal <= pot * 1.25)) {
    raw.push(usefulMaxTotal);
  }
  const minTotal = currentBet > 0 ? currentBet + BIG_BLIND : BIG_BLIND;
  const normalize = (value) => {
    let total = table.street === 0 ? Math.round(value) : roundChips(value);
    total = Math.min(total, usefulMaxTotal);
    if (total < minTotal && usefulMaxTotal >= minTotal) total = minTotal;
    return total;
  };
  const candidates = [...new Set(raw.map(normalize).filter((total) => total > currentBet))].sort((a, b) => a - b);
  const requiredMargin = kind === 'semi' || kind === 'steal' ? 0.02
    : kind === 'squeeze' ? 0.05 : table.street === 3 ? 0.08 : 0.1;
  const evaluated = candidates.map((sizing) => {
    const assessment = bluffAssessment(sizing);
    const risk = Math.max(0, sizing - heroCommitted);
    const callers = activeOpponentStackInfo(sizing);
    const representativeCaller = callers.reduce((best, o) =>
      !best || o.callAdditional > best.callAdditional ? o : best, null);
    const opponentCall = representativeCaller ? representativeCaller.callAdditional : 0;
    const finalPotIfCalled = pot + risk + opponentCall;
    /* גודל גדול יותר נקרא על ידי טווח חזק יותר, ולכן הסיכוי אם
       נקראים יורד עם הגודל. בלי זה המודל תמיד מעדיף העלאה ענקית. */
    const equityAdjusted = Math.max(0, equity - Math.max(0, risk / pot - 0.45) * 0.12);
    const ev = assessment.estimatedFoldEquity * pot +
      (1 - assessment.estimatedFoldEquity) * (equityAdjusted * finalPotIfCalled - risk);
    const heroBehindAfter = Math.max(0, heroStack - risk);
    const riskShare = heroStack > 0 ? risk / heroStack : 1;
    const sprBefore = assessment.stackInfo.spr;
    let penalty = risk * 0.035;
    const commitmentLimit = kind === 'semi' ? 0.7 : 0.55;
    if (riskShare > commitmentLimit && sprBefore > 1.5) {
      penalty += (riskShare - commitmentLimit) * pot * 0.35;
    }
    if (heroBehindAfter > 0 && heroBehindAfter < Math.max(BIG_BLIND * 1.5, pot * 0.25) && table.street < 3) {
      penalty += pot * 0.04;
    }
    if (representativeCaller && representativeCaller.behindAfterCall > 0 &&
        representativeCaller.behindAfterCall < pot * 0.2) penalty += pot * 0.015;
    const allIn = heroStack > 0 && risk >= heroStack;
    if (allIn && kind === 'bluff' && assessment.estimatedFoldEquity < assessment.neededFoldEquity + 0.14) {
      penalty += pot * 0.08;
    }
    if (allIn && kind === 'semi' && equity < 0.3) penalty += pot * 0.04;
    const margin = assessment.estimatedFoldEquity - assessment.neededFoldEquity;
    const viable = risk > 0 && ev > 0 &&
      (margin >= requiredMargin || (kind === 'semi' && margin >= -0.05 && ev > pot * 0.05)) &&
      !(allIn && kind === 'bluff' && margin < 0.12 && sprBefore > 1.5);
    return {
      kind, sizing, risk, pot, potFraction: risk / pot,
      heroStack, heroBehindAfter, riskShare,
      effectiveStack: assessment.stackInfo.effectiveStack,
      sprBefore,
      opponentStacks: callers.map((o) => o.stackBehind),
      opponentCall,
      opponentCallShare: representativeCaller ? representativeCaller.callShare : 0,
      opponentBehindAfterCall: representativeCaller ? representativeCaller.behindAfterCall : 0,
      neededFoldEquity: assessment.neededFoldEquity,
      estimatedFoldEquity: assessment.estimatedFoldEquity,
      margin, equityWhenCalled: equity, equityAdjusted, ev, score: ev - penalty,
      allIn, viable, assessment
    };
  });
  const viableCandidates = evaluated.filter((c) => c.viable);
  const pool = viableCandidates.length ? viableCandidates : evaluated;
  const chosen = pool.reduce((best, c) => !best || c.score > best.score ? c : best, null);
  if (!chosen) {
    return {
      kind, sizing: 0, risk: 0, pot, potFraction: 0, heroStack,
      heroBehindAfter: heroStack, riskShare: 0, effectiveStack: 0, sprBefore: 0,
      opponentStacks: opponentInfo.map((o) => o.stackBehind), opponentCall: 0,
      opponentCallShare: 0, opponentBehindAfterCall: 0,
      neededFoldEquity: 1, estimatedFoldEquity: 0, margin: -1,
      equityWhenCalled: equity, ev: -Infinity, score: -Infinity,
      allIn: false, viable: false, candidates: [],
      shortText: 'אין גודל בלוף חוקי מול הערימות',
      explanation: 'אין גודל בלוף חוקי שמפעיל לחץ: הערימה שלך או של היריבים קצרה מדי להעלאה מעל ההימור הנוכחי.'
    };
  }
  const pct = (value) => Math.round(value * 100);
  const smaller = evaluated.filter((c) => c.sizing < chosen.sizing).pop();
  const larger = evaluated.find((c) => c.sizing > chosen.sizing);
  const comparison = chosen.allIn
    ? 'הערימה קצרה יחסית לקופה, ולכן אול־אין הוא הגודל שמפעיל לחץ בלי להשאיר מאחור סכום חסר משמעות'
    : smaller && !smaller.viable
      ? 'גודל קטן יותר לא מקפל מספיק לפי ההערכה'
      : larger
        ? 'גודל גדול יותר מסכן יותר בלי תוספת קיפולים שמצדיקה אותו'
        : smaller
          ? 'גודל קטן יותר אפשרי, אבל הגודל הזה לוחץ יותר בלי לסכן חלק גדול מהערימה'
          : 'זה הגודל הקטן ביותר שעדיין מפעיל לחץ מספיק';
  chosen.candidates = evaluated.map(({ sizing, risk, neededFoldEquity, estimatedFoldEquity, ev, viable }) =>
    ({ sizing, risk, neededFoldEquity, estimatedFoldEquity, ev, viable }));
  chosen.shortText = table.street === 0
    ? `בלוף ל־${chosen.sizing} · ${(chosen.sizing / BIG_BLIND).toFixed(1)} בליינדים · נשאר לך ${chosen.heroBehindAfter}`
    : `בלוף ${chosen.risk} · ${pct(chosen.potFraction)}% קופה · נשאר לך ${chosen.heroBehindAfter}`;
  chosen.explanation =
    `גודל הבלוף נבחר לפי קופה וערימות: מסכנים ${chosen.risk} צ׳יפים ` +
    (table.street === 0
      ? `(העלאה ל־${chosen.sizing}, ${(chosen.sizing / BIG_BLIND).toFixed(1)} בליינדים גדולים, ${pct(chosen.riskShare)}% מהערימה שלך ${heroStack}), `
      : `(${pct(chosen.potFraction)}% מהקופה ${pot}, ${pct(chosen.riskShare)}% מהערימה שלך ${heroStack}), `) +
    `ונשאר לך ${chosen.heroBehindAfter} מאחור. הערימה האפקטיבית היא ${chosen.effectiveStack} ` +
    `(SPR כ־${chosen.sprBefore.toFixed(1)}); היריב שצריך להשוות הכי הרבה משווה ${chosen.opponentCall} ` +
    `(${pct(chosen.opponentCallShare)}% מהערימה שלו) ונשאר לו ${chosen.opponentBehindAfterCall}. ` +
    `לכן צריך כ־${pct(chosen.neededFoldEquity)}% קיפולים וההערכה היא כ־${pct(chosen.estimatedFoldEquity)}%. ${comparison}.`;
  return chosen;
}

/* גודל לכל פעולה תוקפנית שאינה בלוף טהור — פתיחה, לחץ בערך דק,
   העלאה בחזרה, הימור ערך והעלאת ערך — נבחר באותה שיטה כמו בלוף:
   בודקים גדלים חוקיים לפי הקופה והערימות ובוחרים את הטוב ביותר
   אחרי סיכון. החשבון כולל כמה מסכנים מהערימה שלך, כמה נשאר לך,
   כמה היריב צריך להשוות מתוך הערימה שלו, סיכוי שהוא ישווה בגודל
   הזה, הסיכוי שלך מול טווח ההשוואה שמתחזק ככל שהגודל גדל, ו־SPR
   שיישאר אחרי השוואה. לא מהמרים מעבר למה שיריב יכול להשוות, לא
   מנפחים גודל רק כי הערימה עמוקה, ועם ערימה קצרה יחסית לקופה
   אול־אין יכול להיות הגודל הנכון במקום להשאיר מאחור סכום זעיר. */
function valueSizingPlan(kind, equityWhenCalled = 0.55) {
  const money = moneyContext();
  const pot = Math.max(1, money.pot);
  const currentBet = table.currentBet || 0;
  const heroStack = money.heroStack;
  const heroCommitted = money.heroCommitted;
  const heroMaxTotal = money.heroMaxTotal;
  const opponentInfo = activeOpponentStackInfo(0);
  const maxOpponentTotal = opponentInfo.length
    ? Math.max(...opponentInfo.map((o) => o.maxTotal)) : heroMaxTotal;
  const usefulMaxTotal = Math.max(0, Math.min(heroMaxTotal, maxOpponentTotal));
  const equity = Math.max(0.05, Math.min(0.97, equityWhenCalled || 0.55));
  const scenario = table.scenario || TABLE_SCENARIOS[0];
  const limpers = table.actionContext && table.actionContext.kind === 'limped'
    ? Math.max(0, Math.round((pot - SMALL_BLIND - BIG_BLIND) / BIG_BLIND)) : 0;
  let raw;
  let preferred;
  if (kind === 'open' || (kind === 'thin' && table.street === 0)) {
    preferred = BIG_BLIND * 2.5 + limpers * BIG_BLIND;
    raw = [preferred - BIG_BLIND, preferred, preferred + BIG_BLIND, preferred + BIG_BLIND * 1.5];
  } else if (kind === 'premium') {
    preferred = currentBet > BIG_BLIND ? currentBet * 3 : BIG_BLIND * 3 + limpers * BIG_BLIND;
    raw = [preferred * 0.85, preferred, preferred * 1.18, preferred * 1.4];
  } else if (kind === 'threeBet') {
    const inPosition = ['button', 'cutoff'].includes(tableSettings.position);
    preferred = currentBet * (inPosition ? 3 : 3.5);
    raw = [currentBet * 2.4, currentBet * 2.8, preferred, currentBet * 3.8];
  } else if (currentBet > 0) {
    preferred = Math.max(currentBet * 2.6, pot * (equity >= 0.75 ? 0.8 : 0.65));
    raw = [currentBet * 2.2, currentBet * 2.6, currentBet * 3, pot * 0.85];
  } else {
    /* ערך: לוח רטוב ויד חזקה מצדיקים יותר כדי לגבות ממשיכות;
       לוח יבש וערך דק צריכים מחיר שיד חלשה עוד תשווה. כמה
       משווים אפשריים ומיקום מאוחר מאפשרים מעט יותר; רחוב אחרון
       אין כסף עתידי, אז לא משאירים ערך על השולחן. */
    const board = visibleBoard();
    const suitMax = board.length ? Math.max(...SUITS.map((suit) => board.filter((c) => c.suit === suit).length)) : 0;
    const paired = board.length > 1 && new Set(board.map((c) => c.rank)).size < board.length;
    const wet = suitMax >= 3 || (board.length >= 3 && board.filter((c) => c.rank >= 10).length >= 2 && !paired);
    const latePosition = ['button', 'cutoff'].includes(tableSettings.position);
    const preferredFraction = (kind === 'thin' ? 0.38 : equity >= 0.78 ? 0.7 : equity >= 0.66 ? 0.56 : 0.46) +
      (scenario.id === 'limped-calling-station' ? 0.1 : scenario.id === 'strong-range' ? -0.06 : 0) +
      (wet && kind !== 'thin' ? 0.08 : !wet && board.length >= 3 ? -0.05 : 0) +
      (opponentInfo.length >= 3 && kind !== 'thin' ? 0.04 : 0) +
      (latePosition ? 0.02 : -0.02) +
      (table.street === 3 ? 0.05 : money.spr > 6 && kind === 'thin' ? -0.04 : 0);
    preferred = pot * preferredFraction;
    raw = [pot * 0.33, pot * 0.5, pot * 0.66, pot * 0.8, pot];
  }
  if (usefulMaxTotal > currentBet &&
      (heroStack <= pot * 1.5 || usefulMaxTotal <= pot * 1.25 ||
       (equity >= 0.78 && money.spr < 2.5))) {
    raw.push(usefulMaxTotal);
  }
  const minTotal = currentBet > 0 ? currentBet + BIG_BLIND : BIG_BLIND;
  const normalize = (value) => {
    let total = table.street === 0 ? Math.round(value) : roundChips(value);
    total = Math.min(total, usefulMaxTotal);
    if (total < minTotal && usefulMaxTotal >= minTotal) total = minTotal;
    return total;
  };
  const candidates = [...new Set(raw.map(normalize).filter((total) => total > currentBet))]
    .sort((a, b) => a - b);
  const baseCallProbability = Math.max(0.18, Math.min(0.82, 1 - scenario.foldEquity));
  const evaluated = candidates.map((sizing) => {
    const risk = Math.max(0, sizing - heroCommitted);
    const callers = activeOpponentStackInfo(sizing);
    const representativeCaller = callers.reduce((best, o) =>
      !best || o.callAdditional > best.callAdditional ? o : best, null);
    const opponentCall = representativeCaller ? representativeCaller.callAdditional : 0;
    const opponentCallShare = representativeCaller ? representativeCaller.callShare : 0;
    const heroBehindAfter = Math.max(0, heroStack - risk);
    const riskShare = heroStack > 0 ? risk / heroStack : 1;
    const finalPotIfCalled = pot + risk + opponentCall;
    const sprAfterCall = finalPotIfCalled > 0
      ? Math.min(heroBehindAfter, representativeCaller ? representativeCaller.behindAfterCall : heroBehindAfter) /
        finalPotIfCalled : 0;
    let callProbability = baseCallProbability;
    if (table.street === 0) callProbability -= Math.max(0, sizing / BIG_BLIND - 2.5) * 0.055;
    else callProbability -= Math.max(0, risk / pot - 0.45) * 0.3;
    if (opponentCallShare >= 0.65) callProbability -= 0.14;
    else if (opponentCallShare >= 0.4) callProbability -= 0.07;
    else if (opponentCallShare > 0 && opponentCallShare < 0.1) callProbability += 0.04;
    if (callers.length >= 3) callProbability += kind === 'thin' ? 0.03 : 0.08;
    if (scenario.id === 'limped-calling-station') callProbability += 0.1;
    if (scenario.id === 'strong-range') callProbability -= 0.06;
    callProbability = Math.max(0.06, Math.min(0.9, callProbability));
    const equityAdjusted = Math.max(0.03, equity -
      Math.max(0, risk / pot - 0.45) * 0.07 - (kind === 'thin' ? 0.025 : 0));
    const ev = (1 - callProbability) * pot +
      callProbability * (equityAdjusted * finalPotIfCalled - risk);
    let penalty = Math.abs(sizing - preferred) * 0.3;
    const commitmentLimit = kind === 'thin' ? 0.35 : kind === 'premium' ? 0.8 : 0.55;
    if (riskShare > commitmentLimit && money.spr > 1.5) {
      penalty += (riskShare - commitmentLimit) * pot * 0.4;
    }
    if (heroBehindAfter > 0 && heroBehindAfter < Math.max(BIG_BLIND * 1.5, pot * 0.25) &&
        table.street < 3) penalty += pot * 0.04;
    if (kind === 'thin' && sprAfterCall < 1.2 && table.street < 3) penalty += pot * 0.035;
    if (equity >= 0.75 && sprAfterCall > 4 && table.street < 3) penalty += pot * 0.02;
    const allIn = heroStack > 0 && risk >= heroStack;
    return {
      kind, sizing, risk, pot, potFraction: risk / pot, heroStack,
      heroBehindAfter, riskShare, effectiveStack: money.effectiveStack,
      sprBefore: money.spr, sprAfterCall,
      opponentStacks: callers.map((o) => o.stackBehind), opponentCall,
      opponentCallShare,
      opponentBehindAfterCall: representativeCaller ? representativeCaller.behindAfterCall : 0,
      callProbability, equityWhenCalled: equity, equityAdjusted, ev,
      score: ev - penalty, allIn, viable: risk > 0
    };
  });
  const chosen = evaluated.reduce((best, c) => !best || c.score > best.score ? c : best, null);
  if (!chosen) {
    return {
      kind, sizing: 0, risk: 0, pot, potFraction: 0, heroStack,
      heroBehindAfter: heroStack, riskShare: 0, effectiveStack: money.effectiveStack,
      sprBefore: money.spr, sprAfterCall: money.spr, opponentStacks: money.opponentStacks,
      opponentCall: 0, opponentCallShare: 0, opponentBehindAfterCall: 0,
      callProbability: 0, equityWhenCalled: equity, ev: -Infinity, score: -Infinity,
      allIn: false, viable: false, candidates: [],
      shortText: 'אין גודל חוקי מול הערימות',
      explanation: `אין גודל חוקי שמפעיל לחץ: ${moneyContextText(money)}.`
    };
  }
  const pct = (value) => Math.round(value * 100);
  const smaller = evaluated.filter((c) => c.sizing < chosen.sizing).pop();
  const larger = evaluated.find((c) => c.sizing > chosen.sizing);
  const comparison = chosen.allIn
    ? 'הערימה קצרה יחסית לקופה, ולכן אול־אין מנצל את כל הלחץ בלי להשאיר מאחור סכום חסר משמעות'
    : smaller && larger
      ? 'קטן יותר נותן מחיר זול מדי לידיים חלשות ומשיכות, וגדול יותר מבריח יותר ידיים חלשות ומסכן חלק גדול יותר מהערימה'
      : larger
        ? 'גדול יותר מבריח יותר ידיים חלשות ומסכן יותר בלי עוד השוואות שמצדיקות אותו'
        : smaller
          ? 'קטן יותר משאיר מחיר זול מדי מול הקופה והערימות שנשארות מאחור'
          : 'זה הגודל שמאזן בין הקופה, הערימה שלך ומה שהיריב יכול להשוות';
  chosen.candidates = evaluated.map(({ sizing, risk, callProbability, ev, viable }) =>
    ({ sizing, risk, callProbability, ev, viable }));
  chosen.shortText = table.street === 0
    ? `ל־${chosen.sizing} · ${(chosen.sizing / BIG_BLIND).toFixed(1)} בליינדים · נשאר לך ${chosen.heroBehindAfter}`
    : `${chosen.risk} · ${pct(chosen.potFraction)}% קופה · נשאר לך ${chosen.heroBehindAfter}`;
  chosen.explanation =
    `גודל הפעולה נבחר לפי קופה וערימות: מסכנים ${chosen.risk} צ׳יפים ` +
    (table.street === 0
      ? `(סך הכול ל־${chosen.sizing}, ${(chosen.sizing / BIG_BLIND).toFixed(1)} בליינדים גדולים, ${pct(chosen.riskShare)}% מהערימה שלך ${heroStack}), `
      : `(${pct(chosen.potFraction)}% מהקופה ${pot}, ${pct(chosen.riskShare)}% מהערימה שלך ${heroStack}), `) +
    `ונשאר לך ${chosen.heroBehindAfter} מאחור. הערימה האפקטיבית היא ${chosen.effectiveStack} ` +
    `(SPR כ־${chosen.sprBefore.toFixed(1)}); היריב שצריך להשוות הכי הרבה משווה ${chosen.opponentCall} ` +
    `(${pct(chosen.opponentCallShare)}% מהערימה שלו) ונשאר לו ${chosen.opponentBehindAfterCall}, ` +
    `ואם ישווה ה־SPR יהיה כ־${chosen.sprAfterCall.toFixed(1)}. ${comparison}.`;
  return chosen;
}

function opponentBluffAssessment(required = 0) {
  const context = table.actionContext || { kind: '' };
  const facingAggression = tableSettings.bet > 0 &&
    (context.kind === 'raised' || context.kind === 'betIntoHero');
  if (!facingAggression) {
    return {
      kind: 'none', label: 'מבלפים אותך? אין הימור להשוות', shortLabel: 'אין הימור מולך',
      probability: 0, signals: [], counterSignals: [], equityAdjustment: 0,
      response: 'אין כרגע הימור או העלאה מולך, ולכן אין בלוף של יריב לזהות.',
      reason: 'אין הימור מולך, ולכן אין כרגע בלוף של יריב לזהות.'
    };
  }

  const scenario = table.scenario || TABLE_SCENARIOS[0];
  const board = visibleBoard();
  const opponents = activeOpponentSeats().length;
  const bettorSeat = table.bettorSeat;
  const bettorPosition = bettorSeat ? positionForSeat(bettorSeat) : '';
  const heroPosition = tableSettings.position;
  const potBeforeBet = Math.max(1, tableSettings.pot - tableSettings.bet);
  const sizingRatio = tableSettings.bet / potBeforeBet;
  const signals = [];
  const counterSignals = [];

  /* נקודת פתיחה לפי התנהגות היריבים במצב, לא לפי הקלפים הסגורים שלהם.
     זו הערכת חלק הבלופים בטווח שמהמר כך, לא ידיעה ודאית. */
  let probability = {
    aggressive: 0.3,
    'strong-range': 0.16,
    'limped-calling-station': 0.08,
    'capped-weak': 0.22,
    'no-raise-passive': 0.18,
    'folded-to-hero': 0.24
  }[scenario.id] ?? 0.22;
  if (scenario.id === 'aggressive') signals.push('האלוף תוקפן ומאוזן, ולכן הטווח שלו כולל גם בלופים נבחרים');
  if (scenario.id === 'strong-range') counterSignals.push('המצב מייצג טווח חזק והימורים גדולים');
  if (scenario.id === 'limped-calling-station') counterSignals.push('שחקן פסיבי שמהמר בדרך כלל מחזיק ערך');
  if (scenario.id === 'capped-weak') signals.push('הטווח שנראה עד כאן מוגבל וחלש יחסית');

  if (['button', 'cutoff'].includes(bettorPosition)) {
    probability += 0.07;
    signals.push(`המהמר מה${POSITION_LABELS[bettorPosition]}, מיקום שגונב ומבלף יותר`);
  } else if (bettorPosition === 'smallBlind') {
    probability += 0.03;
    signals.push('המהמר מהבליינד הקטן יכול ללחוץ על הבליינד הגדול');
  } else if (bettorPosition === 'early') {
    probability -= 0.07;
    counterSignals.push('העלאה/הימור ממיקום מוקדם מייצגים בדרך כלל טווח חזק יותר');
  } else if (bettorPosition === 'bigBlind') {
    probability -= 0.04;
    counterSignals.push('המהמר מהבליינד הגדול פועל בלי יתרון מיקום');
  }
  if (['smallBlind', 'bigBlind'].includes(heroPosition) && ['button', 'cutoff'].includes(bettorPosition)) {
    probability += 0.03;
    signals.push('אתה בבליינד והמהמר מדבר אחריך, ולכן קל לו ללחוץ עליך');
  }

  if (sizingRatio >= 0.9) {
    probability += 0.08;
    signals.push('הגודל גדול ומקוטב: הרבה ערך חזק, אבל גם מקום לבלופים');
  } else if (sizingRatio >= 0.65) {
    probability += 0.05;
    signals.push('ההימור גדול יחסית לקופה ויכול לכלול בלופים');
  } else if (sizingRatio <= 0.3) {
    if (scenario.id === 'aggressive') {
      probability += 0.03;
      signals.push('הימור קטן משחקן תוקפני יכול להיות ניסיון גניבה זול');
    } else {
      probability -= 0.06;
      counterSignals.push('הימור קטן משחקן לא־תוקפני הוא לעיתים קרובות ערך/חסימה');
    }
  }

  if (opponents >= 3) {
    probability -= 0.12;
    counterSignals.push('מול כמה יריבים מבלפים הרבה פחות');
  } else if (opponents === 2) {
    probability -= 0.05;
    counterSignals.push('עוד יריב פעיל מצמצם את הבלופים');
  }

  if (board.length >= 3) {
    const suitMax = Math.max(...SUITS.map((suit) => board.filter((card) => card.suit === suit).length));
    const paired = new Set(board.map((card) => card.rank)).size < board.length;
    const ranks = [...new Set(board.map((card) => card.rank))].sort((a, b) => a - b);
    const connected = ranks.length >= 3 && ranks[ranks.length - 1] - ranks[0] <= 4;
    const latest = board[board.length - 1];
    if (table.street === 3 && suitMax <= 2 && !paired && !connected) {
      probability += 0.08;
      signals.push('בריבר המשיכות הברורות החמיצו, וליריב נשארו ידיים בלי ערך להצגה');
    } else if (table.street === 3 && (suitMax >= 3 || connected || paired)) {
      probability -= 0.08;
      counterSignals.push('הקלפים האחרונים השלימו משיכות אפשריות, ולכן הימור גדול הוא יותר ערך');
    } else if (table.street >= 2 && latest && (latest.rank >= 13 || suitMax >= 3 || paired)) {
      probability += 0.05;
      signals.push('הקלף האחרון מפחיד ומאפשר ליריב לייצג יד חזקה');
    } else if (table.street === 1 && suitMax <= 2 && !paired && !connected) {
      probability += 0.03;
      signals.push('לוח יבש בפלופ מתאים להימור המשך גם בלי יד חזקה');
    } else if (suitMax >= 3 || connected) {
      probability -= 0.03;
      counterSignals.push('לוח רטוב נותן למהמר יותר ידיים חזקות ומשיכות אמיתיות');
    }
    const flushBlocker = SUITS.some((suit) =>
      board.filter((card) => card.suit === suit).length >= 3 &&
      table.hero.some((card) => card.rank === 14 && card.suit === suit));
    if (flushBlocker) {
      probability += 0.04;
      signals.push('אתה חוסם את הצבע החזק ביותר, ולכן נשאר ליריב פחות ערך מקסימלי');
    } else if (table.hero.some((card) => card.rank >= 13)) {
      probability += 0.02;
      signals.push('קלף גבוה ביד שלך חוסם חלק מהידיים החזקות');
    }
  }

  probability = Math.max(0.04, Math.min(0.68, probability));
  const kind = probability >= 0.45 ? 'likely'
    : probability >= 0.32 ? 'possible'
    : probability >= 0.2 ? 'unlikely' : 'value';
  const labels = {
    likely: 'מבלפים אותך? סביר שכן',
    possible: 'מבלפים אותך? אפשרי',
    unlikely: 'מבלפים אותך? פחות סביר',
    value: 'מבלפים אותך? כנראה ערך'
  };
  const category = table.analysis ? table.analysis.category : 0;
  const outs = table.analysis && table.analysis.draw ? table.analysis.draw.outs : 0;
  let response;
  if ((kind === 'likely' || kind === 'possible') && table.street === 0 &&
      table.analysis.preflopScore >= 40 && required <= probability + 0.05) {
    response = 'ההעלאה יכולה להיות גניבה/בלוף והיד שלך סבירה להגנה במחיר הזה: נוטים להשוות, לא להעלות ולקפל את הבלופים.';
  } else if ((kind === 'likely' || kind === 'possible') && table.street === 0) {
    response = 'גם אם זו גניבה, היד או המחיר לא מצדיקים הגנה; לא משווים רק כי חשוד.';
  } else if ((kind === 'likely' || kind === 'possible') && category >= 1 && required <= probability + 0.05) {
    response = 'יש לך לפחות זוג לתפוס בלוף והמחיר מתאים: נוטים להשוות, ולא להעלות ולקפל דווקא את הבלופים.';
  } else if ((kind === 'likely' || kind === 'possible') && category === 0 && outs < 8) {
    response = 'גם אם זה בלוף, בלי זוג או משיכה חזקה קשה לתפוס אותו; לא רודפים רק כי חשוד.';
  } else if (kind === 'likely' || kind === 'possible') {
    response = 'יש חשד לבלוף, אבל המחיר גבוה יחסית; ממשיכים רק אם היד/המשיכה מצדיקות אותו.';
  } else {
    response = 'לא מניחים שמבלפים אותך; ממשיכים רק עם סיכוי או משיכה שמצדיקים את המחיר.';
  }
  const pct = Math.round(probability * 100);
  const reason = `קריאת בלוף עליך: ${labels[kind]}, כ־${pct}% מהטווח שמהמר כך עשוי להיות בלוף. ` +
    `${signals.length ? `סימנים: ${signals.join('; ')}. ` : ''}` +
    `${counterSignals.length ? `נגד: ${counterSignals.join('; ')}. ` : ''}` +
    `${response} זו הערכה לפי קופה, מיקום, לוח והתנהגות, לא ודאות.`;
  return {
    kind,
    label: labels[kind],
    shortLabel: `${labels[kind]} · כ־${pct}%`,
    probability,
    signals,
    counterSignals,
    response,
    reason,
    /* חשד גבוה לבלוף מעלה מעט את הסיכוי האפקטיבי; הימור שנראה כערך מוריד אותו. */
    equityAdjustment: Math.max(-0.035, Math.min(0.07, (probability - 0.3) * 0.18))
  };
}


/* סיכוי — למה בפירוט: לא רק אחוז אחד על השולחן, אלא פירוק מלא
   של המספר: הדמיה מול ידיים אקראיות (ניצחון/תיקו/הפסד), למה היד
   והלוח נותנים את נקודת המוצא הזו, כל התאמת טווח בנקודות אחוז
   עם הסיבה שלה, החשבון המלא, ההשוואה למחיר, ומה הדיוק האמיתי.
   המיקום לא נוסף לאחוז בכוונה: הוא לא משנה קלפים, הוא משנה
   מימוש וסף פעולה — וזה מוסבר במפורש במקום להסתתר בתוך המספר. */
function equityPctText(value, digits = 1) {
  return `${Number((value * 100).toFixed(digits))}%`;
}
function equityDeltaText(value) {
  const points = Math.round(value * 1000) / 10;
  return `${points > 0 ? '+' : points < 0 ? '−' : ''}${Math.abs(points)}`;
}
function buildEquityBreakdown({ action, opponents, required, adjustedRequired, rangeDiscount, noPairDiscount, multiwayDiscount, opponentBluff, effectiveEquity }) {
  const a = table.analysis;
  const { bet, position } = tableSettings;
  const board = visibleBoard();
  const raw = a.equity;
  const detail = a.equityDetail || {
    iterations: opponents >= 4 ? 900 : 1600, opponents,
    unknownCount: 52 - 2 - board.length, boardLeft: 5 - board.length,
    winRate: raw, tieRate: 0, lossRate: 1 - raw, tieShareRate: 0
  };
  const fairShare = 1 / (opponents + 1);
  const lines = [];
  const adjustments = [];

  lines.push(
    `נקודת מוצא — הדמיה: חולקו ${detail.iterations} תרחישים עם אותם קלפים שלך` +
    `${board.length ? ` ואותו לוח (${board.map(cardLabel).join(' ')})` : ' בלי קלפים משותפים'}, ` +
    `מול ${opponents} ${opponents === 1 ? 'יריב פעיל' : 'יריבים פעילים'} עם ידיים אקראיות מהקלפים שלא נראו, ` +
    `והושלם הלוח בכל תרחיש. ניצחון מלא בכ־${equityPctText(detail.winRate)}, ` +
    `תיקו בכ־${equityPctText(detail.tieRate)} (נספר רק החלק שלך בקופה, כ־${equityPctText(detail.tieShareRate)}), ` +
    `והפסד בכ־${equityPctText(detail.lossRate)}. לכן הסיכוי הגולמי הוא כ־${equityPctText(raw)}. ` +
    `הקלפים שלך והלוח הוצאו מהחפיסה, אז יריב לא יכול להחזיק אותם והם לא יכולים לבוא שוב.`);

  if (table.street === 0) {
    const [hi, lo] = [...table.hero].sort((x, y) => y.rank - x.rank);
    const factors = [];
    if (hi.rank === lo.rank) factors.push('זוג ביד הוא כבר יד מוכנה ויכול להשתפר לסט');
    if (hi.rank === 14) factors.push('האס הוא הקלף הגבוה ביותר וחוסם חלק מידי האס החזקות של היריבים');
    if (hi.rank >= 10 && lo.rank >= 10 && hi.rank !== lo.rank) factors.push('שני קלפים גבוהים יכולים לעשות זוג עליון חזק');
    if (hi.suit === lo.suit) factors.push('אותו סוג מוסיפה אפשרות צבע');
    if (hi.rank !== lo.rank && hi.rank - lo.rank === 1) factors.push('קלפים רצופים מוסיפים אפשרויות רצף');
    else if (hi.rank !== lo.rank && hi.rank - lo.rank >= 5) factors.push('הפער הגדול בין הקלפים מקשה על רצף');
    if (lo.rank <= 5 && hi.rank !== 14) factors.push('הקלף הנמוך עלול לעשות זוג חלש שקשה לשחק');
    const scoreText = a.preflopScore >= 86 ? 'יד חזקה מאוד'
      : a.preflopScore >= 72 ? 'יד חזקה'
      : a.preflopScore >= 54 ? 'יד בינונית־טובה, תלוית מיקום'
      : a.preflopScore >= 40 ? 'יד גבולית, בעיקר ממיקום מאוחר'
      : 'יד חלשה בדרך כלל';
    lines.push(
      `למה היד הזו שווה את זה לפני הפלופ: ${a.handLabel}. ${factors.join('; ')}. ` +
      `ציון היד: ${a.preflopScore} מתוך 100, ${scoreText}. זה כלי להשוואת ידיים לפני הפלופ, לא אחוז ניצחון — ` +
      `האחוז עצמו בא מההדמיה מול מספר היריבים הפעילים.`);
  } else {
    let drawText;
    if (table.street === 3) {
      drawText = 'בריבר אין קלפים לבוא ואין אאוטים: היד שלך קבועה, והאחוז הוא רק מול הידיים האפשריות של היריבים על הלוח הזה.';
    } else if (a.draw.outs > 0) {
      const unknownCards = 52 - 2 - board.length;
      const nextCard = a.draw.outs / unknownCards;
      const byRiver = board.length === 3
        ? 1 - ((unknownCards - a.draw.outs) * (unknownCards - a.draw.outs - 1)) / (unknownCards * (unknownCards - 1))
        : nextCard;
      const parts = [];
      if (a.draw.flushOuts) parts.push(`${a.draw.flushOuts} לצבע`);
      if (a.draw.straightOuts) parts.push(`${a.draw.straightOuts} לרצף`);
      if (a.draw.overcardOuts) parts.push(`${a.draw.overcardOuts} לזוג מאוברקרד`);
      drawText =
        `יש כ־${a.draw.outs} אאוטים משמעותיים (${parts.join(', ')}; קלף יכול להיספר בשתי קבוצות, לכן הסך הוא קלפים ייחודיים). ` +
        `הסיכוי שאחד מהם יבוא בקלף הבא הוא כ־${equityPctText(nextCard, 0)} (${a.draw.outs} מתוך ${unknownCards} קלפים שלא נראו)` +
        `${board.length === 3 ? `, וכ־${equityPctText(byRiver, 0)} עד הריבר אם נשארים ביד` : ''}. ` +
        `אאוט הוא שיפור משמעותי, לא הבטחת ניצחון: היריב יכול כבר להיות חזק יותר, להשתפר אחריך, או לחלוק.`;
    } else {
      drawText = 'אין משיכה משמעותית שנספרת כאאוטים (צבע/רצף/אוברקרד חזק). שיפור רגיל כמו זוג או שני זוגות עדיין נמצא בתוך ההדמיה, אבל הוא לא משיכה חזקה שאפשר להישען עליה.';
    }
    lines.push(
      `למה היד והלוח נותנים את זה: היד האישית שלך היא ${a.ownHand.text}` +
      `${a.draw.labels.length ? `, עם ${a.draw.labels.join(' + ')}` : ''}. ${a.texture} ${drawText}`);
  }

  const fairDelta = raw - fairShare;
  lines.push(
    `מספר יריבים: צריך לעבור את כל ${opponents} ${opponents === 1 ? 'היריב הפעיל' : 'היריבים הפעילים'}, לא רק אחד מהם. ` +
    `חלק שווה בין ${opponents + 1} שחקנים היה כ־${equityPctText(fairShare, 0)}; הגולמי ` +
    `${Math.abs(fairDelta) < 0.01 ? 'קרוב לחלק השווה' : fairDelta > 0 ? `גבוה ממנו בכ־${equityDeltaText(fairDelta)} נקודות אחוז` : `נמוך ממנו בכ־${equityDeltaText(fairDelta)} נקודות אחוז`}. ` +
    `מי שקיפל לא נספר — הוא לא יכול לזכות בהצגת הקלפים.`);
  lines.push(
    `מיקום: אתה מה${POSITION_LABELS[position]}. המיקום לא משנה את הקלפים, ולכן לא נוסף או נגרע מהאחוז; ` +
    `הוא משנה כמה מהסיכוי תצליח לממש בפועל (מידע, שליטה בקופה, מחיר ברחובות הבאים) ולכן משפיע על סף הפעולה, לא על ההדמיה.`);

  if (bet > 0 && rangeDiscount > 0) {
    const why = table.scenario.id === 'strong-range'
      ? 'הימור גדול מטווח חזק מייצג ידיים חזקות בהרבה מיד אקראית'
      : table.scenario.id === 'aggressive'
        ? 'שחקן תוקפני מהמר עם ערך וגם עם בלופים, אבל עדיין לא עם כל יד אקראית'
        : table.scenario.id === 'limped-calling-station'
          ? 'תחנת השוואות מהמרת לעיתים רחוקות יחסית, אז כשהיא מהמרת הטווח שלה חזק מאקראי, אם כי פחות מטווח חזק מוצהר'
          : 'מי שהימר או העלה מייצג טווח חזק יותר מיד אקראית לגמרי';
    adjustments.push({ label: 'טווח מהמר', delta: -rangeDiscount });
    lines.push(`התאמת טווח ${equityDeltaText(-rangeDiscount)} נקודות אחוז: ${why}. בלי ההפחתה הזו היינו מניחים שהמהמר מחזיק יד אקראית, וזה מנפח את הסיכוי.`);
  } else {
    lines.push('התאמת טווח 0: אין הימור לפניך שמייצג טווח חזק, ולכן לא מפחיתים מהגולמי. צ׳ק או לימפ עדיין נותנים מידע על הטווח, והוא מטופל במסגרת טווח·מחיר·מטרה·תוכנית, לא כהפחתה קבועה מהאחוז.');
  }
  if (noPairDiscount > 0) {
    adjustments.push({ label: 'בלי זוג', delta: -noPairDiscount });
    lines.push(
      `התאמת בלי־זוג ${equityDeltaText(-noPairDiscount)} נקודות אחוז: אין לך זוג מול הימור, ומי שהימר מחזיק לרוב לפחות זוג. ` +
      `${a.draw.outs >= 8 ? 'ההפחתה קטנה כי יש משיכה חזקה עם אאוטים אמיתיים.' : 'קלף גבוה בלבד מנצח יד אקראית לעיתים קרובות, אבל לא את הטווח שמהמר כאן.'}`);
  }
  if (multiwayDiscount > 0) {
    adjustments.push({ label: 'הימור מול כמה', delta: -multiwayDiscount });
    lines.push(`התאמת כמה־יריבים ${equityDeltaText(-multiwayDiscount)} נקודות אחוז: הגולמי כבר מחושב מול כולם, ובנוסף הימור לתוך כמה שחקנים מייצג בדרך כלל טווח חזק יותר מהימור מול שחקן אחד.`);
  }
  const bluffAdjustment = opponentBluff && opponentBluff.kind !== 'none' ? opponentBluff.equityAdjustment : 0;
  if (bet > 0 && opponentBluff && opponentBluff.kind !== 'none') {
    if (Math.abs(bluffAdjustment) >= 0.001) adjustments.push({ label: 'קריאת בלוף', delta: bluffAdjustment });
    lines.push(
      `התאמת קריאת־בלוף ${equityDeltaText(bluffAdjustment)} נקודות אחוז: כ־${equityPctText(opponentBluff.probability, 0)} מהטווח שמהמר כך עשוי להיות בלוף (${opponentBluff.label}). ` +
      `${bluffAdjustment > 0 ? 'חלק בלופים גבוה מעלה את הסיכוי האפקטיבי של יד שתופסת בלוף.' : bluffAdjustment < 0 ? 'ההימור נראה יותר כערך, ולכן מורידים מעט מהסיכוי.' : 'ההשוואה קרובה לניטרלית, ולכן כמעט לא מזיזה את האחוז.'}`);
  }
  const unclamped = raw - rangeDiscount - noPairDiscount - multiwayDiscount + bluffAdjustment;
  const clampDelta = effectiveEquity - unclamped;
  if (Math.abs(clampDelta) >= 0.001) {
    adjustments.push({ label: 'תקרה', delta: clampDelta });
    lines.push(`תקרה ${equityDeltaText(clampDelta)} נקודות אחוז: הסיכוי לנצח מוגבל ל־0%–98%, כי מול טווח אמיתי כמעט אף פעם לא נכון לטעון ודאות מלאה.`);
  }

  const equation = `${equityPctText(raw)} גולמי` +
    adjustments.map((item) => ` ${equityDeltaText(item.delta)} ${item.label}`).join('') +
    ` = ${equityPctText(effectiveEquity)} משוער`;
  const short = `סיכוי גולמי ${equityPctText(raw, 0)} ← משוער ${equityPctText(effectiveEquity, 0)}` +
    (adjustments.length
      ? ` (${adjustments.map((item) => `${item.label} ${equityDeltaText(item.delta)}`).join(' · ')})`
      : ' (בלי התאמת טווח)');
  lines.push(`חשבון מלא: ${equation}.`);

  let margin = null;
  if (bet > 0) {
    margin = effectiveEquity - adjustedRequired;
    const verdict = Math.abs(margin) < 0.03
      ? 'זה קרוב למחיר: החלטה גבולית, והמיקום, הטווח והרחובות הבאים מכריעים יותר מהעשירית האחרונה באחוז'
      : margin > 0
        ? 'הסיכוי מעל המחיר, ולכן השוואה משתלמת בחשבון המיידי לפני שיקולי רחובות הבאים'
        : 'הסיכוי מתחת למחיר, ולכן השוואה לא משתלמת בחשבון המיידי בלי סיבה נוספת';
    lines.push(
      `השוואה למחיר: להשוות ${Math.min(bet, tableSession.heroStack)} דורש כ־${equityPctText(required)} סיכוי מיידי` +
      `${Math.abs(adjustedRequired - required) >= 0.005 ? `, וכ־${equityPctText(adjustedRequired)} אחרי התאמה לקופה ולערימות` : ''}. ` +
      `הסיכוי ${equityPctText(effectiveEquity)} הוא ${margin >= 0 ? 'מעל' : 'מתחת'} המחיר האפקטיבי בכ־${equityDeltaText(margin)} נקודות אחוז. ${verdict}.` +
      `${action === 'raise' ? ' בהעלאה זה רק חשבון ההשוואה החלופי; העלאה צריכה גם סיכוי קיפול או ערך מידיים חלשות, והם מחושבים בנפרד בגודל ההעלאה.' : ''}`);
  } else {
    lines.push(
      `אין מחיר להשוואה, ולכן אין אחוז נדרש להשוואה. הסיכוי ${equityPctText(effectiveEquity)} הוא חלקך המשוער אם כולם נשארים להצגת קלפים; ` +
      `הימור או צ׳ק תלויים גם בסיכוי שהיריבים יקפלו, בידיים חלשות שישוו, בקופה ובערימות — לא באחוז הזה לבדו.`);
  }

  const samplingError = Math.sqrt(Math.max(0, raw * (1 - raw)) / detail.iterations);
  lines.push(
    `דיוק ואי־ודאות: רעש ההדמיה לבדו הוא בערך ±${equityDeltaText(samplingError)} נקודות אחוז, והתאמות הטווח הן הערכות לימוד לפי מצב התרגול, לא מדידה של היריב המסוים ולא solver. ` +
    `הקלפים האמיתיים של היריבים, ההיסטוריה איתם וההימורים ברחובות הבאים יכולים להזיז את הסיכוי הממומש; סיכויים מרומזים וכסף עתידי מטופלים במחיר המשוער־ערימות, לא מוסתרים בתוך האחוז.`);
  lines.push(table.street < 3
    ? 'מה ישנה את המספר: קלף שמשלים או הורס משיכה, לוח שמזווג או משלים צבע/רצף, יריב נוסף שנשאר או מקפל, והימור שמצמצם את הטווח לחזק יותר. לכן מחשבים מחדש בכל רחוב, לא נושאים את האחוז של הרחוב הקודם.'
    : 'מה ישנה את המספר בריבר: אין קלף חדש, אז רק מידע חדש על הטווח — גודל ההימור, קו ההימורים ברחובות הקודמים והתנהגות היריב — יכול לשנות את ההערכה.');

  return {
    raw, effective: effectiveEquity, fairShare, adjustments, lines, short, equation, margin,
    text: `סיכוי — למה בפירוט: ${lines.join(' ')}`
  };
}

/* מסגרת החלטה של אלופים, מיושמת בכל המלצה בתרגול:
   טווח (לא ניחוש יד מדויקת) ← מחיר (סיכוי נדרש/קיפול נדרש/SPR)
   ← מטרה (ערך/בלוף/תפיסת בלוף/שליטה/חיסכון) ← תוכנית לרחוב הבא.
   הסטייה מהבסיס המאוזן נעשית רק לפי התנהגות היריבים במצב:
   מול תחנת השוואות ערך רחב ובלי בלוף, מול תוקפני הגנה רחבה רק עם
   יד שתופסת בלוף, מול טווח חזק קיפול רחב, ומול טווח מוגבל לחץ. */

/* הפרדה מפורשת של מטרת ההעלאה: ערך רוצה השוואה מיד חלשה,
   בלוף רוצה קיפול, חצי־בלוף מרוויח משניהם, וערך דק לא מתחזה
   לערך מלא. אותו אובייקט משמש כותרת, מסגרת ופאנל סכום חופשי. */
function raiseIntentFor({ action, sizing, bluff, moneyPlan = null, money = moneyContext() }) {
  if (action !== 'raise' || !sizing) return null;
  const kind = bluff.kind === 'semi' ? 'semi'
    : ['bluff', 'steal', 'squeeze'].includes(bluff.kind) ? 'bluff'
    : bluff.kind === 'thin' ? 'thin' : 'value';
  const plan = moneyPlan || bluff.sizingPlan || null;
  const risk = plan ? plan.risk : Math.max(0, sizing - money.heroCommitted);
  const heroBehindAfter = plan ? plan.heroBehindAfter : Math.max(0, money.heroStack - risk);
  const opponents = activeOpponentStackInfo(sizing);
  const opponentStacks = plan && plan.opponentStacks && plan.opponentStacks.length
    ? plan.opponentStacks : opponents.map((o) => o.stackBehind);
  const opponentCall = plan ? plan.opponentCall
    : opponents.length ? Math.max(...opponents.map((o) => o.callAdditional)) : 0;
  const effectiveStack = plan ? plan.effectiveStack : money.effectiveStack;
  const sprBefore = plan && plan.sprBefore !== undefined ? plan.sprBefore : money.spr;
  const finalPot = money.pot + risk + opponentCall;
  const sprAfterCall = plan && plan.sprAfterCall !== undefined ? plan.sprAfterCall
    : finalPot > 0 ? Math.min(heroBehindAfter, Math.max(0, effectiveStack - opponentCall)) / finalPot : 0;
  const labels = {
    value: 'העלאת ערך — המטרה שישוו',
    thin: 'ערך דק — המטרה שישוו, וקיפול גם טוב',
    bluff: 'העלאת בלוף — המטרה שיקפלו',
    semi: 'חצי־בלוף — המטרה שיקפלו, ואם ישוו תשתפר'
  };
  const reasons = {
    value: 'הסכום נבחר כדי שיד חלשה יותר עוד תשווה ותשלם, בלי להבריח אותה ובלי להשאיר כסף על השולחן.',
    thin: 'זו לא יד חזקה מאוד: הסכום קטן יותר כדי שיד חלשה תשווה, וקיפול של יד עם סיכוי גם טוב לך.',
    bluff: 'הסכום הוא הקטן שמפעיל לחץ מספיק לקיפולים, בלי לסכן יותר מהנדרש מהערימה.',
    semi: 'אם יקפלו זכית עכשיו; אם ישוו, המשיכה עוד יכולה להשתפר ולזכות בקופה גדולה יותר.'
  };
  const shortText = `${labels[kind]} · ל־${sizing} · קופה ${money.pot} · נשאר לך ${heroBehindAfter} · יריב מוסיף עד ${opponentCall} · SPR ${sprBefore.toFixed(1)}→${sprAfterCall.toFixed(1)}`;
  const detailText = `${labels[kind]} ל־${sizing}. ${reasons[kind]} קופה ${money.pot}, מסכן עוד ${risk}, נשאר לך ${heroBehindAfter} מאחור. ` +
    `ערימות יריבים פעילים ${opponentStacks.join('/') || money.heroStack}, ערימה אפקטיבית ${effectiveStack}, ` +
    `יריב שמשווה מוסיף עד ${opponentCall}, SPR כ־${sprBefore.toFixed(1)} ויהיה כ־${sprAfterCall.toFixed(1)} אחרי השוואה.` +
    (kind === 'bluff' || kind === 'semi'
      ? ` צריך כ־${Math.round((bluff.neededFoldEquity || 0) * 100)}% קיפולים וההערכה כ־${Math.round((bluff.estimatedFoldEquity || 0) * 100)}%.`
      : '');
  return {
    kind, label: labels[kind], goal: kind === 'bluff' ? 'שיקפלו' : kind === 'semi' ? 'שיקפלו או תשתפר' : 'שישוו',
    sizing, risk, pot: money.pot, heroBehindAfter, opponentStacks, opponentCall,
    effectiveStack, sprBefore, sprAfterCall, shortText, detailText, reason: reasons[kind]
  };
}
function raiseAmountFitText(amount, rec) {
  if (!rec || rec.action !== 'raise' || !rec.raiseIntent) return '';
  const intent = rec.raiseIntent;
  const total = clampRaiseAmount(amount);
  const ratio = intent.sizing > 0 ? total / intent.sizing : 1;
  if (ratio >= 0.85 && ratio <= 1.18) return `הסכום מתאים למטרה: ${intent.label}.`;
  if (ratio < 0.85) {
    return intent.kind === 'value' || intent.kind === 'thin'
      ? 'קטן מהמומלץ: יד חלשה תשווה בקלות, אבל תגבה פחות ותיתן מחיר טוב למשיכות.'
      : 'קטן מהמומלץ: עלול לא לקפל מספיק, ואז שילמת בלי להשיג את הקיפול.';
  }
  return intent.kind === 'value'
    ? 'גדול מהמומלץ: עלול להבריח ידיים חלשות שרצית שישוו, ורק ידיים חזקות יישארו.'
    : intent.kind === 'thin'
      ? 'גדול מדי לערך דק: יד חלשה תברח, ויד חזקה תישאר — בדיוק ההפך מהמטרה.'
      : 'גדול מהמומלץ: מסכן יותר מהערימה בלי תוספת קיפולים שמצדיקה את זה.';
}

function buildDecisionFrame({ action, sizing, bluff, opponentBluff, effectiveEquity, required, opponents, moneyPlan = null, money = moneyContext(), adjustedRequired = required }) {
  const { pot, bet, position } = tableSettings;
  const a = table.analysis;
  const scenario = table.scenario;
  const context = table.actionContext || { kind: '' };
  const late = ['button', 'cutoff'].includes(position);
  const effectiveStack = money.effectiveStack;
  const spr = money.spr;
  const pct = (value) => Math.round(value * 100);
  const sprText = spr >= 10 ? 'גבוה' : spr >= 4 ? 'בינוני' : spr >= 2 ? 'נמוך' : 'נמוך מאוד';
  const potBeforeBet = Math.max(1, pot - bet);
  const mdf = bet > 0 ? potBeforeBet / (potBeforeBet + bet) : 0;

  const rangeByScenario = {
    'strong-range': 'טווח חזק עם הימורים גדולים',
    aggressive: 'טווח תוקפני: ערך וגם בלופים',
    'limped-calling-station': 'טווח שמשווה רחב; כשהוא מהמר, מעט בלופים',
    'capped-weak': 'טווח מוגבל וחלש יחסית',
    'no-raise-passive': 'טווח פסיבי שלא הראה כוח',
    'folded-to-hero': 'רק הבליינדים נשארו, והם מקפלים הרבה'
  };
  let range = rangeByScenario[scenario.id] || 'טווח היריבים לפי הפעולות עד כאן';
  if (context.kind === 'checkedToHero') range += '; הצ׳קים עד אליך מצמצמים אותו';
  if (context.kind === 'firstToAct') range += '; אתה מדבר ראשון, בלי מידע מהרחוב הזה';
  if (context.kind === 'limped') range += '; לימפ בלי העלאה בדרך כלל לא מייצג את הידיים החזקות ביותר';
  if (opponentBluff && opponentBluff.kind !== 'none') {
    range += `; כ־${Math.round(opponentBluff.probability * 100)}% מהטווח שמהמר כך עשוי להיות בלוף`;
  }
  const heroPart = table.street === 0
    ? `היד שלך: ציון ${a.preflopScore} מתוך 100, מה${POSITION_LABELS[position]}`
    : `היד האישית שלך: ${a.ownHand.text}. חוזק יחסי: ${relativeStrengthText({ equity: effectiveEquity, opponents, facingBet: bet > 0 })}`;
  range += `. ${heroPart}, סיכוי לנצח כ־${Math.round(effectiveEquity * 100)}% מול ${opponents} ${opponents === 1 ? 'יריב פעיל' : 'יריבים פעילים'}.`;

  let price;
  let priceShort;
  const sizingPlanLocal = moneyPlan || bluff.sizingPlan;
  const raiseIntent = raiseIntentFor({ action, sizing, bluff, moneyPlan, money });
  if (bet > 0 && action !== 'raise') {
    const effectiveCall = money.callAmount;
    const adjustedText = Math.abs(adjustedRequired - required) >= 0.005
      ? ` אחרי התאמה לערימות המחיר האפקטיבי הוא כ־${pct(adjustedRequired)}%` +
        `${adjustedRequired > required ? ' (ההשוואה מחייבת חלק גדול מהערימה או משאירה מעט מאחור)' : ' (יש כסף עתידי לזכות בו אם המשיכה תושלם)'}.`
      : '';
    price = `${action === 'fold' ? 'קיפול חוסך' : 'משווים'} ${effectiveCall}` +
      `${effectiveCall < bet ? ' (אול־אין, העודף חוזר למהמר)' : ''} — ${pct(money.callShare)}% מהערימה שלך ${money.heroStack}, ` +
      `ונשאר לך ${money.heroBehindAfterCall} מאחור. הקופה ${pot} ותהיה ${money.potAfterCall} אחרי השוואה; ` +
      `צריך כ־${pct(required)}% סיכוי מיידי, והסיכוי לנצח כ־${pct(effectiveEquity)}%.${adjustedText} ` +
      `ערימות יריבים פעילים ${money.opponentStacks.join('/') || money.heroStack}, ערימה אפקטיבית ${effectiveStack}, ` +
      `SPR כ־${spr.toFixed(1)} (${sprText}) ויהיה כ־${money.sprAfterCall.toFixed(1)} אחרי השוואה; ` +
      `עוד ${money.futureMoney} צ׳יפים יכולים לעבור ביד. הגנה מאוזנת מול הגודל הזה היא כ־${pct(mdf)}% מהטווח, לא כל יד.`;
    priceShort = `קופה ${pot} · השוואה ${effectiveCall} (${pct(money.callShare)}% מהערימה) · נשאר ${money.heroBehindAfterCall} · מחיר ${pct(adjustedRequired)}%`;
  } else if (action === 'raise' && sizingPlanLocal) {
    /* הסבר הגודל המלא כבר מופיע בנימוק ההמלצה; כאן רק המחיר בקצרה,
       בלי לחזור על אותה פסקה פעמיים. */
    price = `מסכנים ${sizingPlanLocal.risk} כדי לזכות בקופה ${pot}, ונשאר לך ${Math.max(0, money.heroStack - sizingPlanLocal.risk)} מאחור.` +
      (['bluff', 'steal', 'squeeze'].includes(bluff.kind)
        ? ` צריך כ־${pct(bluff.neededFoldEquity)}% קיפולים, וההערכה כ־${pct(bluff.estimatedFoldEquity)}%.`
        : ` מי שמשווה צריך כ־${pct(sizingPlanLocal.opponentCall / Math.max(1, pot + sizingPlanLocal.risk + sizingPlanLocal.opponentCall))}% סיכוי.`);
    priceShort = `${raiseIntent ? raiseIntent.shortText : sizingPlanLocal.shortText}` +
      (['bluff', 'steal', 'squeeze'].includes(bluff.kind)
        ? ` · צריך קיפול ${pct(bluff.neededFoldEquity)}%` : '');
  } else if (action === 'raise') {
    const risk = Math.max(0, sizing - money.heroCommitted);
    const opponentPrice = sizing > 0 ? sizing / Math.max(1, pot + sizing * 2) : 0;
    price = `מסכנים ${risk} (${pct(money.heroStack > 0 ? risk / money.heroStack : 1)}% מהערימה שלך ${money.heroStack}) ` +
      `כדי לזכות בקופה ${pot}, ונשאר לך ${Math.max(0, money.heroStack - risk)} מאחור. ` +
      `${moneyContextText(money)}; מי שמשווה צריך כ־${pct(opponentPrice)}% סיכוי.`;
    priceShort = `קופה ${pot} · סיכון ${risk} · נשאר ${Math.max(0, money.heroStack - risk)} · SPR ${spr.toFixed(1)}`;
  } else {
    const standardBet = Math.min(money.heroStack, money.deepestOpponent,
      roundChips(Math.max(BIG_BLIND, pot * 0.5)));
    price = `אין מחיר להשוואה; צ׳ק שומר על הקופה ${pot} ועל הערימה שלך ${money.heroStack} בלי סיכון נוסף. ` +
      `הימור רגיל של כ־${standardBet} היה מסכן ${pct(money.heroStack > 0 ? standardBet / money.heroStack : 0)}% מהערימה ` +
      `ומשאיר לך ${Math.max(0, money.heroStack - standardBet)}; ${moneyContextText(money)} (${sprText}). ` +
      `${spr < 2 ? 'ב־SPR נמוך צ׳ק עם יד חזקה מוותר על לחץ, ולכן הוא מתאים בעיקר ליד בינונית או למשיכה.' :
        spr >= 8 ? 'ב־SPR גבוה צ׳ק מונע בניית קופה ענקית עם יד בינונית כשעוד הרבה כסף מאחור.' :
        'הצ׳ק נותן מידע/קלף בלי לנפח את הקופה בלי יתרון ברור.'}`;
    priceShort = `קופה ${pot} · לך ${money.heroStack} · SPR ${spr.toFixed(1)} · חינם`;
  }

  let goal;
  let goalShort;
  if (action === 'fold') { goal = 'לחסוך צ׳יפים כשהמחיר גבוה מהסיכוי מול הטווח הזה.'; goalShort = 'חיסכון'; }
  else if (action === 'check') { goal = 'שליטה בקופה ומימוש סיכוי בלי לנפח אותה בלי יתרון ברור.'; goalShort = 'שליטה בקופה'; }
  else if (action === 'call' && opponentBluff && ['likely', 'possible'].includes(opponentBluff.kind)) {
    goal = 'לתפוס בלוף אפשרי ולהשאיר את הבלופים ביד, לא להעלות ולקפל אותם.'; goalShort = 'תפיסת בלוף';
  } else if (action === 'call') { goal = 'לממש סיכוי במחיר משתלם בלי לנפח את הקופה.'; goalShort = 'מימוש סיכוי'; }
  else if (bluff.kind === 'semi') { goal = 'חצי־בלוף: שיקפלו עכשיו, ואם ישוו המשיכה יכולה להשתפר.'; goalShort = 'חצי־בלוף: קיפול או שיפור'; }
  else if (['bluff', 'steal', 'squeeze'].includes(bluff.kind)) { goal = 'העלאת בלוף: שיקפלו ותזכה בקופה מיד, עם סיפור שמתאים לטווח שאתה מייצג.'; goalShort = 'בלוף: שיקפלו'; }
  else if (bluff.kind === 'thin') { goal = 'ערך דק: שישוו ידיים חלשות, וקיפול של יד עם סיכוי גם טוב. זו לא יד חזקה מאוד.'; goalShort = 'ערך דק: שישוו'; }
  else if (table.street === 0) { goal = late ? 'לקחת יוזמה ממיקום מאוחר ולבנות קופה עם יתרון מיקום.' : 'לבנות קופה עם יד חזקה מהטווח של המיקום הזה.'; goalShort = 'יוזמה וערך'; }
  else { goal = 'העלאת ערך: שישוו ידיים חלשות יותר וישלמו, וגם להגן מפני משיכות.'; goalShort = 'ערך: שישוו'; }

  const deviation = {
    'limped-calling-station': 'סטייה מנצלת: מול תחנת השוואות גובים ערך רחב יותר וכמעט לא מבלפים.',
    aggressive: 'סטייה מנצלת: מול תוקפני מגנים רחב יותר רק עם יד שתופסת בלוף ובמחיר מתאים.',
    'strong-range': 'סטייה מנצלת: מול טווח חזק מקפלים רחב יותר מהבסיס המאוזן.',
    'capped-weak': 'סטייה מנצלת: מול טווח מוגבל לוחצים יותר, כי קשה לו להשוות בנוחות.',
    'folded-to-hero': 'סטייה מנצלת: מול הבליינדים שמקפלים הרבה גונבים רחב יותר מהכפתור/קאטאוף.',
    'no-raise-passive': 'סטייה מנצלת: מול פסיבי לוחצים בגודל מדוד ולא מניחים כוח שלא הוצג.'
  }[scenario.id] || '';

  let plan;
  let planShort;
  if (action === 'fold') {
    plan = 'היד נסגרת. לא רודפים אחרי קופה שכבר שולמה; ההחלטה הבאה היא ביד חדשה ובמיקום הבא.';
    planShort = 'לא לרדוף';
  } else if (table.street === 3) {
    plan = action === 'call'
      ? 'ריבר: אין רחוב הבא. משווים רק אם חלק הבלופים והסיכוי עוברים את המחיר.'
      : action === 'raise'
        ? 'ריבר: אם ישוו, הולכים להצגת קלפים; לא מוסיפים עוד הימור בלי תוכנית.'
        : 'ריבר: צ׳ק סוגר את הפעולה בלי לסכן עוד צ׳יפים.';
    planShort = 'החלטה סופית בריבר';
  } else if (action === 'call') {
    plan = a.draw.outs >= 5
      ? 'אם המשיכה תושלם, גובים ערך; אם לא ויבוא הימור גדול, מקפלים בלי לרדוף.'
      : 'ברחוב הבא ממשיכים רק אם הלוח/המחיר עדיין לטובתך; הימור גדול בלי שיפור הוא בדרך כלל קיפול.';
    planShort = 'בלי שיפור מול הימור גדול: לקפל';
  } else if (action === 'check') {
    plan = late
      ? 'אם יעשו צ׳ק שוב, שוקלים הימור ערך/בלוף לפי הקלף; אם יהמרו, מחשבים מחיר מחדש.'
      : 'מדברים ראשונים ברחוב הבא: בלי שיפור נוטים לצ׳ק־קיפול מול הימור גדול.';
    planShort = 'לחשב מחיר מחדש';
  } else if (['bluff', 'steal', 'squeeze'].includes(bluff.kind)) {
    plan = 'אם ישוו, לא ממשיכים אוטומטית. ממשיכים רק עם שיפור, קלף מפחיד שמחזק את הסיפור, או סיכוי קיפול חדש.';
    planShort = 'השוו? לא להמשיך אוטומטית';
  } else if (bluff.kind === 'semi') {
    plan = 'אם ישוו, המשיכה עדיין חיה; בשיפור גובים ערך, ובהחמצה בודקים מחיר לפני עוד צ׳יפים.';
    planShort = 'שיפור: ערך · החמצה: מחיר';
  } else {
    plan = spr < 2
      ? 'SPR נמוך: עם יד חזקה מוכנים להתחייב לקופה; העלאה חוזרת של היריב עדיין מייצגת טווח חזק מאוד.'
      : 'אם ישוו, ממשיכים לערך ברחוב הבא רק בלוח שלא הורס את היד; העלאה חוזרת מצמצמת את הטווח לחזק.';
    planShort = spr < 2 ? 'SPR נמוך: מוכנים להתחייב' : 'ערך רק בלוח טוב';
  }
  if (deviation) plan += ` ${deviation}`;

  const rangeShort = (rangeByScenario[scenario.id] || 'טווח לפי הפעולות')
    .replace('טווח ', '').replace('רק הבליינדים נשארו, והם מקפלים הרבה', 'בליינדים מקפלים');
  const short = `טווח: ${rangeShort} · ${priceShort} · מטרה: ${goalShort} · תוכנית: ${planShort}`;
  const text = `טווח: ${range} מחיר: ${price} מטרה: ${goal} תוכנית: ${plan}`;
  return { range, price, goal, plan, deviation, spr, mdf, money, adjustedRequired, short, text, rangeShort, priceShort, goalShort, planShort };
}

function tableRecommendation() {
  const { pot, bet, position } = tableSettings;
  const opponents = activeOpponentSeats().length;
  const a = table.analysis;
  /* מחיר אמיתי: אי אפשר להשוות יותר מהערימה. אם ההימור גדול מהערימה,
     זו השוואת אול־אין על חלק מההימור והעודף חוזר למהמר, ולכן
     הסיכוי הנדרש מחושב על הסכום שבאמת משווים ועל הקופה האפקטיבית. */
  const callAmount = bet > 0 ? Math.min(bet, tableSession.heroStack) : 0;
  const required = bet > 0 ? callAmount / Math.max(1, pot - (bet - callAmount) + callAmount) : 0;
  const money = moneyContext();
  const stackPrice = stackAdjustedRequired(required, money, a);
  const adjustedRequired = stackPrice.adjusted;
  /* הסיכוי בהדמיה הוא מול ידיים אקראיות, אבל מי שהעלה/הימר מייצג
     טווח חזק מאקראי. מול הימור מפחיתים מרווח טווח לפי המצב, אחרת
     AQ שהחמיץ פלופ "משווה" הימור תוקפני רק כי הוא מנצח יד אקראית. */
  const rangeDiscount = bet <= 0 ? 0
    : table.scenario.id === 'strong-range' ? 0.12
    : table.scenario.id === 'aggressive' ? 0.09
    : table.scenario.id === 'limped-calling-station' ? 0.04
    : 0.05;
  /* בלי זוג מול הימור, הסיכוי מול יד אקראית מנופח: מי שהימר מחזיק
     לרוב לפחות זוג. AQ שהחמיץ פלופ הוא לא השוואה נוחה מול הימור
     תוקפני רק כי אס־גבוה מנצח יד אקראית. משיכה חזקה מקבלת הנחה קטנה. */
  const noPairDiscount = table.street > 0 && bet > 0 && a.category === 0
    ? (a.draw.outs >= 8 ? 0.04 : 0.16) : 0;
  const opponentBluff = opponentBluffAssessment(adjustedRequired);
  const multiwayDiscount = opponents >= 3 && bet > 0 ? 0.03 : 0;
  const effectiveEquity = Math.max(0, Math.min(0.98,
    a.equity - rangeDiscount - noPairDiscount - multiwayDiscount +
    opponentBluff.equityAdjustment));
  const late = ['button', 'cutoff'].includes(position);
  const reasons = [];
  let action;
  let sizing = 0;
  let title;
  let confidence;
  let bluff = bluffVerdict('none', 'אין כאן החלטת בלוף ברורה.', bluffAssessment());
  let moneyPlan = null;
  const context = table.actionContext || { kind: '', label: '', detail: '' };
  reasons.push(`כסף על השולחן: ${moneyContextText(money)}.`);
  if (opponentBluff.kind !== 'none') reasons.push(opponentBluff.reason);

  if (table.street === 0) {
    const score = a.preflopScore;
    /* ספי פתיחה לפי מיקום יחסית לדילר: מהכפתור פותחים הרבה יותר
       מאשר ממיקום מוקדם. הספים הקודמים היו צרים מדי לשולחן של
       3-6 שחקנים, ולכן כמעט כל יד ראשונה הסתיימה בקיפול או צ'ק
       והלומד כמעט לא ראה השוואה, העלאה או בלוף. */
    const baseOpenThreshold = { early: 54, middle: 50, cutoff: 45, button: 40, smallBlind: 46, bigBlind: 48 }[position] ?? 50;
    /* עומק הערימה משנה את טווח הפתיחה: בערימה אפקטיבית קצרה יד
       ספקולטיבית מתחייבת מהר מדי לקופה, ובערימה עמוקה מיקום מאוחר
       וסיכויים מרומזים מצדיקים פתיחה מעט רחבה יותר. */
    const stackThresholdAdjustment = money.effectiveBigBlinds < 15 ? 4
      : money.effectiveBigBlinds < 25 ? 2
      : money.effectiveBigBlinds > 75 && late ? -2 : 0;
    const openThreshold = baseOpenThreshold + stackThresholdAdjustment;
    const defendThreshold = openThreshold - 6 + (money.callShare >= 0.4 ? 3 : money.callShare >= 0.25 ? 1 : 0);
    reasons.push(`ציון היד: ${score} מתוך 100, מה${POSITION_LABELS[position]}.`);
    reasons.push(`סיכוי משוער מול ${opponents} ${opponents === 1 ? 'יריב אקראי' : 'יריבים אקראיים'}: כ־${Math.round(a.equity * 100)}%.`);
    const facingRaise = context.kind === 'raised';
    const noRaise = context.noRaise;
    const assessment = bluffAssessment(roundChips(Math.max(10, pot * 0.8)));
    if (facingRaise) reasons.push(`המחיר דורש כ־${Math.round(required * 100)}% סיכוי כדי שההשוואה תשתלם מיד, ומי שהעלה מחזיק בדרך כלל טווח חזק מיד אקראית, לכן צריך מרווח מעל המחיר.`);
    else reasons.push('אף אחד לא העלה לפניך, ולכן זו החלטת פתיחה או לחץ, לא הגנה מול העלאה.');
    const stealPlan = context.kind === 'foldedToHero' ? bluffSizingPlan('steal', a.equity) : null;
    const squeezePlan = context.kind === 'limped' ? bluffSizingPlan('squeeze', a.equity) : null;
    if (score >= 86) {
      moneyPlan = valueSizingPlan('premium', Math.max(a.equity, 0.72));
      action = 'raise'; sizing = moneyPlan.sizing;
      title = `העלאת ערך לכ־${sizing} — שישוו`; confidence = 'גבוהה';
      bluff = bluffVerdict('value', `זו יד פרימיום; מעלים כדי לבנות קופה, לא כדי לבלף. ${moneyPlan.explanation}`, assessment);
      reasons.push(bluff.reason);
    } else if (noRaise && score >= openThreshold) {
      moneyPlan = valueSizingPlan(score >= 72 ? 'open' : 'thin', a.equity);
      action = 'raise'; sizing = moneyPlan.sizing;
      title = score >= 72 ? `העלאת ערך לכ־${sizing} — שישוו` : `ערך דק לכ־${sizing} — שישוו, וקיפול גם טוב`;
      confidence = score >= 72 ? 'גבוהה' : 'בינונית';
      bluff = score >= 72
        ? bluffVerdict('value', `היד מספיק חזקה לפתיחה מהמיקום הזה; זו לא גניבה בלבד. ${moneyPlan.explanation}`, assessment)
        : bluffVerdict('thin', `זה לא הימור ערך טהור ולא בלוף טהור: יד סבירה מהמיקום הזה שמרוויחה גם מקיפולים וגם מהשוואות של ידיים חלשות. אם יעלו בחזרה חזק, לא מתאהבים ביד. ${moneyPlan.explanation}`, assessment);
      reasons.push(bluff.reason);
    } else if (context.kind === 'foldedToHero' && (late || position === 'smallBlind') && score >= 30 &&
      assessment.scenario.bluffFriendly && opponents <= 2 && stealPlan && stealPlan.viable) {
      /* גניבה גם מהבליינד הקטן מול הגדול, וגם בשולחן מלא: נשארו רק
         הבליינדים. הגודל נבחר לפי קופה וערימות הבליינדים, לא קבוע. */
      moneyPlan = stealPlan;
      action = 'raise'; sizing = stealPlan.sizing;
      title = `העלאת בלוף ל־${sizing} — שיקפלו את הבליינדים`; confidence = 'בינונית';
      bluff = bluffVerdict('steal',
        `כן לבלף כאן: כולם קיפלו עד אליך, נשארו רק הבליינדים, והם במצב הזה מקפלים הרבה. ${stealPlan.explanation}`,
        stealPlan.assessment, stealPlan);
      reasons.push(bluff.reason);
    } else if (context.kind === 'limped' && late && score >= 38 &&
      squeezePlan && squeezePlan.viable) {
      moneyPlan = squeezePlan;
      action = 'raise'; sizing = squeezePlan.sizing;
      title = `העלאת בלוף לכ־${sizing} — שיקפלו הלימפרים`; confidence = 'נמוכה־בינונית';
      bluff = bluffVerdict('squeeze',
        `אפשר לבלף בלחץ: אף אחד לא העלה, הטווח של הלימפרים חלש ומוגבל, ואתה מדבר מאוחר. אם ישוו, עדיין יש ליד סיכוי להשתפר. ${squeezePlan.explanation}`,
        squeezePlan.assessment, squeezePlan);
      reasons.push(bluff.reason);
    } else if (facingRaise && score >= 66 && (late || position === 'smallBlind' || position === 'bigBlind' || score >= 75) &&
      (table.scenario.id !== 'strong-range' || score >= 75)) {
      /* AQ מהכפתור מול העלאה הוא העלאה בחזרה, לא רק השוואה. קודם
         התנאי על גודל ההימור יחסית לקופה כמעט תמיד נכשל מהכפתור
         ועבר מהבליינד הגדול — בדיוק הפוך מהמיקום. מול טווח חזק
         AQ רק משווה, ורק AK ומעלה מעלה בחזרה. */
      moneyPlan = valueSizingPlan('threeBet', Math.max(a.equity, 0.58));
      action = 'raise'; sizing = moneyPlan.sizing;
      title = `העלאת ערך בחזרה לכ־${sizing} — שישוו`; confidence = 'בינונית';
      bluff = bluffVerdict('value', `היד חזקה מספיק להעלות בחזרה מהמיקום הזה, לא רק להשוות ולתת ליריב להוביל את היד. ${moneyPlan.explanation}`, assessment);
      reasons.push(bluff.reason);
    } else if (facingRaise && ['likely', 'possible'].includes(opponentBluff.kind) &&
      score >= defendThreshold - 4 && adjustedRequired <= opponentBluff.probability + 0.04) {
      action = 'call'; sizing = callAmount; title = `להשוות ${callAmount} — ייתכן שמבלפים אותך`; confidence = 'נמוכה־בינונית';
      bluff = bluffVerdict('no', 'לא מעלים בחזרה כאן: אם חלק גדול מהטווח הוא בלוף/גניבה, השוואה משאירה את הבלופים ביד.', assessment);
      reasons.push(bluff.reason);
    } else if (facingRaise && score >= defendThreshold && effectiveEquity >= adjustedRequired + (late ? 0.02 : 0.05)) {
      action = 'call'; sizing = callAmount; title = `להשוות ${callAmount}`; confidence = 'בינונית';
      bluff = bluffVerdict('no', 'לא לבלף מול העלאה עם יד שיכולה להשוות בנוחות; שומרים את הבלוף למצב עם יותר קיפולים.', assessment);
      reasons.push(`אחרי הפחתת טווח המעלה, הסיכוי לנצח כ־${Math.round(effectiveEquity * 100)}% עדיין גבוה מהמחיר במרווח מספיק כדי להשוות ולא להעלות.`);
      reasons.push(bluff.reason);
    } else if (noRaise && position === 'bigBlind') {
      action = 'check'; title = 'לעשות צ׳ק ולראות פלופ בלי להשוות עוד'; confidence = 'בינונית';
      bluff = bluffVerdict('no',
        assessment.badSpot
          ? 'לא לבלף כאן: היריבים במצב הזה לא מקפלים מספיק, והצ׳ק נותן פלופ בחינם.'
          : 'לא צריך לבלף כאן: הצ׳ק נותן פלופ בחינם, והיד חלשה מדי ללחץ.',
        assessment);
      reasons.push(bluff.reason);
    } else if (context.kind === 'limped' && bet <= BIG_BLIND &&
      score >= (position === 'smallBlind' ? 32 : openThreshold - (late ? 10 : 6))) {
      action = 'call'; sizing = callAmount; title = `להשוות ${callAmount} ולראות פלופ`; confidence = 'נמוכה־בינונית';
      bluff = bluffVerdict('no', 'לא לבלף כאן: המחיר קטן והיד יכולה לראות פלופ, אבל היא לא חזקה מספיק ללחץ מול כמה יריבים.', assessment);
      reasons.push(bluff.reason);
    } else if (bet > 0) {
      action = 'fold'; title = facingRaise ? 'לקפל מול ההעלאה' : 'לקפל ולא לפתוח';
      confidence = score < openThreshold - 12 ? 'גבוהה' : 'בינונית';
      bluff = bluffVerdict('no',
        facingRaise
          ? 'לא לבלף מול מי שכבר העלה והראה כוח; הסיפור לא אמין והסיכוי לקיפול נמוך מדי.'
          : assessment.badSpot
            ? 'לא לבלף כאן: היריבים לא מקפלים מספיק או שיש יותר מדי יריבים מאחוריך.'
            : 'לא לבלף כאן: היד והמיקום לא מצדיקים לסכן צ׳יפים בשביל הבליינדים.',
        assessment);
      reasons.push(bluff.reason);
    } else {
      action = 'check'; title = 'לעשות צ׳ק'; confidence = 'בינונית';
      bluff = bluffVerdict('no', 'לא לבלף כאן; אין צורך לסכן צ׳יפים כשאפשר לראות את הרחוב הבא בחינם.', assessment);
      reasons.push(bluff.reason);
    }
  } else {
    const equityPct = Math.round(a.equity * 100);
    reasons.push(`היד האישית שלך: ${a.ownHand.text}. ${relativeStrengthText({ equity: effectiveEquity, opponents, facingBet: bet > 0 })}.`);
    reasons.push(a.texture);
    if (a.draw.labels.length) reasons.push(`${a.draw.labels.join(' + ')}; כ־${a.draw.outs} קלפים יכולים לשפר משמעותית את היד.`);
    reasons.push(`סיכוי משוער מול ${opponents} ${opponents === 1 ? 'יריב אקראי פעיל' : 'יריבים אקראיים פעילים'}: כ־${equityPct}%.`);
    if (bet > 0) reasons.push(`המחיר דורש כ־${Math.round(required * 100)}% סיכוי מיידי וכ־${Math.round(adjustedRequired * 100)}% אחרי התאמה לערימות (${callAmount} הם ${Math.round(money.callShare * 100)}% מהערימה שלך, נשאר לך ${money.heroBehindAfterCall}). מי שהימר חזק מיד אקראית, לכן הסיכוי לנצח הוא כ־${Math.round(effectiveEquity * 100)}%.`);
    if (opponents >= 3) reasons.push('מול כמה יריבים מבלפים פחות ודורשים יד חזקה יותר להעלאה.');

    const assessment = bluffAssessment();
    const strongDraw = table.street < 3 && (a.draw.flushOuts >= 7 || a.draw.straightOuts >= 8 || (a.draw.drawOuts >= 8 && a.draw.labels.length > 0));
    const someDraw = table.street < 3 && a.draw.outs >= 5;
    const semiPlan = strongDraw ? bluffSizingPlan('semi', a.equity) : null;
    const pureBluffPlan = bet === 0 ? bluffSizingPlan('bluff', effectiveEquity) : null;
    const riverBluffPlan = bet > 0 && table.street === 3 ? bluffSizingPlan('bluff', effectiveEquity) : null;
    /* צ׳ק מול הימור תלוי גם בעומק: ב־SPR נמוך יד בינונית־חזקה
       צריכה ללחוץ ולהתחייב לפני שהלוח משתנה; ב־SPR גבוה אותה יד
       בדיוק מעדיפה שליטה בקופה, כי עוד הרבה כסף יכול להיכנס. */
    const baseValueThreshold = table.scenario.id === 'limped-calling-station' ? 0.55
      : table.scenario.bluffFriendly ? (late && opponents === 1 ? 0.56 : 0.6) : 0.63;
    const valueThreshold = baseValueThreshold +
      (money.spr < 1.5 ? -0.04 : money.spr > 8 && table.scenario.id !== 'limped-calling-station' ? 0.025 : 0) +
      (money.heroStack <= pot * 0.75 ? -0.02 : 0);
    if (bet === 0) {
      if (strongDraw && a.equity < 0.72 && semiPlan && semiPlan.viable) {
        /* משיכת צבע עם אוברקרדים יכולה להיות מעל 57% מול אקראי, אבל
           זה עדיין חצי־בלוף, לא הימור ערך עם יד מוכנה. */
        moneyPlan = semiPlan;
        action = 'raise'; sizing = semiPlan.sizing;
        title = `חצי־בלוף של ${sizing} — שיקפלו או תשתפר`; confidence = 'בינונית';
        bluff = bluffVerdict('semi',
          `כן לבלף כחצי־בלוף: ${context.kind === 'checkedToHero' ? 'כולם עשו צ׳ק עד אליך' : 'אין הימור לפניך'}, יש משיכה עם כ־${a.draw.outs} אאוטים, והיריבים במצב הזה מקפלים מספיק. גם אם ישוו, אפשר להשתפר. ${semiPlan.explanation}`,
          semiPlan.assessment, semiPlan);
        reasons.push(bluff.reason);
      } else if (a.equity >= valueThreshold) {
        moneyPlan = strongDraw && a.equity < 0.72 && semiPlan && semiPlan.viable
          ? semiPlan
          : valueSizingPlan(a.equity < 0.64 ? 'thin' : 'value', a.equity);
        action = 'raise';
        sizing = moneyPlan.sizing;
        title = strongDraw && a.equity < 0.72 ? `חצי־בלוף של ${sizing} — שיקפלו או תשתפר` : a.equity < 0.64 ? `ערך דק של ${sizing} — שישוו, וקיפול גם טוב` : `הימור ערך של ${sizing} — שישוו`;
        confidence = a.equity >= 0.72 ? 'גבוהה' : 'בינונית';
        bluff = strongDraw && a.equity < 0.72
          ? bluffVerdict('semi', `חצי־בלוף: ההימור מרוויח מקיפולים, וגם אם ישוו המשיכה יכולה להשתפר. זה לא הימור ערך של יד מוכנה.${semiPlan && semiPlan.viable ? ` ${semiPlan.explanation}` : ''}`, semiPlan && semiPlan.viable ? semiPlan.assessment : bluffAssessment(sizing), semiPlan && semiPlan.viable ? semiPlan : null)
          : a.equity < 0.64
            ? bluffVerdict('thin', `ערך דק: היד מובילה במעט, וההימור מרוויח גם מקיפולים של ידיים עם סיכוי וגם מהשוואה של ידיים חלשות. זו לא יד חזקה מאוד; מול העלאה חזקה שוקלים קיפול. ${moneyPlan.explanation}`, assessment)
            : bluffVerdict('value', `לא בלוף: היד מובילה מספיק כדי לקבל השוואה מידיים חלשות יותר. ${moneyPlan.explanation}`, assessment);
        reasons.push(bluff.reason);
      } else if (a.equity <= 0.4 && opponents <= 2 &&
        pureBluffPlan && pureBluffPlan.viable &&
        table.scenario.bluffFriendly &&
        (assessment.scareCard || (assessment.dryBoard && context.kind === 'checkedToHero') || assessment.blockers.length)) {
        moneyPlan = pureBluffPlan;
        action = 'raise'; sizing = pureBluffPlan.sizing;
        title = `הימור בלוף של ${sizing} — שיקפלו`; confidence = 'נמוכה־בינונית';
        const story = assessment.scareCard
          ? 'הקלף האחרון מפחיד ומתאים ליד חזקה שאתה מייצג'
          : assessment.dryBoard
            ? 'הלוח יבש וקשה ליריבים להחזיק יד שיכולה להשוות בנוחות'
            : context.kind === 'firstToAct'
              ? 'אתה מדבר ראשון והלוח מתאים ליד חזקה שאתה מייצג'
              : 'הצ׳קים לפניך מראים טווח חלש ומוגבל';
        bluff = bluffVerdict('bluff',
          `כן לבלף עכשיו: ${story}${assessment.blockers.length ? `, ו${assessment.blockers[0]}` : ''}. ${pureBluffPlan.explanation}`,
          pureBluffPlan.assessment, pureBluffPlan);
        reasons.push(bluff.reason);
      } else {
        action = 'check'; title = 'לעשות צ׳ק'; confidence = a.equity < 0.38 ? 'גבוהה' : 'בינונית';
        bluff = bluffVerdict('no',
          opponents >= 3
            ? 'לא לבלף כאן: מול כמה יריבים מישהו כמעט תמיד ישווה, והצ׳ק חינם.'
            : !table.scenario.bluffFriendly
              ? 'לא לבלף כאן: היריבים במצב הזה משווים הרבה או מייצגים טווח חזק, אז בלוף יישרף. צ׳ק שומר צ׳יפים.'
              : someDraw
                ? 'לא לבלף עכשיו: המשיכה לא חזקה מספיק והסיכוי לקיפול לא מצדיק את המחיר; עדיף קלף חינם.'
                : 'לא לבלף כאן: אין משיכה, חוסם או סיפור מספיק אמין, והצ׳ק חינם.',
          assessment);
        reasons.push(bluff.reason);
      }
    } else if (['likely', 'possible'].includes(opponentBluff.kind) && a.category === 1 && effectiveEquity < 0.8 &&
      opponentBluff.probability >= adjustedRequired + 0.03 && effectiveEquity >= adjustedRequired - 0.04) {
      action = 'call'; sizing = callAmount; title = `להשוות ${callAmount} ולתפוס בלוף אפשרי`;
      confidence = opponentBluff.kind === 'likely' ? 'בינונית' : 'נמוכה־בינונית';
      bluff = bluffVerdict('no', 'לא מעלים כאן: העלאה תקפל בעיקר את הבלופים שאתה רוצה לתפוס ורק ערך ישווה לה.', assessment);
      reasons.push(bluff.reason);
    } else if (effectiveEquity >= 0.62 && effectiveEquity >= adjustedRequired + 0.14) {
      moneyPlan = strongDraw && effectiveEquity < 0.72 && semiPlan && semiPlan.viable
        ? semiPlan
        : valueSizingPlan(effectiveEquity < 0.7 ? 'thin' : 'value', effectiveEquity);
      action = 'raise';
      sizing = moneyPlan.sizing;
      title = strongDraw && effectiveEquity < 0.72 ? `חצי־בלוף לכ־${sizing} — שיקפלו או תשתפר` : effectiveEquity < 0.7 ? `ערך דק לכ־${sizing} — שישוו, וקיפול גם טוב` : `העלאת ערך לכ־${sizing} — שישוו`;
      confidence = effectiveEquity >= 0.78 ? 'גבוהה' : 'בינונית';
      bluff = strongDraw && effectiveEquity < 0.72
        ? bluffVerdict('semi', `חצי־בלוף בהעלאה: מרוויח מקיפולים, ואם ישוו המשיכה עדיין יכולה להשתפר.${semiPlan && semiPlan.viable ? ` ${semiPlan.explanation}` : ''}`, semiPlan && semiPlan.viable ? semiPlan.assessment : bluffAssessment(sizing), semiPlan && semiPlan.viable ? semiPlan : null)
        : effectiveEquity < 0.7
          ? bluffVerdict('thin', `ערך דק בהעלאה: מובילים במעט מול הטווח שמהמר, וגובים מידיים חלשות ומגנים מפני משיכות. זו לא יד שמתחייבים איתה בכל מחיר. ${moneyPlan.explanation}`, assessment)
          : bluffVerdict('value', `לא בלוף: הסיכוי לנצח גבוה מהמחיר בפער מספיק כדי לגבות ערך ולהגן מפני משיכות. ${moneyPlan.explanation}`, assessment);
      reasons.push(bluff.reason);
    } else if (strongDraw && late && opponents <= 2 && bet <= pot * 0.42 &&
      semiPlan && semiPlan.viable) {
      moneyPlan = semiPlan;
      action = 'raise'; sizing = semiPlan.sizing;
      title = `חצי־בלוף לכ־${sizing} — שיקפלו או תשתפר`; confidence = 'נמוכה־בינונית';
      bluff = bluffVerdict('semi',
        `כן לחצי־בלוף בהעלאה: ההימור לפניך קטן יחסית, יש משיכה חזקה, והיריב במצב הזה יכול לקפל ידיים בינוניות. אם ישווה, עדיין יש אאוטים. ${semiPlan.explanation}`,
        semiPlan.assessment, semiPlan);
      reasons.push(bluff.reason);
    } else if (table.street === 3 && effectiveEquity <= 0.32 && late && opponents === 1 &&
      bet <= pot * 0.38 && (assessment.scareCard || assessment.blockers.length) &&
      riverBluffPlan && riverBluffPlan.viable) {
      /* בדיקת הבלוף נעשית על הגודל האמיתי שיומלץ, לפי קופה וערימות. */
      moneyPlan = riverBluffPlan;
      action = 'raise'; sizing = riverBluffPlan.sizing;
      title = `העלאת בלוף לכ־${sizing} — שיקפלו`; confidence = 'נמוכה';
      bluff = bluffVerdict('bluff',
        `בלוף ריבר רק כאן: יריב אחד, הימור קטן, קלף מפחיד או חוסם, וטווח שנראה מוגבל. מול הימור גדול או תחנת השוואות זה היה קיפול. ${riverBluffPlan.explanation}`,
        riverBluffPlan.assessment, riverBluffPlan);
      reasons.push(bluff.reason);
    } else if (effectiveEquity >= adjustedRequired + 0.05) {
      action = 'call'; sizing = callAmount; title = `להשוות ${callAmount}`;
      confidence = effectiveEquity >= adjustedRequired + 0.12 ? 'בינונית' : 'נמוכה־בינונית';
      bluff = bluffVerdict('no', 'לא לבלף כאן: היד מספיק טובה להשוואה, והעלאה תקפל בעיקר ידיים שאתה מנצח ורק ידיים חזקות ישוו לה.', assessment);
      reasons.push('הסיכוי מול טווח המהמר עדיין גבוה מהמחיר שצריך להשוות.');
      reasons.push(bluff.reason);
    } else if (table.street < 3 && money.callShare < 0.65 &&
      ((a.draw.outs >= 8 && bet <= pot * (money.futureMoney >= callAmount * 3 ? 0.45 : 0.32)) ||
       (a.draw.outs >= 6 && bet <= pot * (money.futureMoney >= callAmount * 3 ? 0.3 : 0.22)))) {
      action = 'call'; sizing = callAmount; title = `להשוות ${callAmount} בגלל המשיכה`; confidence = 'נמוכה';
      bluff = bluffVerdict('no', 'לא לבלף בהעלאה כאן: היריב לא מקפל מספיק במצב הזה, אבל המחיר קטן מספיק לראות עוד קלף עם המשיכה.', assessment);
      reasons.push(bluff.reason);
    } else {
      action = 'fold'; title = 'לקפל'; confidence = effectiveEquity < adjustedRequired - 0.08 ? 'גבוהה' : 'בינונית';
      bluff = bluffVerdict('no',
        !table.scenario.bluffFriendly
          ? 'לא לבלף כאן: מי שהימר במצב הזה משווה הרבה או מייצג כוח, ואין מרווח מספיק מעל המחיר. קיפול חוסך צ׳יפים.'
          : opponents >= 3
            ? 'לא לבלף מול כמה יריבים אחרי הימור; מישהו ישווה. הסיכוי נמוך מהמחיר, אז מקפלים.'
            : 'לא לבלף כאן: ההימור והסיפור של היריב חזקים מדי, ואין לך משיכה או חוסם שמצדיקים העלאה.',
        assessment);
      reasons.push(bluff.reason);
    }
  }
  /* גודל המלצה לא יכול לעבור את הערימה: העלאה מעבר לערימה היא
     אול־אין על כל הערימה, והכותרת/החשבון חייבים לומר את זה. */
  if (action === 'raise' && sizing <= (table.currentBet || 0)) {
    /* הערימה קצרה מכדי להעלות מעל ההימור: זו לא העלאה, אלא
       השוואת אול־אין על מה שיש — או צ׳ק אם אין הימור לפניך. */
    action = bet > 0 ? 'call' : 'check';
    sizing = bet > 0 ? callAmount : 0;
    title = bet > 0 ? `להשוות ${callAmount} · אול־אין` : 'לעשות צ׳ק';
    moneyPlan = null;
    reasons.push('הערימה שלך קצרה מכדי להעלות מעל ההימור הנוכחי, ולכן הפעולה האמיתית היא השוואת אול־אין על כל מה שנשאר.');
  }
  if (action === 'raise') {
    const maxTotal = (table.heroCommitted || 0) + tableSession.heroStack;
    if (sizing > maxTotal) {
      title = title.replace(String(sizing), String(maxTotal));
      sizing = maxTotal;
    }
    if (sizing >= maxTotal && tableSession.heroStack > 0 && !title.includes('אול־אין')) {
      title += ' · אול־אין';
      reasons.push('זה אול־אין: כל הערימה נכנסת, ואם ישוו פותחים את כל הקלפים עד הצגה בלי החלטות נוספות.');
    }
    if (!bluff.sizingPlan) {
      const capped = bluffAssessment(sizing);
      bluff = { ...bluff, estimatedFoldEquity: capped.estimatedFoldEquity, neededFoldEquity: capped.neededFoldEquity };
    }
  }
  if (action === 'call' && sizing > callAmount) {
    title = title.replace(String(sizing), String(callAmount)) + ' · אול־אין';
    sizing = callAmount;
    reasons.push('זו השוואת אול־אין על חלק מההימור: העודף שלא כוסה חוזר למהמר, ופותחים את כל הקלפים עד הצגה.');
  }
  const raiseIntent = raiseIntentFor({ action, sizing, bluff, moneyPlan, money });
  if (raiseIntent) reasons.push(raiseIntent.detailText);
  const equityDetail = buildEquityBreakdown({ action, opponents, required, adjustedRequired, rangeDiscount, noPairDiscount, multiwayDiscount, opponentBluff, effectiveEquity });
  const frame = buildDecisionFrame({ action, sizing, bluff, opponentBluff, effectiveEquity, required, opponents, moneyPlan, money, adjustedRequired });
  reasons.push(frame.text);
  /* בלי משפט כפול בהסבר: אותו משפט לא מופיע פעמיים. */
  const seenSentences = new Set();
  for (let i = 0; i < reasons.length; i += 1) {
    const kept = reasons[i].split('. ').filter((sentence) => {
      const key = sentence.trim();
      if (!key || seenSentences.has(key)) return false;
      seenSentences.add(key); return true;
    });
    if (kept.length) reasons[i] = kept.join('. ');
    else { reasons.splice(i, 1); i -= 1; }
  }
  return { action, sizing, title, confidence, personalHand: a.ownHand, relativeStrength: relativeStrengthText({ equity: effectiveEquity, opponents, facingBet: bet > 0 }), reasons, required, adjustedRequired, money, moneyPlan, raiseIntent, bluff, bluffSizing: bluff.sizingPlan || null, opponentBluff, effectiveEquity, equityDetail, activeOpponents: opponents, frame };
}
function actionFamily(action) {
  return action === 'raise' ? 'aggressive' : action === 'fold' ? 'fold' : 'passive';
}
function showdownResult() {
  const heroScore = bestHand([...table.hero, ...table.board]);
  const scores = table.opponents.slice(0, tableSettings.opponents)
    .map((hand) => bestHand([...hand, ...table.board]));
  let bestOpponent = null;
  let bestOpponentIndex = 0;
  activeOpponentSeats().forEach((seat) => {
    const score = scores[seat - 1];
    if (!bestOpponent || compareScores(score, bestOpponent) > 0) {
      bestOpponent = score;
      bestOpponentIndex = seat - 1;
    }
  });
  const cmp = compareScores(heroScore, bestOpponent);
  const heroCategory = CATEGORY_NAMES[heroScore[0]];
  const opponentCategory = CATEGORY_NAMES[bestOpponent[0]];
  const allScores = [heroScore, ...scores];
  const eligibleSeats = [...(table.folded ? [] : [0]), ...activeOpponentSeats()];
  const winningScore = eligibleSeats.reduce(
    (best, seat) => compareScores(allScores[seat], allScores[best]) > 0 ? seat : best,
    eligibleSeats[0]
  );
  const winners = eligibleSeats.filter((seat) => compareScores(allScores[seat], allScores[winningScore]) === 0);
  const winnerCategory = CATEGORY_NAMES[allScores[winningScore][0]];
  const winnerTitle = winners.includes(0)
    ? (winners.length > 1 ? 'חלוקת קופה — גם אתה זכית' : 'זכית בקופה!')
    : winners.length > 1
      ? `${winners.map(seatName).join(' ו')} חלקו את הקופה`
      : `${seatName(winners[0])} זכה בקופה`;
  let text;
  if (table.folded) {
    /* מי שקיפל לא יכול לזכות, גם אם היד שלו הייתה החזקה ביותר.
       מציגים בנפרד מי ניצח בפועל ומה היה קורה אילו נשאר. */
    const hypothetical = cmp > 0
      ? `היד שקיפלת (${heroCategory}) הייתה החזקה ביותר אילו נשארת, אבל קיפול מוותר על הקופה`
      : cmp < 0
        ? `היד שקיפלת (${heroCategory}) הייתה מפסידה גם אילו נשארת`
        : `היד שקיפלת (${heroCategory}) הייתה מתחלקת בקופה אילו נשארת`;
    const actual = winners.length > 1
      ? `${winners.map(seatName).join(' ו')} חלקו את הקופה עם ${winnerCategory}`
      : `${seatName(winners[0])} ניצח עם ${winnerCategory}`;
    text = `צפית עד הסוף אחרי קיפול ב${STREET_NAMES[table.foldedStreet]}. בפועל ${actual}. ${hypothetical}.`;
  } else {
    text = winners.length > 1
      ? `חלוקת קופה בהצגת הקלפים: ${winners.map(seatName).join(' ו')} עם ${winnerCategory}.`
      : cmp > 0 ? 'ניצחת בהצגת הקלפים.' : 'היריב החזק ביותר ניצח בהצגת הקלפים.';
  }
  return { heroCategory, opponentCategory, bestOpponentIndex, text, winners, winnerCategory, winnerTitle };
}
function aggressiveAmount(rec) {
  /* הסכום שעל הכפתור הוא הסכום שיושלם בלחיצה, גם כשההמלצה מוסתרת.
     כשההמלצה גלויה והיא העלאה, משתמשים בגודל המומלץ; אחרת גודל קבוע
     וברור מראש, בלי לחשוף את ההמלצה דרך הסכום. */
  const maxTotal = (table.heroCommitted || 0) + tableSession.heroStack;
  if (tableSettings.showAdvice && rec && rec.action === 'raise') return Math.min(rec.sizing, maxTotal);
  /* גם כפתור ההעלאה הכללי (כשההמלצה מוסתרת או בוחרים אחרת) תלוי
     בקופה ובערימות, בלי לדלוף את חוזק היד: גודל רגיל יחסית לקופה,
     חתוך למה שיריב יכול להשוות, ואול־אין במקום להשאיר מאחור מעט. */
  const money = moneyContext();
  const opponentTotals = activeOpponentStackInfo(0).map((o) => o.maxTotal);
  const usefulMaxTotal = Math.min(maxTotal,
    opponentTotals.length ? Math.max(...opponentTotals) : maxTotal);
  let target = table.currentBet > 0
    ? Math.max(table.currentBet * 2.6, tableSettings.pot * 0.65)
    : Math.max(BIG_BLIND, tableSettings.pot * 0.55);
  if (money.heroStack <= tableSettings.pot * 1.2) target = usefulMaxTotal;
  target = Math.min(usefulMaxTotal, table.street === 0 ? Math.round(target) : roundChips(target));
  const risk = Math.max(0, target - money.heroCommitted);
  const behind = money.heroStack - risk;
  if (behind > 0 && behind < Math.max(BIG_BLIND * 1.5, tableSettings.pot * 0.25)) {
    target = usefulMaxTotal;
  }
  return target;
}
/* גבולות העלאה חוקיים: מינימום לפי גודל ההימור/ההעלאה שלפניך,
   מקסימום הוא כל הערימה שלך. אם הערימה לא עוברת את ההימור הנוכחי
   אי אפשר להעלות — זו רק השוואת אול־אין, והכפתור מבצע אותה ישירות.
   אם המינימום החוקי מעל הערימה, אול־אין מתחת למינימום מותר. */
function raiseBounds() {
  const heroCommitted = table ? (table.heroCommitted || 0) : 0;
  const heroStack = tableSession ? tableSession.heroStack : STARTING_STACK;
  const maxTotal = heroCommitted + heroStack;
  const currentBet = table ? (table.currentBet || 0) : 0;
  const canRaise = heroStack > 0 && maxTotal > currentBet;
  let minTotal;
  if (currentBet > heroCommitted) {
    const lastRaiseSize = table.street === 0
      ? Math.max(BIG_BLIND, currentBet - BIG_BLIND)
      : Math.max(BIG_BLIND, currentBet);
    minTotal = currentBet + lastRaiseSize;
  } else {
    minTotal = heroCommitted + BIG_BLIND;
  }
  if (minTotal > maxTotal) minTotal = maxTotal;
  return { canRaise, minTotal, maxTotal, currentBet, heroCommitted, heroStack };
}
function clampRaiseAmount(amount) {
  const bounds = raiseBounds();
  if (!bounds.canRaise) return bounds.maxTotal;
  const value = Math.round(Number(amount));
  if (!Number.isFinite(value)) return bounds.minTotal;
  return Math.max(bounds.minTotal, Math.min(bounds.maxTotal, value));
}
/* תצוגה מקדימה חיה של הסכום החופשי: כל פעולה מתחשבת בקופה ובכסף
   שיש לך וליריבים — כמה מסכנים, כמה נשאר, כמה יריב צריך להוסיף,
   וסיכוי קיפול נדרש מול משוער לאותו גודל בדיוק. */
function raisePreviewText(amount, rec = null) {
  const bounds = raiseBounds();
  const total = clampRaiseAmount(amount);
  const risk = Math.max(0, total - bounds.heroCommitted);
  const behind = Math.max(0, bounds.heroStack - risk);
  const pot = Math.max(1, tableSettings.pot || 0);
  const opponents = activeOpponentStackInfo(total);
  const opponentCall = opponents.length ? Math.max(...opponents.map((o) => o.callAdditional)) : 0;
  const assessment = bluffAssessment(total);
  const allIn = total >= bounds.maxTotal && bounds.heroStack > 0;
  const fit = tableSettings.showAdvice ? raiseAmountFitText(total, rec) : '';
  const intent = tableSettings.showAdvice && rec && rec.raiseIntent ? ` · ${rec.raiseIntent.label}` : '';
  return `${allIn ? 'אול־אין · ' : ''}מסכן עוד ${risk} (${Math.round(risk / pot * 100)}% מהקופה ${tableSettings.pot} · ${bounds.heroStack ? Math.round(risk / bounds.heroStack * 100) : 0}% מהערימה שלך) · נשאר לך ${behind} · ערימות יריבים ${opponents.map((o) => o.stackBehind).join('/') || bounds.heroStack} · יריב צריך להוסיף עד ${opponentCall} · צריך קיפול כ־${Math.round(assessment.neededFoldEquity * 100)}% · משוער כ־${Math.round(assessment.estimatedFoldEquity * 100)}%${intent}${fit ? ` · ${fit}` : ''}`;
}
/* תצוגת מחיר ההשוואה בפאנל האישור: כל פעולה מתחשבת בקופה ובכסף
   שיש לך וליריבים — כמה משווים, אחוז מהקופה ומהערימה שלך, כמה
   נשאר לך, קופה ו־SPR אחרי ההשוואה, ומה המחיר דורש. סיכוי לנצח
   וקריאת בלוף מוצגים רק כשההמלצה גלויה, כדי לא לדלוף אותה. */
function callPreviewText(rec) {
  const money = (rec && rec.money) || moneyContext();
  const amount = money.callAmount;
  const pot = Math.max(1, money.pot);
  const allIn = money.allInCall;
  const parts = [
    `${allIn ? 'אול־אין · ' : ''}משלם ${amount} (${Math.round(amount / pot * 100)}% מהקופה ${money.pot} · ${money.heroStack ? Math.round(amount / money.heroStack * 100) : 0}% מהערימה שלך ${money.heroStack})`,
    `נשאר לך ${money.heroBehindAfterCall}`,
    `קופה אחרי ההשוואה ${money.potAfterCall}`,
    `SPR אחרי כ־${money.sprAfterCall.toFixed(1)}`
  ];
  if (rec) {
    parts.push(`מחיר דורש כ־${Math.round(rec.required * 100)}% סיכוי` +
      (Math.abs((rec.adjustedRequired ?? rec.required) - rec.required) >= 0.005
        ? `, משוער לערימות כ־${Math.round(rec.adjustedRequired * 100)}%` : ''));
    if (tableSettings.showAdvice) {
      parts.push(rec.equityDetail ? rec.equityDetail.short : `סיכוי לנצח כ־${Math.round(rec.effectiveEquity * 100)}%`);
      if (rec.opponentBluff && rec.opponentBluff.kind !== 'none') {
        parts.push(rec.opponentBluff.shortLabel);
      }
    }
  }
  if (allIn && money.bet > amount) {
    parts.push(`עודף ${money.bet - amount} שלא כוסה חוזר למהמר`);
  }
  return parts.join(' · ');
}
function runoutAllIn() {
  /* אול־אין סוגר את ההחלטות: פותחים את כל הקלפים עד הצגה,
     בלי הימורים נוספים מול ערימה ריקה ובלי "הימר 0". */
  table.allIn = true;
  table.street = 3;
  table.showdown = true;
  table.spectating = false;
  tableSettings.bet = 0;
  table.currentBet = 0;
  table.analysis = analyzeTable();
  settleCurrentHand('showdown');
  table.feedback += ' אול־אין: נפתחו כל הקלפים עד הצגת הקלפים, בלי החלטות נוספות.';
  announce(table.feedback);
  render();
}
function advanceTable(chosenAction, chosenRaiseAmount = null) {
  if (!table || table.folded || table.showdown) return;
  /* הגנה מפני פעולה לא חוקית: צ׳ק מול הימור הוא השוואה,
     וצ׳ק לפני הפלופ שלא מהבליינד הגדול הוא קיפול. */
  if (chosenAction === 'check' && tableSettings.bet > 0) chosenAction = 'call';
  if (chosenAction === 'check' && table.street === 0 && tableSettings.position !== 'bigBlind') chosenAction = 'fold';
  const rec = tableRecommendation();
  const streetName = STREET_NAMES[table.street];
  const boardText = visibleBoard().map(cardLabel).join(' ') || 'בלי קלפים משותפים';
  /* משוב מדויק גם בגודל: אותה פעולה בסכום אחר היא לא "כמו ההמלצה". */
  const adviceWasHidden = !tableSettings.showAdvice;
  raisePicker = null;
  callPicker = null;
  const chosenAmount = chosenAction === 'call' ? Math.min(tableSettings.bet, tableSession.heroStack)
    : chosenAction === 'raise' ? clampRaiseAmount(chosenRaiseAmount ?? aggressiveAmount(rec)) : 0;
  const recommendedAmount = ['call', 'raise'].includes(rec.action) ? rec.sizing : 0;
  const sameFamily = actionFamily(chosenAction) === actionFamily(rec.action);
  const matched = chosenAction === rec.action && chosenAmount === recommendedAmount;
  table.history.push({
    streetName, boardText, chosenAction, chosenAmount, recommendedAmount, recommended: rec.title, matched,
    situation: `${table.scenario.label} · ${table.actionContext.label}`,
    bluff: rec.bluff ? rec.bluff.label : '',
    opponentBluff: rec.opponentBluff && rec.opponentBluff.kind !== 'none' ? rec.opponentBluff.shortLabel : '',
    frame: rec.frame ? rec.frame.short : '',
    explanation: rec.reasons.join(' ')
  });
  table.feedbackKind = matched ? 'good' : sameFamily ? '' : 'bad';
  table.feedback = matched
    ? `בחרת כמו ההמלצה ב${streetName}: ${rec.title}. ${rec.frame.short}.`
    : sameFamily
      ? `בחרת אותה פעולה כמו ההמלצה ב${streetName}, אבל בסכום אחר: בחרת ${chosenAmount}, ההמלצה הייתה ${recommendedAmount} (${rec.title}). ${rec.frame.short}.`
      : `בחרת אחרת מההמלצה ב${streetName}. ההמלצה הייתה: ${rec.title}. ${rec.frame.short}. ${rec.bluff.reason}`;
  if (rec.equityDetail) table.feedback += ` ${rec.equityDetail.short}.`;
  /* המלצה מוסתרת נחשפת רק אחרי הלחיצה/אישור, במשוב — לא לפני הבחירה. */
  if (adviceWasHidden) table.feedback = `ההמלצה נחשפה אחרי הלחיצה. ${table.feedback}`;

  if (chosenAction === 'fold') {
    /* המלצה ישנה לא נשארת פתוחה אחרי קיפול; אפשר לפתוח שוב
       במפורש כדי לראות המלצה היפותטית כצופה. */
    tableSettings.showAdvice = false;
    setSeatAction(0, 'fold', 'קיפול');
    table.folded = true;
    table.foldedStreet = table.street;
    table.spectating = table.street < 3;
    table.feedback += table.street < 3
      ? ' יד הבאה בעוד 3 שניות, או אפשר לצפות עד הסוף.'
      : ' היד שלך סגורה, אבל אפשר להציג את קלפי היריבים כצופה ולראות מה היה קורה אילו נשארת.';
    announce('קיפלת. יד הבאה בעוד 3 שניות, או אפשר להשהות ולצפות עד סוף היד.');
    render(); return;
  }
  let allInRunout = false;
  if (chosenAction === 'check') {
    setSeatAction(0, 'check', 'צ׳ק');
    /* צ׳ק מהבליינד לא סוגר את הרחוב: אלוף שמדבר אחריך יכול להמר
       ערך, חצי־בלוף או בלוף, וההחלטה חוזרת אליך באותו רחוב. */
    if (table.street > 0 && table.actionContext.kind === 'firstToAct' && !table.checkResponseDone) {
      table.checkResponseDone = true;
      const decision = chooseChampionBettor({ afterHeroCheck: true });
      if (decision) {
        const paid = placeOpponentBet(decision.amount, decision.seat, decision.purpose);
        if (paid > 0) {
          activeOpponentSeats().forEach((seat) => {
            setSeatAction(seat, seat === table.bettorSeat ? 'bet' : 'check',
              seat === table.bettorSeat ? `הימור ${paid}${table.bettorAllIn ? ' · אול־אין' : ''}` : 'צ׳ק');
          });
          setSeatAction(0, 'turn', 'תורך');
          table.actionContext = {
            kind: 'betIntoHero', noRaise: false,
            label: `${seatName(table.bettorSeat)} הימר ${paid}${table.bettorAllIn ? ' · אול־אין' : ''} אחרי הצ׳ק שלך`,
            detail: table.scenario.detail
          };
          table.feedback += ` ${seatName(table.bettorSeat)} הימר ${paid} אחרי הצ׳ק שלך; ההחלטה חוזרת אליך באותו רחוב.`;
          table.analysis = analyzeTable();
          announce(table.feedback);
          render(); return;
        }
      }
      activeOpponentSeats().forEach((seat) => setSeatAction(seat, 'check', 'צ׳ק'));
      table.feedback += ' האלופים עשו צ׳ק אחריך.';
    }
  }
  if (chosenAction === 'call') {
    const bettorSeat = table.bettorSeat;
    const paid = takeFromStack(0, tableSettings.bet);
    tableSettings.pot += paid;
    table.heroCommitted = (table.heroCommitted || 0) + paid;
    if (paid < tableSettings.bet && bettorSeat) {
      /* השוואת אול־אין על חלק מההימור: העודף שלא כוסה חוזר למהמר,
         הוא לא נשאר בקופה ככסף שאף אחד לא יכול לזכות בו ביושר. */
      const excess = tableSettings.bet - paid;
      tableSettings.pot -= excess;
      addToStack(bettorSeat, excess);
      if (table.committedBySeat && table.committedBySeat[bettorSeat]) {
        table.committedBySeat[bettorSeat] = Math.max(0, table.committedBySeat[bettorSeat] - excess);
      }
      table.feedback += ` השווית אול־אין ${paid}; עודף ${excess} חזר ל${seatName(bettorSeat)}.`;
    }
    setSeatAction(0, 'call', `השוואה ל־${table.heroCommitted}${tableSession.heroStack === 0 ? ' · אול־אין' : ''}`);
    if (paid < tableSettings.bet && bettorSeat && table.committedBySeat && table.committedBySeat[bettorSeat]) {
      setSeatAction(bettorSeat, 'bet', `הימור ${table.committedBySeat[bettorSeat]}`);
    }
    if (tableSession.heroStack === 0 || (bettorSeat && stackForSeat(bettorSeat) === 0)) {
      if (bettorSeat) table.activeSeats = [bettorSeat];
      allInRunout = true;
    }
  }
  if (chosenAction === 'raise') {
    const raiseTo = chosenAmount;
    const previousCurrentBet = table.currentBet || 0;
    const heroPaid = takeFromStack(0, Math.max(0, raiseTo - (table.heroCommitted || 0)));
    tableSettings.pot += heroPaid;
    table.heroCommitted = (table.heroCommitted || 0) + heroPaid;
    if (table.heroCommitted <= previousCurrentBet) {
      /* כפתור העלאה עם ערימה קטנה מההימור הוא בעצם השוואת אול־אין
         על חלק מההימור, לא העלאה: העודף חוזר למהמר ופותחים הכול. */
      const bettorSeat = table.bettorSeat;
      const excess = previousCurrentBet - table.heroCommitted;
      if (excess > 0 && bettorSeat) {
        tableSettings.pot -= excess;
        addToStack(bettorSeat, excess);
        table.feedback += ` זו השוואת אול־אין על ${table.heroCommitted}, לא העלאה; עודף ${excess} חזר ל${seatName(bettorSeat)}.`;
      }
      setSeatAction(0, 'call', `השוואה אול־אין ל־${table.heroCommitted}`);
      if (excess > 0 && bettorSeat) setSeatAction(bettorSeat, 'bet', `הימור ${table.heroCommitted}`);
      if (bettorSeat) table.activeSeats = [bettorSeat];
      runoutAllIn(); return;
    }
    table.currentBet = table.heroCommitted;
    setSeatAction(0, previousCurrentBet > 0 || table.street === 0 ? 'raise' : 'bet',
      `${previousCurrentBet > 0 || table.street === 0 ? 'העלאה' : 'הימור'} ל־${table.heroCommitted}${tableSession.heroStack === 0 ? ' · אול־אין' : ''}`);
    /* תגובת האלופים אמיתית: כל אחד מחליט לפי היד שלו, המיקום,
       המחיר, הקופה והערימות — לקפל, להשוות או להעלות בחזרה.
       בלוף לא מקפל יד חזקה בהגרלה, וערך לא מקבל השוואה מכלום. */
    const potBeforeHero = Math.max(1, tableSettings.pot - heroPaid);
    const active = activeOpponentSeats();
    const decisions = active.map((seat) => championResponseDecision(seat, {
      heroTotal: table.heroCommitted,
      heroPaid,
      potBeforeHero,
      canRaise: (table.opponentRaisesThisStreet || 0) < 2
    }));
    const purposeRank = { value: 3, semi: 2, bluff: 1 };
    const raiser = decisions
      .filter((decision) => decision.action === 'raise')
      .sort((a, b) => (purposeRank[b.purpose] || 0) - (purposeRank[a.purpose] || 0))[0];
    if (raiser) {
      const raiserSeat = raiser.seat;
      const alreadyPaid = (table.committedBySeat && table.committedBySeat[raiserSeat]) || 0;
      const paid = takeFromStack(raiserSeat, Math.max(0, raiser.raiseTo - alreadyPaid));
      tableSettings.pot += paid;
      table.committedBySeat = { ...(table.committedBySeat || {}), [raiserSeat]: alreadyPaid + paid };
      table.currentBet = alreadyPaid + paid;
      tableSettings.bet = Math.max(0, table.currentBet - table.heroCommitted);
      table.bettorSeat = raiserSeat;
      table.opponentLastPurpose = raiser.purpose;
      table.opponentRaisesThisStreet = (table.opponentRaisesThisStreet || 0) + 1;
      active.forEach((seat) => {
        if (seat !== raiserSeat) setSeatAction(seat, 'fold', 'קיפול');
      });
      table.activeSeats = [raiserSeat];
      setSeatAction(raiserSeat, 'raise',
        `העלאה ל־${table.currentBet}${stackForSeat(raiserSeat) === 0 ? ' · אול־אין' : ''}`);
      setSeatAction(0, 'turn', 'תורך');
      table.actionContext = {
        kind: table.street === 0 ? 'raised' : 'betIntoHero', noRaise: false,
        label: `${seatName(raiserSeat)} העלה בחזרה ל־${table.currentBet}${stackForSeat(raiserSeat) === 0 ? ' · אול־אין' : ''}`,
        detail: table.scenario.detail
      };
      table.feedback += ` ${seatName(raiserSeat)} לא קיפל והעלה בחזרה ל־${table.currentBet}; ההחלטה חוזרת אליך באותו רחוב.`;
      table.analysis = analyzeTable();
      announce(table.feedback);
      render(); return;
    }

    const callers = decisions.filter((decision) => decision.action === 'call');
    if (!callers.length) {
      const wasBluff = rec.bluff && ['bluff', 'semi', 'steal', 'squeeze'].includes(rec.bluff.kind);
      table.endedByFold = true;
      tableSettings.showAdvice = false;
      table.foldWinText = wasBluff
        ? `הבלוף עבד: האלופים קיפלו ב${streetName}, וזכית בקופה בלי הצגת קלפים`
        : `האלופים קיפלו מול ההימור ב${streetName}, וזכית בקופה בלי הצגת קלפים`;
      table.feedback += ` ${table.foldWinText}.`;
      active.forEach((seat) => setSeatAction(seat, 'fold', 'קיפול'));
      tableSettings.bet = 0;
      settleCurrentHand('opponentsFolded');
      announce(table.feedback);
      render(); return;
    }

    /* כמה אלופים יכולים להשוות. מי שכבר השווה ברחוב משלים רק את
       ההפרש, ומי שקצר־ערימה משווה אול־אין על מה שיש לו. */
    const callerMaxTotals = callers.map((decision) =>
      ((table.committedBySeat && table.committedBySeat[decision.seat]) || 0) + stackForSeat(decision.seat));
    const effectiveRaiseTo = Math.min(table.heroCommitted, Math.max(...callerMaxTotals));
    if (effectiveRaiseTo < table.heroCommitted) {
      const excess = table.heroCommitted - effectiveRaiseTo;
      tableSettings.pot -= excess;
      addToStack(0, excess);
      table.heroCommitted = effectiveRaiseTo;
      table.currentBet = effectiveRaiseTo;
      table.feedback += ` ההשוואה כיסתה ${effectiveRaiseTo}; עודף ${excess} חזר אליך.`;
      setSeatAction(0, previousCurrentBet > 0 || table.street === 0 ? 'raise' : 'bet',
        `${previousCurrentBet > 0 || table.street === 0 ? 'העלאה' : 'הימור'} ל־${effectiveRaiseTo}${tableSession.heroStack === 0 ? ' · אול־אין' : ''}`);
    }
    const nextCommitted = {};
    callers.forEach((decision) => {
      const seat = decision.seat;
      const alreadyPaid = (table.committedBySeat && table.committedBySeat[seat]) || 0;
      const target = Math.min(effectiveRaiseTo, alreadyPaid + stackForSeat(seat));
      const paid = takeFromStack(seat, Math.max(0, target - alreadyPaid));
      tableSettings.pot += paid;
      nextCommitted[seat] = alreadyPaid + paid;
      setSeatAction(seat, 'call', `השוואה ל־${nextCommitted[seat]}${stackForSeat(seat) === 0 ? ' · אול־אין' : ''}`);
    });
    table.committedBySeat = nextCommitted;
    const callerSeats = callers.map((decision) => decision.seat);
    active.forEach((seat) => {
      if (!callerSeats.includes(seat)) setSeatAction(seat, 'fold', 'קיפול');
    });
    table.activeSeats = callerSeats;
    const callerNames = callerSeats.map(seatName).join(' ו');
    table.feedback += rec.bluff && ['bluff', 'semi', 'steal', 'squeeze'].includes(rec.bluff.kind)
      ? ` ${callerNames} ${callerSeats.length > 1 ? 'השוו' : 'השווה'}, אז הבלוף לא עבד מיד; ממשיכים לפי הקלפים שייפתחו.`
      : ` ${callerNames} ${callerSeats.length > 1 ? 'השוו' : 'השווה'} את ההימור.`;
    if (tableSession.heroStack === 0 || callerSeats.every((seat) => stackForSeat(seat) === 0)) {
      allInRunout = true;
    }
  }
  if (allInRunout) { runoutAllIn(); return; }
  if (table.street === 3) {
    table.showdown = true;
    tableSettings.bet = 0;
    settleCurrentHand('showdown');
    render(); return;
  }
  table.street += 1;
  setPostflopAction();
  table.analysis = analyzeTable();
  announce(`נפתח ${STREET_NAMES[table.street]}. ${table.actionContext.label}. ההמלצה התעדכנה לפי הקלפים והמצב.`);
  render();
}
function logSpectatorStreet() {
  /* רחוב הקיפול כבר נרשם כהחלטה; כל רחוב צפייה אחר נרשם פעם אחת,
     עם ההמלצה ההיפותטית וההסבר שלה, כדי שהיומן יראה את כל היד. */
  if (!table.folded || table.street === table.foldedStreet) return;
  if (table.spectatorLoggedStreets.includes(table.street)) return;
  const rec = tableRecommendation();
  table.spectatorLoggedStreets.push(table.street);
  table.history.push({
    streetName: STREET_NAMES[table.street],
    boardText: visibleBoard().map(cardLabel).join(' ') || 'בלי קלפים משותפים',
    chosenAction: 'spectator',
    situation: `${table.scenario.label} · ${table.actionContext.label}`,
    bluff: rec.bluff ? rec.bluff.label : '',
    opponentBluff: rec.opponentBluff && rec.opponentBluff.kind !== 'none' ? rec.opponentBluff.shortLabel : '',
    recommended: rec.title,
    matched: null,
    explanation: rec.reasons.join(' ')
  });
}
function spectatorStep() {
  /* צעד אחד כצופה: סוגר את הרחוב הנוכחי ביומן ופותח את הבא,
     או מציג קלפים אחרי הריבר. לא מחזיר את הלומד ליד. */
  logSpectatorStreet();
  if (table.street >= 3) {
    table.showdown = true;
    table.spectating = false;
    tableSettings.bet = 0;
    settleCurrentHand('showdown');
    table.feedbackKind = '';
    table.feedback = 'הגעת כצופה להצגת הקלפים.';
    return;
  }
  table.street += 1;
  setPostflopAction();
  table.analysis = analyzeTable();
  const rec = tableRecommendation();
  table.feedbackKind = '';
  table.feedback = tableSettings.showAdvice
    ? `כצופה נפתח ${STREET_NAMES[table.street]}: ${visibleBoard().map(cardLabel).join(' ')}. ${table.actionContext.label}. ההמלצה ההיפותטית אילו נשארת: ${rec.title}. ${rec.bluff.label}. ${rec.opponentBluff.shortLabel}. ${rec.reasons[rec.reasons.length - 1]}`
    : `כצופה נפתח ${STREET_NAMES[table.street]}: ${visibleBoard().map(cardLabel).join(' ')}. ${table.actionContext.label}. ההמלצה ההיפותטית מוסתרת; לחץ "הצג המלצה" כדי לראות אותה ואת ההסבר.`;
}
function continueAsSpectator(toEnd = false) {
  if (!table || !table.folded || table.showdown) return;
  if (toEnd) {
    while (!table.showdown) spectatorStep();
    table.feedback = 'הגעת כצופה לסוף היד.';
  } else {
    spectatorStep();
  }
  announce(table.feedback);
  render();
}
function revealNextStreet() {
  raisePicker = null;
  callPicker = null;
  if (!table || table.showdown) return;
  if (table.folded) { continueAsSpectator(false); return; }
  /* גם פתיחה בלי החלטה נרשמת ביומן עם ההמלצה של הרחוב שדולג,
     כדי שבכל מצב תהיה המלצה והסבר לכל רחוב. */
  const rec = tableRecommendation();
  table.history.push({
    streetName: STREET_NAMES[table.street],
    boardText: visibleBoard().map(cardLabel).join(' ') || 'בלי קלפים משותפים',
    chosenAction: 'skip',
    situation: `${table.scenario.label} · ${table.actionContext.label}`,
    bluff: rec.bluff ? rec.bluff.label : '',
    opponentBluff: rec.opponentBluff && rec.opponentBluff.kind !== 'none' ? rec.opponentBluff.shortLabel : '',
    recommended: rec.title,
    matched: null,
    explanation: rec.reasons.join(' ')
  });
  if (table.street >= 3) {
    setSeatAction(0, 'waiting', 'בלי החלטה');
    table.showdown = true; tableSettings.bet = 0; settleCurrentHand('showdown'); render(); return;
  }
  table.street += 1;
  setPostflopAction();
  table.analysis = analyzeTable();
  table.feedbackKind = '';
  table.feedback = tableSettings.showAdvice
    ? `נפתח ${STREET_NAMES[table.street]} בלי החלטה. ${table.actionContext.label}. קרא את ההמלצה החדשה לפי הלוח והמצב.`
    : `נפתח ${STREET_NAMES[table.street]} בלי החלטה. ${table.actionContext.label}. ההמלצה עדיין מוסתרת; בחר פעולה לפני החשיפה.`;
  announce(table.feedback);
  render();
}


/* v0.37.3 — שורת המלצה אחת: פעולה + סכום + סיבה של 3–5 מילים.
   הפירוט המלא עובר למגירה בלחיצה, כדי שלא יחתוך קלפים/כפתורים. */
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
function shortAdviceLine(rec) {
  if (!rec) return 'המלצה';
  const amount = Math.round(Number(rec.sizing) || 0);
  const allIn = String(rec.title || '').includes('אול־אין');
  let line;
  if (rec.action === 'fold') line = 'קיפול · המחיר גבוה מהסיכוי';
  else if (rec.action === 'check') line = 'צ׳ק · אין יתרון ברור כרגע';
  else if (rec.action === 'call') {
    const reason = /בלוף/.test(rec.title) ? 'ייתכן בלוף מולך'
      : /משיכה/.test(rec.title) ? 'מחיר טוב למשיכה' : 'סיכוי טוב למחיר';
    line = `השוואה ${amount} · ${reason}`;
  } else if (rec.raiseIntent?.kind === 'semi') line = `חצי־בלוף ל־${amount} · קיפול או שיפור`;
  else if (rec.raiseIntent?.kind === 'bluff') line = `בלוף ל־${amount} · שיקפלו בלי סיכון מיותר`;
  else if (rec.raiseIntent?.kind === 'thin') line = `ערך דק ל־${amount} · שישוו או יקפלו`;
  else line = `${tableSettings.bet > 0 ? 'העלאת ערך' : 'הימור ערך'} ל־${amount} · שישוו מיד חלשה`;
  if (allIn && !line.includes('אול־אין')) line += ' · אול־אין';
  return line.slice(0, 45);
}
function adviceDrawerHtml(rec, spectating) {
  if (!adviceDrawerOpen || !tableSettings.showAdvice || !rec) return '';
  return `<div class="advice-drawer-backdrop" data-advice-drawer-close></div>
    <section class="advice-drawer" role="dialog" aria-modal="true" aria-label="פירוט המלצה">
      <button type="button" class="advice-drawer-x" data-advice-drawer-close aria-label="סגור פירוט">✕</button>
      <h2>פירוט המלצה</h2>
      <p class="advice-drawer-headline">${esc(shortAdviceLine(rec))}</p>
      <p><strong>היד שלך:</strong> ${esc(rec.personalHand.text)} · ${esc(rec.relativeStrength)}</p>
      ${rec.raiseIntent ? `<p>${esc(rec.raiseIntent.detailText)}</p>` : ''}
      <p><span class="bluff-chip bluff-${esc(rec.bluff.kind)}">${esc(rec.bluff.label)}</span>${rec.opponentBluff.kind !== 'none' ? ` <span class="opponent-bluff-chip opponent-bluff-${esc(rec.opponentBluff.kind)}">${esc(rec.opponentBluff.shortLabel)}</span>` : ''}</p>
      <p>סיכוי לנצח: בערך ${Math.round(rec.effectiveEquity * 100)}%${tableSettings.bet > 0 && rec.action !== 'raise' ? ` · צריך בערך ${Math.round((rec.adjustedRequired ?? rec.required) * 100)}% כדי להשוות` : ''}</p>
      <p>${esc(rec.equityDetail.text)}</p>
      <ol><li><strong>טווח:</strong> ${esc(rec.frame.range)}</li><li><strong>מחיר:</strong> ${esc(rec.frame.price)}</li><li><strong>מטרה:</strong> ${esc(rec.frame.goal)}</li><li><strong>תוכנית:</strong> ${esc(rec.frame.plan)}</li></ol>
      <p>${rec.reasons.slice(0, -1).map(esc).join(' ')}</p>
      ${spectating ? '<p>המלצה היפותטית כצופה, אילו נשארת ביד.</p>' : ''}
    </section>`;
}

function renderTable() {
  if (!table) dealTableHand();
  const rec = tableRecommendation();
  const board = visibleBoard();
  const decisionOver = table.folded || table.showdown || table.endedByFold;
  const spectating = table.folded && !table.showdown && !table.endedByFold;
  const result = table.endedByFold ? {
    winners: [0], winnerCategory: 'כולם קיפלו',
    winnerTitle: 'זכית בקופה — כולם קיפלו!',
    text: table.foldWinText || 'זכית בקופה בלי הצגת קלפים.'
  } : table.showdown ? showdownResult() : null;
  const nextLabel = table.street === 0 ? 'פתח פלופ' : table.street === 1 ? 'פתח טרן' : table.street === 2 ? 'פתח ריבר' : 'הצג קלפים';
  const canCheck = tableSettings.bet === 0 && (table.street > 0 || tableSettings.position === 'bigBlind');
  const passiveLabel = tableSettings.bet > 0 ? (tableSettings.bet >= tableSession.heroStack ? 'השוואה אול־אין' : 'השוואה') : 'צ׳ק';
  const passiveAmount = tableSettings.bet > 0 ? Math.min(tableSettings.bet, tableSession.heroStack) : '';
  const passiveAction = tableSettings.bet > 0 ? 'call' : 'check';
  const bounds = raiseBounds();
  const aggressiveDefault = clampRaiseAmount(aggressiveAmount(rec));
  /* לחיצה על העלאה/הימור לא מבצעת מיד: היא פותחת בחירת סכום
     עם ההמלצה בתוכה, ורק אישור מבצע. בלי יכולת להעלות (ערימה לא
     עוברת את ההימור) הכפתור הוא השוואת אול־אין ישירה. */
  const aggressiveLabel = !bounds.canRaise ? 'אול־אין'
    : (table.street === 0 || tableSettings.bet > 0) ? 'העלאה' : 'הימור';
  const adviceText = !tableSettings.showAdvice
    ? `ההמלצה מוסתרת. המצב הוא: ${table.scenario.label}. ${table.actionContext.label}. בחר פעולה בעצמך.`
    : spectating
      ? `המלצה היפותטית כצופה ב${STREET_NAMES[table.street]}, אילו נשארת ביד: ${rec.title}. ${rec.bluff.label}. ${rec.opponentBluff.shortLabel}. ${rec.equityDetail.text} ${rec.reasons.join(' ')}`
      : `המלצה ל${STREET_NAMES[table.street]}: ${rec.title}. ${rec.bluff.label}. ${rec.opponentBluff.shortLabel}. ${rec.equityDetail.text} ${rec.reasons.join(' ')}`;
  const recommendedClass = (action) => tableSettings.showAdvice && !decisionOver && actionFamily(rec.action) === actionFamily(action)
    ? ' is-recommended'
    : '';
  const recommendedMark = (action) => recommendedClass(action) ? '<span class="recommended-mark">★ המלצה</span>' : '';
  const winnerSeatClass = (seat) => result && result.winners.includes(seat) ? ' winner-seat' : '';
  const winnerBadge = (seat) => result && result.winners.includes(seat) ? '<span class="winner-badge">זוכה</span>' : '';

  /* התוצאה מוצגת רק ברצועה שבתוך זרימת השולחן (בצד הלוח לרוחב,
     מתחתיו לאורך) — בלי באנר צף שמכסה את הקלפים המשותפים.
     חלוקת הקופה מפורטת לזוכה־זוכה, גם בתיקו עם צ׳יפ עודף. */
  const distributionText = table.settlementShares && table.settlementShares.length
    ? table.settlementShares.map(({ seat, amount }) => `${seat === 0 ? 'קיבלת' : `${seatName(seat)} קיבל`} ${amount}`).join(' · ')
    : '';
  const adviceRail = result ? `<aside class="advice-rail table-advice result-rail" aria-live="polite" role="status">
      <h2>${esc(result.winnerTitle)}</h2>
      <p class="advice-meta">${esc(result.winnerCategory)} · קופה ${tableSettings.pot}${distributionText ? ` · ${esc(distributionText)}` : ''}</p>
    </aside>`
    : !tableSettings.showAdvice ? ''
    : `<aside class="advice-rail table-advice recommendation${spectating ? ' spectator-advice' : ''}" aria-live="polite">
      <button type="button" class="advice-one-line" data-advice-detail aria-label="פתח פירוט המלצה"><span aria-hidden="true">💡</span><strong>${esc(shortAdviceLine(rec))}</strong><span class="advice-more" aria-hidden="true">›</span></button>
    </aside>`;

  /* כל כפתורי המשחק על השולחן עצמו: סרגל עליון (משחק מחדש, המלצה, קריינות),
     פעולות ראשיות גדולות בתחתית השולחן, ופעולות משניות מיד מתחתן.
     שום כפתור משחק לא קבור בתוך "אפשרויות והסבר". */
  const tableToolbar = `<div class="table-toolbar" aria-label="כפתורי משחק על השולחן">
      <button type="button" class="restart-game-btn" data-restart-game aria-label="משחק חדש: כל הערימות חוזרות ל־200, סבב דילר ויד ראשונה" title="כל הערימות חוזרות ל־200">↻ משחק חדש</button>
      <button type="button" class="sound-toggle" data-sound-toggle aria-pressed="true" aria-label="השתקת צלילי משחק" title="השתקת צלילי משחק">🔊</button>
      <button type="button" data-toggle-advice aria-pressed="${tableSettings.showAdvice}">${tableSettings.showAdvice ? 'הסתר המלצה' : '💡 המלצה'}</button>
    </div>`;
  const pickerOpen = Boolean(raisePicker && !decisionOver && bounds.canRaise);
  const pickerAmount = pickerOpen ? clampRaiseAmount(raisePicker.amount) : aggressiveDefault;
  const pickerVerb = (table.street === 0 || tableSettings.bet > 0) ? 'העלאה' : 'הימור';
  const pickerPresetsAll = pickerOpen ? [
    { label: 'מינימום', amount: bounds.minTotal },
    { label: '½ קופה', amount: clampRaiseAmount(bounds.heroCommitted + Math.round(tableSettings.pot / 2)) },
    { label: 'קופה', amount: clampRaiseAmount(bounds.heroCommitted + tableSettings.pot) },
    ...(tableSettings.showAdvice && rec.action === 'raise'
      ? [{ label: '★ המלצה', amount: clampRaiseAmount(rec.sizing) }] : []),
    { label: 'אול־אין', amount: bounds.maxTotal }
  ] : [];
  /* בלי כפתורי סכום כפולים: אותו סכום מופיע פעם אחת בלבד. */
  const pickerPresets = pickerPresetsAll.filter((preset, i) =>
    pickerPresetsAll.findIndex((other) => other.amount === preset.amount) === i);
  const raisePickerHtml = pickerOpen ? `<div class="raise-picker" role="group" aria-label="בחירת סכום ${pickerVerb}">
              <p class="raise-picker-rec">${tableSettings.showAdvice
                ? `💡 <strong>${esc(shortAdviceLine(rec))}</strong>${rec.action !== 'raise' ? ' (לא העלאה)' : ''}`
                : 'המלצה מוסתרת'}</p>
              <div class="raise-presets">${pickerPresets.map((preset) => `<button type="button" data-raise-preset="${preset.amount}" aria-pressed="${preset.amount === pickerAmount}">${preset.label} ${preset.amount}</button>`).join('')}</div>
              <div class="raise-slider-row">
                <label for="raise-amount-input">ל־</label>
                <input id="raise-amount-input" type="number" inputmode="numeric" min="${bounds.minTotal}" max="${bounds.maxTotal}" step="1" value="${pickerAmount}" aria-label="סכום ${pickerVerb} חופשי, בין ${bounds.minTotal} ל־${bounds.maxTotal}">
                <input id="raise-amount-range" type="range" min="${bounds.minTotal}" max="${bounds.maxTotal}" step="1" value="${pickerAmount}" aria-label="מחוון סכום ${pickerVerb}">
              </div>
              <p id="raise-preview" class="raise-preview" aria-live="polite">${esc(raisePreviewText(pickerAmount, rec))}</p>
              <div class="raise-picker-actions">
                <button type="button" data-raise-cancel>ביטול</button>
                <button type="button" class="raise-confirm" data-raise-confirm>אשר ${pickerVerb} ל־<span id="raise-confirm-amount">${pickerAmount}</span></button>
              </div>
            </div>` : '';
  /* לחיצה על השוואה פותחת אישור עם ההמלצה, כמו בהעלאה:
     הפאנל יושב במקום כפתורי הפעולה בתוך זרימת השולחן — לא צף,
     לא מכסה קלפים ולא חופף שום דבר. ביטול חוזר בלי לשנות את היד,
     ואישור משלם בדיוק את הסכום שעל כפתור ההשוואה. */
  const callPickerOpen = Boolean(callPicker && !decisionOver && tableSettings.bet > 0);
  const callPickerAmount = callPickerOpen
    ? Math.min(callPicker.amount, tableSettings.bet, tableSession.heroStack) : 0;
  const callPickerAllIn = callPickerOpen && callPickerAmount >= tableSession.heroStack && tableSession.heroStack > 0;
  const callPickerHtml = callPickerOpen ? `<div class="call-picker" role="group" aria-label="אישור השוואה ${callPickerAmount}">
              <p class="call-picker-rec">${tableSettings.showAdvice
                ? `💡 <strong>${esc(shortAdviceLine(rec))}</strong>${rec.action !== 'call' ? ' (לא השוואה)' : ' ✓'}`
                : 'המלצה מוסתרת'}</p>
              <p class="call-preview">${esc(callPreviewText(rec))}</p>
              <div class="call-picker-actions">
                <button type="button" data-call-cancel>ביטול</button>
                <button type="button" class="call-confirm" data-call-confirm>אשר השוואה ${callPickerAmount}${callPickerAllIn ? ' · אול־אין' : ''}</button>
              </div>
            </div>` : '';
  scheduleNextHandCountdown();
  const countdownHtml = decisionOver ? nextHandCountdownHtml(spectating) : '';
  const secondaryActions = !decisionOver && !pickerOpen && !callPickerOpen ? `<div class="secondary-actions">
              <button type="button" data-reveal-next>${nextLabel} בלי החלטה</button>
              <button type="button" data-deal-hand>ליד הבאה</button>
            </div>` : '';

  return `<section class="panel table-panel game-screen">
    <div class="game-topbar" aria-label="מצב המשחק">
      <strong>יד ${tableSession.handNumber}</strong><span>${POSITION_LABELS[tableSettings.position]}</span><span>ערימה ${tableSession.heroStack}</span>
    </div>

    <div class="game-layout">
      <div class="table-stage">
        <div class="poker-table${result ? ' hand-over' : ''}" aria-label="שולחן פוקר">
          ${tableToolbar}
          <div class="opponent-row opponents-${tableSettings.opponents}">
            ${table.opponents.slice(0, tableSettings.opponents).map((hand, i) => {
              const seat = i + 1;
              const inHand = activeOpponentSeats().includes(seat);
              /* בהצגת קלפים בדמה לימודית נחשפים כל היריבים בלבן קריא,
                 גם מי שקיפל (מסומן "קיפל"), כדי ללמוד מה היה להם —
                 בלי גב קלף כהה שנראה כקלף לא קריא בסוף היד. */
              const revealed = table.showdown;
              return `<div class="seat${tableSession.dealerSeat === seat ? ' dealer-seat' : ''}${winnerSeatClass(seat)}${inHand ? '' : ' folded-seat'}">
              <span class="seat-label"><span class="seat-name"><span class="seat-trophy" aria-hidden="true">🏆</span> ${seatName(seat)}${tableSession.dealerSeat === seat ? ' · D' : ''}${winnerBadge(seat)}</span>${seatStackHtml(seat)}${seatActionHtml(seat)}</span>
              <div class="card-row">${hand.map((card) => cardHtml(card, !revealed)).join('')}</div>
            </div>`;
            }).join('')}
          </div>
          <div class="compare-zone" aria-label="השוואת קלפים: הלוח למעלה, היד שלך מיד מתחתיו">
          <div class="board-area">
            <div class="street-badge">${STREET_NAMES[table.street]} · קופה ${tableSettings.pot}${tableSettings.bet ? ` · להשוות ${tableSettings.bet}` : ''}</div>
            <div class="card-row board-cards" aria-label="קלפים משותפים">
              ${Array.from({ length: 5 }, (_, i) => board[i] ? cardHtml(board[i]) : emptyCardHtml(i < 3 ? 'פלופ טרם נפתח' : i === 3 ? 'טרן טרם נפתח' : 'ריבר טרם נפתח')).join('')}
            </div>
          </div>
          <div class="hero-seat${table.folded ? ' folded-hero' : ''}${!decisionOver ? ' turn-seat' : ''}${tableSession.dealerSeat === 0 ? ' dealer-seat' : ''}${winnerSeatClass(0)}">
            <span class="seat-label"><span class="seat-name">אתה · ${POSITION_LABELS[tableSettings.position]}${tableSession.dealerSeat === 0 ? ' · D' : ''}${winnerBadge(0)}</span>${seatStackHtml(0)}${seatActionHtml(0)}</span>
            <div class="card-row">${table.hero.map((card) => cardHtml(card)).join('')}</div>
            <strong class="hero-hand-label" aria-label="מה יש לך עם השולחן: ${esc(table.analysis.ownHand.text)}">יש לך: ${esc(shortHandTag(table.analysis.ownHand.title))}${table.folded ? ' · בחוץ' : ''}</strong>
          </div>
          </div>
          ${adviceRail}

          ${(!result && table.feedback) ? `<div class="game-status" aria-live="polite"><span>${esc(table.feedback)}</span></div>` : ''}

          <div class="action-dock" aria-label="כפתורי המשחק על השולחן">
          ${countdownHtml}
          ${raisePickerHtml}
          ${callPickerHtml}
          <div class="primary-actions"${pickerOpen || callPickerOpen ? ' hidden' : ''}>
            ${!decisionOver ? `
              <button type="button" class="game-action fold-action${recommendedClass('fold')}" data-table-action="fold" aria-label="קיפול">${recommendedMark('fold')}<span class="action-label">קיפול</span></button>
              ${tableSettings.bet > 0 || canCheck
                ? `<button type="button" class="game-action call-action${recommendedClass(passiveAction)}" data-table-action="${passiveAction}" aria-label="${passiveAction === 'call' ? `פתח אישור ${passiveLabel} ${passiveAmount} עם המלצת חבובה` : passiveLabel}">${recommendedMark(passiveAction)}<span class="action-label">${passiveLabel}</span>${passiveAmount ? `<span class="action-amount">${passiveAmount}</span>` : ''}</button>`
                : '<span class="action-placeholder" aria-hidden="true"></span>'}
              <button type="button" class="game-action raise-action${recommendedClass('raise')}" data-table-action="raise" aria-label="${bounds.canRaise ? `פתח בחירת סכום ${aggressiveLabel}, ברירת מחדל ${aggressiveDefault}` : `אול־אין ל־${aggressiveDefault}`}">${recommendedMark('raise')}<span class="action-label">${aggressiveLabel}${bounds.canRaise ? '' : ' ל־'}</span><span class="action-amount">${aggressiveDefault}</span></button>`
              : spectating ? `
              <button type="button" id="spectator-next-btn" class="game-action call-action">${table.street === 0 ? 'לצפות בפלופ' : table.street === 1 ? 'לצפות בטרן' : table.street === 2 ? 'לצפות בריבר' : 'לצפות בהצגת הקלפים'}</button>
              ${table.street < 3 ? '<button type="button" id="spectator-end-btn" class="game-action raise-action">לצפות עד הסוף</button>' : '<span class="action-placeholder" aria-hidden="true"></span>'}
              <button type="button" data-deal-hand class="game-action fold-action">ליד הבאה</button>`
              : `
              <button type="button" data-deal-hand class="game-action call-action next-hand-action" aria-label="ליד הבאה"><span class="action-label">ליד הבאה</span></button>`}
          </div>
          </div>
        </div>
      </div>
    </div>

    ${result ? '' : adviceDrawerHtml(rec, spectating)}
    <details class="game-more">
      <summary>הסבר</summary>
      <div class="game-more-body">
        <div class="game-options">
          <label>שחקנים <select id="table-opponents" aria-label="מספר שחקנים בשולחן, כולל אותך">${[1, 2, 3, 4, 5].map((n) => `<option value="${n}" ${tableSettings.opponents === n ? 'selected' : ''}>${n + 1}</option>`).join('')}</select></label>
          <span class="muted">ההמלצה מופיעה רק אחרי לחיצה על כפתור "💡 המלצה" שעל השולחן.</span>
          ${secondaryActions}
          <button type="button" class="narrate" data-narrate="${esc(adviceText)}">🔊 קריינות ההמלצה</button>
        </div>
        ${tableSettings.showAdvice && !result ? `<div class="decision-frame-full"><h2>טווח · מחיר · מטרה · תוכנית</h2><ol><li><strong>טווח:</strong> ${esc(rec.frame.range)}</li><li><strong>מחיר:</strong> ${esc(rec.frame.price)}</li><li><strong>מטרה:</strong> ${esc(rec.frame.goal)}</li><li><strong>תוכנית:</strong> ${esc(rec.frame.plan)}</li></ol><div class="equity-detail-full"><h2>סיכוי — למה בפירוט</h2><p class="equity-equation">${esc(rec.equityDetail.equation)}</p><ol>${rec.equityDetail.lines.map((line) => `<li>${esc(line)}</li>`).join('')}</ol></div><p><strong>למה?</strong> ${rec.reasons.slice(0, -1).map(esc).join(' ')}</p></div>` : ''}
        <p><strong>המצב ביד הזו:</strong> ${esc(table.scenario.label)} · ${esc(table.actionContext.label)}</p>
        <p><strong>איך זה עובד:</strong> בכל יד הדילר זז כיסא אחד, המיקום שלך משתנה והערימות ממשיכות. האלופים מחליטים לפי הקלפים שלהם, המיקום, הלוח, הקופה והערימות — בלי לראות את שלך. ההמלצה בנויה כטווח, מחיר, מטרה ותוכנית. אחרי קיפול אפשר לצפות עד הסוף. זו המלצת לימוד, לא הבטחת ניצחון.</p>
        ${narrateBtn('משחק רציף. בכל יד הדילר זז, המיקום משתנה והערימות ממשיכות. מחליטים לפי טווח, מחיר, מטרה ותוכנית.', 'שולחן תרגול')}
        <p class="muted">שינוי מספר שחקנים מתחיל משחק חדש. אתה באותו כיסא, התפקיד מתחלף.</p>
        ${tableSession.sequence.length ? `<h2>רצף המשחק</h2><ol class="hand-history">${tableSession.sequence.map((h) => `<li>יד ${h.handNumber}: דילר ${h.dealerSeat === 0 ? 'אצלך' : `אצל אלוף ${h.dealerSeat}`}, הפוזיציה שלך ${POSITION_LABELS[h.heroPosition]}${h.scenario ? ` · ${esc(h.scenario)}` : ''}. ${esc(h.result)}</li>`).join('')}</ol>` : ''}
        ${table.history.length ? `<h2>יומן היד</h2><ol class="hand-history">${table.history.map((h) => {
          const actionLabel = { fold: 'קיפול', check: 'צ׳ק', call: 'השוואה', raise: 'הימור או העלאה', spectator: 'צפייה אחרי קיפול', skip: 'פתיחה בלי החלטה' }[h.chosenAction] || h.chosenAction;
          const verdict = h.matched === null || h.matched === undefined ? '' : h.matched ? ' ✓' : ' — שונה מההמלצה';
          const recommendationLabel = h.chosenAction === 'spectator' ? 'ההמלצה ההיפותטית אילו נשארת' : 'ההמלצה הייתה';
          return `<li><strong>${esc(h.streetName)}</strong> (${esc(h.boardText)})${h.situation ? ` · ${esc(h.situation)}` : ''}: ${esc(actionLabel)}${h.chosenAmount ? ` ל־${h.chosenAmount}` : ''}, ${recommendationLabel}: ${esc(h.recommended)}${h.bluff ? ` · ${esc(h.bluff)}` : ''}${h.opponentBluff ? ` · ${esc(h.opponentBluff)}` : ''}${h.frame ? `<br><span class="muted">${esc(h.frame)}</span>` : ''}${verdict}${h.explanation ? `<br><span class="muted">הסבר: ${esc(h.explanation)}</span>` : ''}</li>`;
        }).join('')}</ol>` : ''}
      </div>
    </details>
  </section>`;
}

function bindTable() {
  /* מסך המשחק נועד לעבוד בלי גלילה: אחרי כל פעולה חוזרים לראש המסך,
     כדי שהשולחן, ההמלצה, הכפתורים והתוצאה יישארו באותו מבט. */
  const keepGameInView = () => requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'auto' }));
  const opponents = document.getElementById('table-opponents');
  if (opponents) opponents.addEventListener('change', () => {
    tableSettings.opponents = Number(opponents.value);
    cancelNextHandCountdown();
    resetTableGame();
    render(); keepGameInView();
  });
  document.querySelectorAll('[data-deal-hand]').forEach((button) => {
    button.addEventListener('click', () => { cancelNextHandCountdown(); dealTableHand(); render(); keepGameInView(); });
  });
  document.querySelectorAll('[data-next-hand-now]').forEach((button) => {
    button.addEventListener('click', () => { cancelNextHandCountdown(); dealTableHand(); render(); keepGameInView(); });
  });
  document.querySelectorAll('[data-next-hand-pause]').forEach((button) => {
    button.addEventListener('click', () => {
      if (nextHandCountdown) nextHandCountdown.paused = !nextHandCountdown.paused;
      render(); keepGameInView();
    });
  });
  document.querySelectorAll('[data-next-hand-watch]').forEach((button) => {
    button.addEventListener('click', () => {
      cancelNextHandCountdown();
      if (tableSession) nextHandSuppressedHand = tableSession.handNumber;
      continueAsSpectator(true); keepGameInView();
    });
  });
  document.querySelectorAll('[data-restart-game]').forEach((button) => {
    button.addEventListener('click', () => { cancelNextHandCountdown(); resetTableGame(); render(); keepGameInView(); });
  });
  document.querySelectorAll('[data-reveal-next]').forEach((button) => {
    button.addEventListener('click', () => { cancelNextHandCountdown(); if (tableSession) nextHandSuppressedHand = tableSession.handNumber; revealNextStreet(); keepGameInView(); });
  });
  const spectatorNext = document.getElementById('spectator-next-btn');
  if (spectatorNext) spectatorNext.addEventListener('click', () => { cancelNextHandCountdown(); if (tableSession) nextHandSuppressedHand = tableSession.handNumber; continueAsSpectator(false); keepGameInView(); });
  const spectatorEnd = document.getElementById('spectator-end-btn');
  if (spectatorEnd) spectatorEnd.addEventListener('click', () => { cancelNextHandCountdown(); if (tableSession) nextHandSuppressedHand = tableSession.handNumber; continueAsSpectator(true); keepGameInView(); });
  document.querySelectorAll('[data-toggle-advice]').forEach((toggle) => toggle.addEventListener('click', () => {
    /* הסתרה/הצגה של ההמלצה לא מקדמת את היד: אותם קלפים, אותו דילר,
       אותה קופה ואותו רחוב. רק ההמלצה נעלמת או חוזרת, והמשוב אחרי
       הבחירה חושף מה הייתה ההמלצה באותו מצב בדיוק. */
    tableSettings.showAdvice = !tableSettings.showAdvice;
    if (!tableSettings.showAdvice) adviceDrawerOpen = false;
    render(); keepGameInView();
  }));
  document.querySelectorAll('[data-advice-detail]').forEach((button) => button.addEventListener('click', () => { adviceDrawerOpen = true; render(); }));
  document.querySelectorAll('[data-advice-drawer-close]').forEach((el) => el.addEventListener('click', () => { adviceDrawerOpen = false; render(); keepGameInView(); }));
  document.querySelectorAll('[data-table-action]').forEach((button) => {
    button.addEventListener('click', () => {
      adviceDrawerOpen = false;
      /* העלאה/הימור: הלחיצה פותחת בחירת סכום עם ההמלצה
         בתוכה; רק אישור מבצע את הסכום שנבחר. בלי יכולת להעלות
         מעל ההימור זו השוואת אול־אין ומבוצעת ישירות. */
      if (button.dataset.tableAction === 'raise' && raiseBounds().canRaise) {
        callPicker = null;
        raisePicker = { amount: clampRaiseAmount(aggressiveAmount(tableRecommendation())) };
        render(); keepGameInView();
        const range = document.getElementById('raise-amount-range');
        if (range) range.focus({ preventScroll: true });
        return;
      }
      /* השוואה: הלחיצה פותחת אישור עם המלצת חבובה ומחיר לפי קופה
         וערימות; רק אישור משווה, וביטול חוזר לכפתורים בלי שינוי. */
      if (button.dataset.tableAction === 'call' && tableSettings.bet > 0) {
        raisePicker = null;
        callPicker = { amount: Math.min(tableSettings.bet, tableSession.heroStack) };
        render(); keepGameInView();
        const confirm = document.querySelector('[data-call-confirm]');
        if (confirm) confirm.focus({ preventScroll: true });
        return;
      }
      if (window.PokerSounds) window.PokerSounds.playMyAction(button.dataset.tableAction);
      advanceTable(button.dataset.tableAction); keepGameInView();
    });
  });
  /* פאנל סכום: מחוון/הקלדה/פריסטים מעדכנים תצוגה מקדימה חיה
     בלי רינדור מחדש, כדי לא לאבד מוקד באמצע גרירה או הקלדה. */
  const syncRaisePicker = (amount, source) => {
    if (!raisePicker) return;
    raisePicker.amount = clampRaiseAmount(amount);
    const input = document.getElementById('raise-amount-input');
    const range = document.getElementById('raise-amount-range');
    const preview = document.getElementById('raise-preview');
    const confirmAmount = document.getElementById('raise-confirm-amount');
    if (input && source !== input) input.value = raisePicker.amount;
    if (range && source !== range) range.value = raisePicker.amount;
    if (preview) preview.textContent = raisePreviewText(raisePicker.amount, tableRecommendation());
    if (confirmAmount) confirmAmount.textContent = raisePicker.amount;
    document.querySelectorAll('[data-raise-preset]').forEach((preset) => {
      preset.setAttribute('aria-pressed', String(Number(preset.dataset.raisePreset) === raisePicker.amount));
    });
  };
  document.querySelectorAll('[data-raise-preset]').forEach((preset) => {
    preset.addEventListener('click', () => syncRaisePicker(Number(preset.dataset.raisePreset), preset));
  });
  const raiseRange = document.getElementById('raise-amount-range');
  if (raiseRange) raiseRange.addEventListener('input', () => syncRaisePicker(Number(raiseRange.value), raiseRange));
  const raiseInput = document.getElementById('raise-amount-input');
  if (raiseInput) {
    raiseInput.addEventListener('input', () => {
      if (raiseInput.value !== '') syncRaisePicker(Number(raiseInput.value), raiseInput);
    });
    raiseInput.addEventListener('change', () => {
      syncRaisePicker(Number(raiseInput.value), null);
    });
  }
  const raiseCancel = document.querySelector('[data-raise-cancel]');
  if (raiseCancel) raiseCancel.addEventListener('click', () => {
    raisePicker = null; render(); keepGameInView();
  });
  const raiseConfirm = document.querySelector('[data-raise-confirm]');
  if (raiseConfirm) raiseConfirm.addEventListener('click', () => {
    const amount = raisePicker ? clampRaiseAmount(raisePicker.amount) : null;
    if (window.PokerSounds) window.PokerSounds.playMyAction(amount >= tableSession.heroStack ? 'allin' : 'raise');
    advanceTable('raise', amount); keepGameInView();
  });
  const callCancel = document.querySelector('[data-call-cancel]');
  if (callCancel) callCancel.addEventListener('click', () => {
    callPicker = null; render(); keepGameInView();
  });
  const callConfirm = document.querySelector('[data-call-confirm]');
  if (callConfirm) callConfirm.addEventListener('click', () => {
    /* האישור משווה בדיוק את הסכום שבפאנל: advanceTable מחשב שוב
       min(הימור, ערימה), אותו חשבון שנתן את סכום הכפתור והפאנל. */
    if (window.PokerSounds) window.PokerSounds.playMyAction(tableSession.heroStack <= tableSettings.bet ? 'allin' : 'call');
    advanceTable('call'); keepGameInView();
  });
}

function processStrip() {
  const steps = ['פתיחה', ...STAGES.map((s) => `${s.id} ${s.title.split(':')[0]}`)];
  return `<div class="process" aria-label="סדר התהליך">${steps.map((s) => `<span>${esc(s)}</span>`).join(' ← ')} ← <span class="last">בסוף: סיכום ובוחן</span></div>
  ${narrateBtn('שישה שלבים לפי הסדר, ובסוף סיכום ובוחן.', 'סדר התהליך')}`;
}

function renderRoadmap() {
  const doneCount = STAGES.filter((s) => state.done[s.id]).length;
  return `
  <section class="hero">
    <h1>פוקר עם חבובה: 6 מצבים ומה עושים בכל אחד</h1>
    <p class="muted">רוב השחקנים מפסידים כי הם מחליטים בלי מיקום, מחיר וטווח. כאן לומדים שישה מצבים שחוזרים, ומה לעשות בכל אחד.</p>
    <p>למי שמכיר את החוקים ורוצה להחליט טוב יותר.</p>
    ${narrateBtn('פוקר עם חבובה: שישה מצבים ומה עושים בכל אחד. מחליטים לפי מיקום, מחיר וטווח.', 'פתיחה')}
  </section>
  <section class="panel">${processStrip()}
    <p>סיימת ${doneCount} מ־${STAGES.length} · כשעה וחצי</p>
    <div class="progress" role="progressbar" aria-valuenow="${doneCount}" aria-valuemax="${STAGES.length}"><div style="width:${(doneCount / STAGES.length) * 100}%"></div></div>
  </section>
  <section class="panel"><h2>6 שלבים, ובסוף סיכום ובוחן</h2>
    <div class="grid">
      ${STAGES.map((s) => `<button type="button" class="stage-card ${state.done[s.id] ? 'done' : ''}" data-open-stage="${s.id}">
        <span class="num">שלב ${s.id}</span> · ${s.minutes} דק׳ ${state.done[s.id] ? '· הושלם ✓' : ''}<br><strong>${esc(s.title)}</strong>
      </button>`).join('')}
      <button type="button" class="stage-card" data-view-link="table">
        <span class="num">תרגול חי</span><br><strong>משחק והמלצה כשתבקש</strong><br>
        פלופ, טרן, ריבר
      </button>
      <button type="button" class="stage-card summary-cell" data-view-link="summary">
        <span class="num">בסוף</span><br><strong>סיכום ובוחן</strong><br>
        ${state.final !== null ? `עברת את הבוחן: ${state.final}/${FINAL_QUIZ.length} ✓` : 'אחרי 6 השלבים'}
      </button>
    </div>
  </section>`;
}

function renderLesson() {
  const s = STAGES.find((x) => x.id === currentStage);
  const solved = !!state.done[s.id];
  return `
  <section class="panel">
    <div class="tabs" role="tablist" aria-label="שלבים">
      ${STAGES.map((x) => `<button type="button" role="tab" aria-selected="${x.id === s.id}" class="tab ${x.id === s.id ? 'is-active' : ''}" data-open-stage="${x.id}">${x.id}. ${esc(x.title.split(':')[0])}</button>`).join('')}
      <button type="button" class="tab" data-view-link="summary">סיכום ובוחן</button>
    </div>
    <h1>שלב ${s.id}: ${esc(s.title)}</h1>
    <p class="muted">${s.minutes} דקות · רקע, סרטון קצר, תרגיל ובוחן.</p>

    <div class="background" aria-label="רקע לשיעור">
      <h2>רקע לשיעור</h2><p>${esc(s.background)}</p>
      ${narrateBtn(s.background, 'רקע לשיעור')}
    </div>

    <h2>סרטון קצר</h2>
    <div class="scene" aria-live="polite">
      <div class="cards" aria-hidden="true">${esc(s.scenes[sceneIndex].cards)}</div>
      <div class="caption">${esc(s.scenes[sceneIndex].caption)}</div>
      <div class="muted" style="color:#a7f3d0;text-align:center">סצנה ${sceneIndex + 1} מתוך ${s.scenes.length}</div>
    </div>
    <div class="scene-controls">
      <button type="button" data-scene="play">▶ נגן סרטון</button>
      <button type="button" data-scene="pause">⏸ עצור</button>
      <button type="button" data-scene="next">סצנה הבאה</button>
      ${narrateBtn(s.scenes[sceneIndex].caption, 'כתובית הסצנה')}
    </div>

    ${s.segments.map((seg) => `<div class="segment"><h3>${esc(seg.title)}</h3><p>${esc(seg.text)}</p>${narrateBtn(`${seg.title}. ${seg.text}`, seg.title)}</div>`).join('')}

    <h2>תרגיל</h2>
    <p>${esc(s.scenario.prompt)}</p>
    ${narrateBtn(s.scenario.prompt, 'המצב')}
    <div class="options" id="scenario-options">
      ${s.scenario.options.map((o, i) => `<button type="button" class="option" data-scenario="${i}">${esc(o)}</button>`).join('')}
    </div>
    <div id="scenario-feedback"></div>

    <h2>בוחן שלב ${s.id}</h2>
    ${s.quiz.map((q, qi) => `<div class="segment"><p><strong>${esc(q.q)}</strong></p>
      <div class="options">${q.options.map((o, i) => `<button type="button" class="option" data-quiz="${qi}:${i}">${esc(o)}</button>`).join('')}</div>
      <div id="quiz-feedback-${qi}"></div></div>`).join('')}

    <p><button type="button" id="complete-btn" ${solved ? '' : 'disabled'}>${solved ? 'סיימתי את השלב ✓' : 'סיימתי את השלב'}</button></p>
    <p>
      ${s.id > 1 ? `<button type="button" data-open-stage="${s.id - 1}">לשלב הקודם</button>` : ''}
      ${s.id < STAGES.length ? `<button type="button" data-open-stage="${s.id + 1}">לשלב הבא: ${esc(STAGES[s.id].title.split(':')[0])}</button>`
        : '<button type="button" data-view-link="summary">לסיכום ולבוחן</button>'}
    </p>
  </section>`;
}

function renderGlossary() {
  return `<section class="panel"><h1>מונחון</h1>
  <p class="muted">רק מונחים מהשיעורים.</p>
  ${narrateBtn('מונחון.', 'מונחון')}
  ${GLOSSARY.map(([term, def]) => `<div class="term"><strong>${esc(term)}</strong><p>${esc(def)}</p>${narrateBtn(`${term}. ${def}`, term)}</div>`).join('')}
  </section>`;
}

function renderChecklist() {
  const done = CHECKLIST.filter((_, i) => state.checks[i]).length;
  return `<section class="panel"><h1>צ׳קליסט לפני משחק</h1>
  <p class="muted">שמונה סעיפים. עבור עליהם לפני היד הראשונה.</p>
  ${narrateBtn('צ׳קליסט לפני משחק. שמונה סעיפים. עבור עליהם לפני היד הראשונה.', 'צ׳קליסט')}
  ${CHECKLIST.map((item, i) => `<label class="check"><input type="checkbox" data-check="${i}" ${state.checks[i] ? 'checked' : ''}><span>${esc(item)}</span></label>`).join('')}
  <p>סימנת ${done} מ־${CHECKLIST.length}.</p>
  </section>`;
}

function renderSummary() {
  return `<section class="panel"><h1>סיכום ובוחן</h1>
  <p class="muted">שישה עקרונות, ובסוף בוחן.</p>
  ${narrateBtn('סיכום ובוחן.', 'סיכום')}
  <h2>עקרונות ב־6 שלבים</h2>
  <ol>${SUMMARY_PRINCIPLES.map((item) => `<li>${esc(item)}</li>`).join('')}</ol>
  <table><thead><tr><th>שלב</th><th>הטריק</th><th>הטעות הנפוצה</th></tr></thead><tbody>
  ${STAGES.map((s) => `<tr><td>${s.id}. ${esc(s.title)}</td><td data-label="הטריק">${esc(s.segments[1].text)}</td><td data-label="הטעות הנפוצה">${esc(s.segments[2].text)}</td></tr>`).join('')}
  </tbody></table>
  <h2>בוחן: ${FINAL_QUIZ.length} שאלות · עוברים עם 9 נכונות</h2>
  <form id="final-form">
  ${FINAL_QUIZ.map((q, qi) => `<fieldset class="segment"><legend><strong>שאלה ${qi + 1} (שלב ${q.stage}): ${esc(q.q)}</strong></legend>
    ${q.options.map((o, i) => `<label class="check"><input type="radio" name="q${qi}" value="${i}"><span>${esc(o)}</span></label>`).join('')}
  </fieldset>`).join('')}
  <button type="submit">לבדוק תשובות</button>
  </form>
  <div id="final-feedback">${state.final !== null ? `<div class="feedback good">התוצאה האחרונה: ${state.final}/${FINAL_QUIZ.length}</div>` : ''}</div>
  </section>`;
}

function render() {
  stopScene();
  document.body.classList.toggle('table-view', view === 'table');
  const app = document.getElementById('app');
  app.innerHTML = view === 'roadmap' ? renderRoadmap()
    : view === 'lesson' ? renderLesson()
    : view === 'table' ? renderTable()
    : view === 'glossary' ? renderGlossary()
    : view === 'checklist' ? renderChecklist()
    : renderSummary();
  document.querySelectorAll('.topbar .tab').forEach((t) => t.classList.toggle('is-active', t.dataset.view === view));
  bind();
  if (window.PokerSounds) window.PokerSounds.updateToggleButtons();
  playTableSounds();
}

function stopScene() { if (sceneTimer) { clearInterval(sceneTimer); sceneTimer = null; } }

function bind() {
  document.querySelectorAll('[data-narrate]').forEach((b) => b.addEventListener('click', () => narrate(b.dataset.narrate)));
  document.querySelectorAll('[data-open-stage]').forEach((b) => b.addEventListener('click', () => {
    cancelNextHandCountdown(); currentStage = Number(b.dataset.openStage); sceneIndex = 0; view = 'lesson'; render(); window.scrollTo(0, 0);
  }));
  document.querySelectorAll('[data-view-link]').forEach((b) => b.addEventListener('click', () => { cancelNextHandCountdown(); view = b.dataset.viewLink; render(); window.scrollTo(0, 0); }));
  if (view === 'table') bindTable();

  document.querySelectorAll('[data-scene]').forEach((b) => b.addEventListener('click', () => {
    const s = STAGES.find((x) => x.id === currentStage);
    if (b.dataset.scene === 'pause') { stopScene(); if ('speechSynthesis' in window) speechSynthesis.cancel(); if (window.PokerSounds) window.PokerSounds.setNarrationActive(false); return; }
    if (b.dataset.scene === 'next') { sceneIndex = Math.min(sceneIndex + 1, s.scenes.length - 1); render(); return; }
    sceneIndex = 0; render();
    narrate(s.scenes[0].caption);
    sceneTimer = setInterval(() => {
      if (sceneIndex >= s.scenes.length - 1) { stopScene(); return; }
      sceneIndex += 1; render();
      narrate(s.scenes[sceneIndex].caption);
      const playBtn = document.querySelector('[data-scene="play"]');
      if (playBtn) playBtn.focus();
    }, 4500);
  }));

  document.querySelectorAll('[data-scenario]').forEach((b) => b.addEventListener('click', () => {
    const s = STAGES.find((x) => x.id === currentStage);
    const i = Number(b.dataset.scenario);
    const ok = i === s.scenario.correct;
    document.querySelectorAll('[data-scenario]').forEach((x, xi) => {
      x.classList.toggle('correct', xi === s.scenario.correct);
      x.classList.toggle('wrong', xi === i && !ok);
    });
    document.getElementById('scenario-feedback').innerHTML =
      `<div class="feedback ${ok ? 'good' : 'bad'}">${ok ? 'נכון ✓' : 'לא בדיוק. נסה שוב, או קרא את ההסבר:'} ${esc(s.scenario.explain)}</div>`;
    if (ok) {
      const btn = document.getElementById('complete-btn');
      if (btn) btn.disabled = false;
      announce('התרגיל נפתר. אפשר לסמן שסיימת את השלב.');
    }
  }));

  const completeBtn = document.getElementById('complete-btn');
  if (completeBtn) completeBtn.addEventListener('click', () => {
    state.done[currentStage] = true; save(); render();
    announce(`שלב ${currentStage} הושלם`);
  });

  document.querySelectorAll('[data-quiz]').forEach((b) => b.addEventListener('click', () => {
    const [qi, i] = b.dataset.quiz.split(':').map(Number);
    const q = STAGES.find((x) => x.id === currentStage).quiz[qi];
    const ok = i === q.correct;
    b.classList.toggle('correct', ok); b.classList.toggle('wrong', !ok);
    document.getElementById(`quiz-feedback-${qi}`).innerHTML =
      `<div class="feedback ${ok ? 'good' : 'bad'}">${ok ? 'נכון ✓' : 'לא נכון.'} ${esc(q.explain)}</div>`;
  }));

  document.querySelectorAll('[data-check]').forEach((c) => c.addEventListener('change', () => {
    state.checks[c.dataset.check] = c.checked; save(); render();
  }));

  const form = document.getElementById('final-form');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    let score = 0;
    FINAL_QUIZ.forEach((q, qi) => {
      const picked = form.querySelector(`input[name="q${qi}"]:checked`);
      if (picked && Number(picked.value) === q.correct) score += 1;
    });
    state.final = score; save();
    document.getElementById('final-feedback').innerHTML =
      `<div class="feedback ${score >= 9 ? 'good' : 'bad'}">${score >= 9 ? 'עברת את הבוחן' : 'עדיין לא עברת'}: ${score}/${FINAL_QUIZ.length} (עוברים עם 9 נכונות).</div>`;
    announce(`תוצאת הבוחן: ${score} מתוך ${FINAL_QUIZ.length}`);
  });
}

document.querySelectorAll('.topbar .tab').forEach((t) => t.addEventListener('click', () => {
  cancelNextHandCountdown();
  view = t.dataset.view; sceneIndex = 0; render(); window.scrollTo(0, 0);
}));

/* שער גיל 18+: הצהרה עצמית בלבד, לא נשמרת במכשיר (פרטיות).
   התוכן מוסתר עד לאישור, כדי שלא יוצג לפני ההצהרה. */
(function initAgeGate() {
  const gate = document.getElementById('age-gate');
  const yes = document.getElementById('age-yes');
  const no = document.getElementById('age-no');
  const blocked = document.getElementById('age-blocked');
  if (!gate || !yes || !no) { document.body.classList.remove('age-locked'); return; }
  yes.focus();
  yes.addEventListener('click', () => {
    gate.hidden = true;
    document.body.classList.remove('age-locked');
    document.getElementById('app').focus();
    announce('אושר גיל 18 ומעלה. ברוך הבא לפוקר עם חבובה.');
  });
  no.addEventListener('click', () => {
    if (blocked) blocked.hidden = false;
    announce('הסדנה מיועדת לבני 18 ומעלה בלבד.');
  });
})();

const clearBtn = document.getElementById('clear-progress');
if (clearBtn) clearBtn.addEventListener('click', clearProgress);

render();
