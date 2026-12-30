// Pure poker engine: no DOM, no network. Card code: rank 2-9,T,J,Q,K,A + suit s/h/d/c.
export const RANKS = '23456789TJQKA';
export const SUITS = 'shdc';
export const rankOf = (c) => RANKS.indexOf(c[0]) + 2;
export const suitOf = (c) => c[1];

export function makeDeck() {
  const d = [];
  for (const r of RANKS) for (const s of SUITS) d.push(r + s);
  return d;
}
export function shuffled(cards, rng = Math.random) {
  const a = [...cards];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const LABELS = ['קלף גבוה', 'זוג', 'שני זוגות', 'שלישייה', 'סדרה', 'צבע', 'בית מלא', 'רביעייה', 'סדרה בצבע'];
export function evaluate5(cards) {
  const ranks = cards.map(rankOf).sort((a, b) => b - a);
  const flush = cards.every((c) => suitOf(c) === suitOf(cards[0]));
  const uniq = [...new Set(ranks)];
  let straightHigh = 0;
  if (uniq.length === 5) {
    if (uniq[0] - uniq[4] === 4) straightHigh = uniq[0];
    else if (uniq.join(',') === '14,5,4,3,2') straightHigh = 5;
  }
  const counts = new Map();
  for (const r of ranks) counts.set(r, (counts.get(r) || 0) + 1);
  const groups = [...counts.entries()].sort((a, b) => b[1] - a[1] || b[0] - a[0]); // [rank,count]
  const kickers = groups.map(([r]) => r);
  let cat;
  if (straightHigh && flush) cat = 8;
  else if (groups[0][1] === 4) cat = 7;
  else if (groups[0][1] === 3 && groups[1][1] === 2) cat = 6;
  else if (flush) cat = 5;
  else if (straightHigh) cat = 4;
  else if (groups[0][1] === 3) cat = 3;
  else if (groups[0][1] === 2 && groups[1][1] === 2) cat = 2;
  else if (groups[0][1] === 2) cat = 1;
  else cat = 0;
  const tie = (cat === 4 || cat === 8) ? [straightHigh] : kickers;
  return { score: [cat, ...tie], label: LABELS[cat] };
}
export function compareScores(a, b) {
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const d = (a[i] || 0) - (b[i] || 0);
    if (d) return d;
  }
  return 0;
}
export function bestHand(cards) {
  let best = null;
  const n = cards.length;
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++)
    for (let d = c + 1; d < n; d++) for (let e = d + 1; e < n; e++) {
      const r = evaluate5([cards[a], cards[b], cards[c], cards[d], cards[e]]);
      if (!best || compareScores(r.score, best.score) > 0) best = r;
    }
  return best;
}

// Side pots from total hand contributions. players: [{seat, contributed, folded}]
export function sidePots(players) {
  const levels = [...new Set(players.map((p) => p.contributed).filter((x) => x > 0))].sort((a, b) => a - b);
  const pots = [];
  let prev = 0;
  for (const level of levels) {
    const contributors = players.filter((p) => p.contributed >= level);
    const amount = (level - prev) * contributors.length;
    const eligible = contributors.filter((p) => !p.folded).map((p) => p.seat);
    if (amount > 0) pots.push({ amount, eligible });
    prev = level;
  }
  return pots;
}

// Award pots. hands: Map seat -> {score,label} for showdown, or null if one survivor.
// Returns [{seat, amount, hand}] merged per seat. Odd chips go to earliest seat after dealer.
export function awardPots(players, hands, dealerSeat = 0) {
  const order = (seat) => (seat - dealerSeat - 1 + players.length * 2) % players.length;
  const won = new Map();
  for (const pot of sidePots(players)) {
    let winners = pot.eligible;
    if (hands && winners.length > 1) {
      let best = null;
      for (const s of winners) {
        const h = hands.get(s);
        if (!best || compareScores(h.score, best) > 0) best = h.score;
      }
      winners = winners.filter((s) => compareScores(hands.get(s).score, best) === 0);
    }
    if (!winners.length) continue;
    winners = [...winners].sort((a, b) => order(a) - order(b));
    const share = Math.floor(pot.amount / winners.length);
    let odd = pot.amount - share * winners.length;
    for (const s of winners) {
      const amt = share + (odd-- > 0 ? 1 : 0);
      const cur = won.get(s) || { seat: s, amount: 0, hand: hands?.get(s)?.label || '' };
      cur.amount += amt;
      won.set(s, cur);
    }
  }
  return [...won.values()].sort((a, b) => b.amount - a.amount);
}

// Monte Carlo equity using ONLY own hole + board (never other players' hole cards).
export function equityMonteCarlo(hole, board, opponents, sims = 300, rng = Math.random) {
  const known = new Set([...hole, ...board]);
  const pool = makeDeck().filter((c) => !known.has(c));
  let wins = 0;
  for (let i = 0; i < sims; i++) {
    const draw = shuffled(pool, rng);
    let idx = 0;
    const fullBoard = [...board];
    while (fullBoard.length < 5) fullBoard.push(draw[idx++]);
    const mine = bestHand([...hole, ...fullBoard]).score;
    let bestOpp = null, tied = 0, beaten = false;
    for (let o = 0; o < opponents; o++) {
      const opp = bestHand([draw[idx++], draw[idx++], ...fullBoard]).score;
      const cmp = compareScores(mine, opp);
      if (cmp < 0) { beaten = true; break; }
      if (cmp === 0) tied++;
      if (!bestOpp || compareScores(opp, bestOpp) > 0) bestOpp = opp;
    }
    if (!beaten) wins += tied ? 1 / (tied + 1) : 1;
  }
  return wins / sims;
}

const RANK_HE = { 14: 'אס', 13: 'מלך', 12: 'מלכה', 11: 'נסיך', 10: '10' };
export const rankNameHe = (rank) => RANK_HE[rank] || String(rank);
const pctHe = (value) => `${Math.round(value * 100)}%`;

function bestCombo(cards) {
  let best = null;
  const n = cards.length;
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++)
    for (let d = c + 1; d < n; d++) for (let e = d + 1; e < n; e++) {
      const combo = [cards[a], cards[b], cards[c], cards[d], cards[e]];
      const r = evaluate5(combo);
      if (!best || compareScores(r.score, best.score) > 0) best = { ...r, combo };
    }
  return best;
}

/* v0.36.1 — אישי, לא של הלוח: מפריד מה שני הקלפים שלי מוסיפים ממה
   שהלוח נותן לכולם. קלף גבוה/זוג שעל הלוח לא מוצג כיד אישית. */
export function describeOwnHand(hole, board = []) {
  if (!Array.isArray(hole) || hole.length !== 2) return { title: '', detail: '', draws: [], text: '' };
  const own = [...hole].sort((a, b) => rankOf(b) - rankOf(a));
  if (!board.length) {
    const [a, b] = own;
    const suited = suitOf(a) === suitOf(b);
    const title = rankOf(a) === rankOf(b)
      ? `זוג ${rankNameHe(rankOf(a))} בכיס שלך`
      : `יד פתיחה ${rankNameHe(rankOf(a))}-${rankNameHe(rankOf(b))} שלך`;
    const detail = rankOf(a) === rankOf(b)
      ? 'זוג מוכן משני הקלפים שלך'
      : `אין זוג עדיין · ${suited ? 'אותו סוג' : 'סוגים שונים'}${rankOf(a) - rankOf(b) === 1 ? ' · רצופים' : ''}`;
    return { title, detail, draws: [], relative: rankOf(a) === rankOf(b) ? 'יד מוכנה; החוזק תלוי בגובה הזוג ובפעולות' : 'אין יד מוכנה; החוזק תלוי במיקום ובפעולות', text: `${title} · ${detail}` };
  }

  const known = [...hole, ...board];
  const best = bestCombo(known);
  const cat = best.score[0];
  const tie = best.score.slice(1);
  const boardRanks = board.map(rankOf);
  const holeRanks = hole.map(rankOf);
  const boardHigh = Math.max(...boardRanks);
  const ownHigh = Math.max(...holeRanks);
  const countIn = (cards, rank) => cards.filter((c) => rankOf(c) === rank).length;
  const holeInBest = best.combo.filter((c) => hole.includes(c));
  const pairName = (rank) => ({14:'אס',13:'מלכים',12:'מלכות',11:'נסיכים'}[rank] || String(rank));
  const kickerInfo = (rank) => {
    if (!rank) return '';
    const mine = hole.some((c) => rankOf(c) === rank && holeInBest.includes(c));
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
      personal = holeInBest.length === 2 ? 'שני הקלפים שלך חלק מהיד' : `הקלף שלך ${rankNameHe(rankOf(holeInBest[0]))} משלים אותה`;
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
    const knownSet = new Set(known);
    const unknown = makeDeck().filter((c) => !knownSet.has(c));
    const flushOuts = []; const straightOuts = []; const pairOuts = [];
    for (const card of unknown) {
      const next = bestHand([...known, card]);
      const boardOnly = board.length + 1 >= 5 ? bestHand([...board, card]) : null;
      if (boardOnly && compareScores(next.score, boardOnly.score) <= 0) continue;
      if (cat < 5 && (next.score[0] === 5 || next.score[0] === 8)) flushOuts.push(card);
      if (cat < 4 && (next.score[0] === 4 || next.score[0] === 8)) straightOuts.push(card);
      if (cat === 0 && next.score[0] === 1 && holeRanks.includes(rankOf(card))) pairOuts.push(card);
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
      const completingRanks = [...new Set(straightOuts.map(rankOf))].sort((a, b) => a - b);
      const knownRanks = new Set(known.map(rankOf));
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
      const targets = [...new Set(pairOuts.map(rankOf))].sort((a, b) => b - a).map(rankNameHe).join('/');
      draws.push({ kind: 'pair', outs: pairOuts.length, ...c,
        text: `${pairOuts.length} אאוטים לזוג ${targets} שלך · ${pctHe(c.nextCard)} בקלף הבא${board.length === 3 ? ` (${pctHe(c.byRiver)} עד הריבר)` : ''}` });
    }
  }
  const detail = [personal, relative, ...draws.map((d) => d.text)].filter(Boolean).join(' · ');
  return { title, detail, draws, category: cat, personal, relative, text: `${title} · ${detail}` };
}

/* חוזק יחסי קצר מול טווח/פעולות, להמלצה בלבד. equity כבר מותאם
   למספר היריבים; facingBet מסמן שהטווח שמולך הראה כוח. */
export function relativeStrengthText({ equity = 0, opponents = 1, facingBet = false } = {}) {
  const who = opponents === 1 ? 'מול יריב פעיל אחד' : `מול ${opponents} יריבים פעילים`;
  const action = facingBet ? 'אחרי ההימור/העלאה מולך' : 'בלי הימור מולך';
  if (equity >= 0.72) return `חזק ${who} ${action}`;
  if (equity >= 0.56) return `מוביל במעט ${who} ${action}, לא יד לנפח בלי גבול`;
  if (equity >= 0.42) return `בינוני ופגיע ${who} ${action}`;
  return `מאחור ${who} ${action}; צריך מחיר טוב או משיכה`;
}
