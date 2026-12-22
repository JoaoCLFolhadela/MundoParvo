/** Ranks and points. Exploring counts the first time only; so does each question answered right. */
export const POINTS = { country: 10, layer: 5, fact: 2, answer: 20 };

export interface Rank {
  name: string;
  /** Points needed in all */
  total: number;
  /** Of those, points that must come from the quiz */
  quiz: number;
  /** Out of reach until the space levels exist */
  locked?: boolean;
}

export const RANKS: Rank[] = [
  { name: 'Voyager', total: 0, quiz: 0 },
  { name: 'Explorer', total: 100, quiz: 0 },
  { name: 'Cartographer', total: 500, quiz: 200 },
  { name: 'Connoisseur of the World', total: 1500, quiz: 1000 },
  { name: 'God of Olympus', total: 0, quiz: 0, locked: true },
];

export interface Progress {
  seen: string[];
  layers: string[];
  facts: string[];
  correct: string[];
}

export function standing(p: Progress) {
  const quiz = p.correct.length * POINTS.answer;
  const explored = p.seen.length * POINTS.country + p.layers.length * POINTS.layer + p.facts.length * POINTS.fact;
  const total = explored + quiz;
  let index = 0;
  while (index + 1 < RANKS.length && !RANKS[index + 1].locked && total >= RANKS[index + 1].total && quiz >= RANKS[index + 1].quiz) index++;
  const next = RANKS[index + 1] && !RANKS[index + 1].locked ? RANKS[index + 1] : undefined;
  return { total, quiz, explored, index, rank: RANKS[index], next };
}
