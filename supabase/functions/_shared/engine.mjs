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

/* תיאור עובדתי של היד שלי בלבד: קלפי הכיס שלי + הלוח הגלוי.
   לא המלצה ולא מידע על יריבים. משמש תגית ליד היד ביחיד ובחברים. */
export function describeOwnHand(hole, board = []) {
  if (!Array.isArray(hole) || hole.length !== 2) return { title: '', detail: '', draws: [], text: '' };
  const own = [...hole].sort((a, b) => rankOf(b) - rankOf(a));
  if (!board.length) {
    const [a, b] = own;
    const suited = suitOf(a) === suitOf(b);
    const title = rankOf(a) === rankOf(b)
      ? `זוג ${rankNameHe(rankOf(a))} בכיס`
      : `יד פתיחה ${rankNameHe(rankOf(a))}-${rankNameHe(rankOf(b))}`;
    const detail = rankOf(a) === rankOf(b)
      ? 'זוג מוכן לפני הפלופ'
      : `${suited ? 'אותו סוג' : 'סוגים שונים'}${rankOf(a) - rankOf(b) === 1 ? ' · רצופים' : ''}`;
    return { title, detail, draws: [], text: `${title} · ${detail}` };
  }

  const known = [...hole, ...board];
  const best = bestHand(known);
  const cat = best.score[0];
  const tie = best.score.slice(1);
  const boardRanks = board.map(rankOf);
  const boardBest = board.length >= 5 ? bestHand(board) : null;
  const playsBoard = Boolean(boardBest && compareScores(best.score, boardBest.score) === 0);
  let title;
  if (cat === 8) title = tie[0] === 14 ? 'סדרה מלכותית בצבע' : `סדרה בצבע עד ${rankNameHe(tie[0])}`;
  else if (cat === 7) title = `רביעיית ${rankNameHe(tie[0])}`;
  else if (cat === 6) title = `בית מלא: ${rankNameHe(tie[0])} מעל ${rankNameHe(tie[1])}`;
  else if (cat === 5) title = `צבע עד ${rankNameHe(tie[0])}`;
  else if (cat === 4) title = `סדרה עד ${rankNameHe(tie[0])}`;
  else if (cat === 3) {
    const pocket = rankOf(hole[0]) === rankOf(hole[1]) && boardRanks.includes(rankOf(hole[0]));
    title = `${pocket ? 'סט' : 'שלישייה'} ${rankNameHe(tie[0])}`;
  } else if (cat === 2) title = `שני זוגות: ${rankNameHe(tie[0])} ו${rankNameHe(tie[1])}`;
  else if (cat === 1) {
    const pairRank = tie[0];
    const pocket = rankOf(hole[0]) === rankOf(hole[1]) && rankOf(hole[0]) === pairRank;
    const usesHole = hole.some((c) => rankOf(c) === pairRank);
    const place = pocket && pairRank > Math.max(...boardRanks) ? 'בכיס, מעל הלוח'
      : pocket ? 'בכיס'
      : !usesHole ? 'על הלוח'
      : pairRank === Math.max(...boardRanks) ? 'זוג עליון' : 'זוג בינוני/נמוך';
    title = `זוג ${rankNameHe(pairRank)} · ${place}`;
  } else title = `קלף גבוה ${rankNameHe(tie[0])}`;

  const draws = [];
  if (board.length === 3 || board.length === 4) {
    const knownSet = new Set(known);
    const unknown = makeDeck().filter((c) => !knownSet.has(c));
    const flushOuts = [];
    const straightOuts = [];
    for (const card of unknown) {
      const next = bestHand([...known, card]);
      // אאוט נחשב רק אם קלף הכיס שלי באמת תורם מעבר ללוח.
      const boardOnly = board.length + 1 >= 5 ? bestHand([...board, card]) : null;
      if (boardOnly && compareScores(next.score, boardOnly.score) <= 0) continue;
      if (cat < 5 && next.score[0] >= 5 && next.score[0] !== 6 && next.score[0] !== 7) {
        // צבע/סדרה בצבע בלבד; בית מלא/רביעייה אינם משיכת צבע.
        if (next.score[0] === 5 || next.score[0] === 8) flushOuts.push(card);
      }
      if (cat < 4 && (next.score[0] === 4 || next.score[0] === 8)) straightOuts.push(card);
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
      draws.push({
        kind: 'flush', outs: flushOuts.length, ...c,
        text: `משיכת צבע · ${pctHe(c.nextCard)} לצבע בקלף הבא${board.length === 3 ? ` (${pctHe(c.byRiver)} עד הריבר)` : ''}`,
      });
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
      const kind = openEnded ? 'משיכת סדרה פתוחה' : completingRanks.length >= 2 ? 'משיכת סדרה כפולה' : 'משיכת סדרה עם חור';
      const c = chance(straightOuts.length);
      draws.push({
        kind: 'straight', outs: straightOuts.length, completingRanks, ...c,
        text: `${kind} · ${pctHe(c.nextCard)} לסדרה בקלף הבא${board.length === 3 ? ` (${pctHe(c.byRiver)} עד הריבר)` : ''}`,
      });
    }
  }
  const detail = playsBoard ? 'היד על הלוח — כולם משחקים אותה' : draws.map((d) => d.text).join(' · ');
  return { title, detail, draws, category: cat, text: detail ? `${title} · ${detail}` : title };
}
