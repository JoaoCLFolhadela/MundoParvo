import { countries } from './index';
import { LANDMARK_LAYERS } from './landmarks';
import { MAP_MODES } from './mapModes';

/**
 * Rank comes from how far along the journey you are, in percent. 100% is the whole Earth, but it
 * has no ceiling: more questions than the goal, and a fact read each day, carry on past it.
 * Exploring can give at most 60%
 * (every charted country and every layer, plus a small hidden bonus for facts of the day, which take only a tap);
 * the rest has to be won in the quiz.
 * Shares, not points, so the balance holds as countries and layers are added.
 */
export const SHARE = { countries: 40, facts: 3, layers: 17, quiz: 40 };
/** Different questions answered right for the quiz's full share */
export const QUIZ_GOAL = 400;
/** Percent for each day a fact of the day is read: slow on purpose, and hidden */
export const DAY_BONUS = 0.1;

export interface Rank {
  name: string;
  /** Percent of the journey needed */
  at: number;
  /** Out of reach until the space levels exist */
  locked?: boolean;
}

export const RANKS: Rank[] = [
  { name: 'Parvo', at: 0 },
  { name: 'Curious Parvo', at: 4 },
  { name: 'Wandering Parvo', at: 10 },
  { name: 'Travelled Parvo', at: 18 },
  { name: 'Learned Parvo', at: 28 },
  { name: 'Worldly Parvo', at: 42 },
  { name: 'Wise Parvo', at: 65 },
  { name: 'Enlightened Parvo', at: 90 },
  { name: 'Parvo God', at: 100, locked: true },
];

export interface Progress {
  seen: string[];
  layers: string[];
  facts: string[];
  factDays: string[];
  correct: string[];
}

/** Every map layer and set of pins that can be tried (the plain political map is free) */
const LAYERS = new Set<string>([
  ...MAP_MODES.filter((m) => m.id !== 'political').map((m) => m.id),
  ...LANDMARK_LAYERS.map((l) => `pins:${l.kind}`),
  'roads',
  'wars',
  'centre',
]);

export function standing(p: Progress) {
  const charted = (ids: string[]) => ids.filter((id) => id in countries).length;
  const lands = Object.keys(countries).length;
  const done = {
    countries: { have: charted(p.seen), of: lands },
    facts: { have: charted(p.facts), of: lands },
    layers: { have: p.layers.filter((l) => LAYERS.has(l)).length, of: LAYERS.size },
    quiz: { have: p.correct.length, of: QUIZ_GOAL },
  };
  const shares = (Object.keys(SHARE) as (keyof typeof SHARE)[]).reduce((sum, k) => sum + (SHARE[k] * done[k].have) / done[k].of, 0);
  const exact = shares + p.factDays.length * DAY_BONUS;
  // Rounded down, so a rank is never shown as reached before it is (the nudge absorbs float error)
  const percent = Math.floor(exact + 1e-9);
  let index = 0;
  while (index + 1 < RANKS.length && !RANKS[index + 1].locked && percent >= RANKS[index + 1].at) index++;
  const next = RANKS[index + 1] && !RANKS[index + 1].locked ? RANKS[index + 1] : undefined;
  return { percent, done, index, rank: RANKS[index], next };
}
