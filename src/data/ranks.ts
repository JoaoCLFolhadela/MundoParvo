import { countries } from './index';
import { LANDMARK_LAYERS } from './landmarks';
import { MAP_MODES } from './mapModes';

/**
 * Rank comes from points, which are only ever earned, never lost. There is no ceiling.
 * Facts of the day take only a tap, so they are a small hidden bonus, plus a little for each day one is read.
 */
export const POINTS = { country: 20, tab: 16, layer: 30, fact: 8, day: 10, answer: 10 };
/** Tabs in a ledger: opening a country and reading all of them is worth 100 */
export const TABS_PER_COUNTRY = 5;
/**
 * Everything there is to explore is worth this share of the whole journey; the rest has to be won
 * in the quiz. The marks for each rank follow from it, so they rise as countries and layers are added.
 */
const EXPLORE_SHARE = 0.6;

export interface Rank {
  name: string;
  /** Where the rank sits on the journey, 0–100; its mark in points is worked out from this */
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
  tabs: string[];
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
    tabs: { have: p.tabs.filter((t) => t.split(':')[0] in countries).length, of: lands * TABS_PER_COUNTRY },
    layers: { have: p.layers.filter((l) => LAYERS.has(l)).length, of: LAYERS.size },
  };
  const points =
    done.countries.have * POINTS.country +
    done.tabs.have * POINTS.tab +
    done.layers.have * POINTS.layer +
    charted(p.facts) * POINTS.fact +
    p.factDays.length * POINTS.day +
    p.correct.length * POINTS.answer;
  const whole = (lands * (POINTS.country + TABS_PER_COUNTRY * POINTS.tab + POINTS.fact) + LAYERS.size * POINTS.layer) / EXPLORE_SHARE;
  // Round hundreds read better than exact shares
  const marks = RANKS.map((r) => Math.round((r.at * whole) / 10_000) * 100);
  let index = 0;
  while (index + 1 < RANKS.length && !RANKS[index + 1].locked && points >= marks[index + 1]) index++;
  const next = RANKS[index + 1] && !RANKS[index + 1].locked ? { ...RANKS[index + 1], mark: marks[index + 1] } : undefined;
  return { points, marks, done: { ...done, quiz: p.correct.length }, index, rank: RANKS[index], next };
}
