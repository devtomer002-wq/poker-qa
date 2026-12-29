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

const LABELS = ['קלף גבוה', 'זוג', 'שני זוגות', 'שלישייה', 'סטרייט', 'פלאש', 'פול האוס', 'רביעייה', 'סטרייט פלאש'];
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
