import { countries } from './index';
import { LANDMARK_LAYERS } from './landmarks';
import { MAP_MODES } from './mapModes';
import type { LayerIconId } from '../components/LayerIcons';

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
  /** Drawn on the rank's medal, struck in this metal */
  icon: LayerIconId;
  metal: 'iron' | 'bronze' | 'silver' | 'gold';
  /** Out of reach until the space levels exist */
  locked?: boolean;
}

export const RANKS: Rank[] = [
  { name: 'Parvo', at: 0, icon: 'parvo', metal: 'iron' },
  { name: 'Curious Parvo', at: 4, icon: 'faith', metal: 'iron' },
  { name: 'Wandering Parvo', at: 10, icon: 'compass', metal: 'bronze' },
  { name: 'Travelled Parvo', at: 18, icon: 'banner', metal: 'bronze' },
  { name: 'Learned Parvo', at: 28, icon: 'book', metal: 'silver' },
  { name: 'Worldly Parvo', at: 42, icon: 'land', metal: 'silver' },
  { name: 'Wise Parvo', at: 65, icon: 'temple', metal: 'gold' },
  { name: 'Enlightened Parvo', at: 90, icon: 'sun', metal: 'gold' },
  { name: 'Parvo God', at: 100, icon: 'energy', metal: 'gold', locked: true },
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
  // Explored: opened, with every tab read. A country on the way there already earns its part of the points.
  const read = new Map<string, number>();
  for (const t of p.tabs) read.set(t.split(':')[0], (read.get(t.split(':')[0]) ?? 0) + 1);
  const explored = Object.keys(countries).filter((id) => p.seen.includes(id) && read.get(id) === TABS_PER_COUNTRY).length;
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
  /** How far from the last rank's mark to the next one's, 0–1 */
  const progress = next ? Math.max(0, (points - marks[index]) / (next.mark - marks[index])) : 1;
  return { points, marks, progress, done: { ...done, explored, quiz: p.correct.length }, index, rank: RANKS[index], next };
}
