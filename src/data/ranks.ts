import { countries } from './index';
import { LANDMARK_LAYERS } from './landmarks';
import { MAP_MODES } from './mapModes';
import { MODULE_IDS, SPACE_LAYERS, SPACE_TABS, STEP_IDS, THING_IDS, VIEWS, WORLD_IDS } from './spaceFinds';

/**
 * Rank comes from points, which are only ever earned, never lost. There is no ceiling.
 * Facts of the day take only a tap, so they are a small hidden bonus, plus a little for each day one is read.
 */
export const POINTS = { country: 20, tab: 16, layer: 10, fact: 8, day: 10, pin: 1, miss: 1, view: 20, world: 20, thing: 10, module: 5, fall: 50, icarus: 50, ending: 300 };
/** What a quiz answer is worth: easy, medium, hard */
export const WORTH = [5, 10, 20] as const;
/** Answers won before questions had levels were all worth this, and still are */
const FLAT = 10;
/** Tabs in a ledger: opening a country and reading all of them is worth 100 */
export const TABS_PER_COUNTRY = 5;
/**
 * Everything there is to explore is worth this share of the whole journey; the rest has to be won
 * in the quiz. The marks for each rank follow from it, so they rise as countries and layers are added.
 */
const EXPLORE_SHARE = 0.6;

export interface Rank {
  name: string;
  /** Where the rank sits on the journey, 0–100; its mark in points is worked out from this. The squares of 0 and 2–10, so each step is a little longer than the last */
  at: number;
  /** Its shield in assets/ranks */
  art: string;
  /** A line or two on who holds it, for the rank's card */
  about: string;
}

/** The last rank open to someone who has not yet zoomed all the way out into space */
export const SPACE_GATE = 1;

export const RANKS: Rank[] = [
  { name: 'Parvo', at: 0, art: 'parvo', about: 'Small, foolish and freshly arrived in a very big world.' },
  { name: 'Curious Parvo', at: 4, art: 'curious-parvo', about: 'A first light, and a few questions about what lies next door.' },
  { name: 'Wandering Parvo', at: 9, art: 'wandering-parvo', about: 'Off the doorstep, compass in hand, not always sure of the way.' },
  { name: 'Seafaring Parvo', at: 16, art: 'seafaring-parvo', about: 'Has lost sight of land and found there is more of it.' },
  { name: 'Learned Parvo', at: 25, art: 'learned-parvo', about: 'Reads the ledgers and even remembers some of them.' },
  { name: 'Worldly Parvo', at: 36, art: 'worldly-parvo', about: 'Knows the world is round, and roughly who is on it.' },
  { name: 'Wise Parvo', at: 49, art: 'wise-parvo', about: 'Has seen enough to know how little a parvo knows.' },
  { name: 'Enlightened Parvo', at: 64, art: 'enlightened-parvo', about: 'Borders, flags and quarrels all look small from here.' },
  { name: 'Parvo Demigod', at: 81, art: 'parvo-demigod', about: 'Half mortal, half atlas, with the summit in sight.' },
  { name: 'Parvo God', at: 100, art: 'parvo-god', about: 'Sees the whole little world from Olympus, and is still a parvo.' },
];

export interface Progress {
  seen: string[];
  tabs: string[];
  layers: string[];
  facts: string[];
  factDays: string[];
  correct: string[];
  worth: Record<string, number>;
  space: boolean;
  found: string[];
  pins: string[];
  /** Quiz answers got wrong or left to run out */
  misses: number;
}

/** Every map layer and set of pins that can be tried (the plain political map is free) */
const LAYERS = new Set<string>([
  ...MAP_MODES.filter((m) => m.id !== 'political').map((m) => m.id),
  ...LANDMARK_LAYERS.map((l) => `pins:${l.kind}`),
  'roads',
  'wars',
  'centre',
  ...SPACE_LAYERS.map((l) => `space:${l}`),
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
  const found = new Set(p.found);
  const among = (kind: string, ids: string[]) => ({ have: ids.filter((id) => found.has(`${kind}:${id}`)).length, of: ids.length });
  const space = {
    // Whoever has seen the oldest light has passed every stop on the way
    views: { have: p.space ? VIEWS : p.found.filter((k) => k.startsWith('view:')).length, of: VIEWS },
    worlds: among('world', WORLD_IDS),
    things: among('thing', THING_IDS),
    tabs: among('tab', SPACE_TABS),
    modules: among('module', MODULE_IDS),
    steps: among('step', STEP_IDS),
    fall: found.has('fall'),
    icarus: found.has('icarus'),
    ending: found.has('ending'),
  };
  const points =
    done.countries.have * POINTS.country +
    done.tabs.have * POINTS.tab +
    done.layers.have * POINTS.layer +
    charted(p.facts) * POINTS.fact +
    space.views.have * POINTS.view +
    space.worlds.have * POINTS.world +
    space.things.have * POINTS.thing +
    space.tabs.have * POINTS.tab +
    space.modules.have * POINTS.module +
    space.steps.have * POINTS.thing +
    // Bonuses too, like pins: the ending, the black hole and Icarus are not needed to fill the map of things
    (space.fall ? POINTS.fall : 0) +
    (space.icarus ? POINTS.icarus : 0) +
    (space.ending ? POINTS.ending : 0) +
    p.factDays.length * POINTS.day +
    p.correct.reduce((sum, id) => sum + (p.worth[id] ?? FLAT), 0) +
    // Bonuses on top: pins and wrong answers are left out of the whole, so they never raise the marks
    p.pins.length * POINTS.pin +
    p.misses * POINTS.miss;
  const out = VIEWS * POINTS.view + WORLD_IDS.length * POINTS.world + THING_IDS.length * POINTS.thing + SPACE_TABS.length * POINTS.tab + MODULE_IDS.length * POINTS.module + STEP_IDS.length * POINTS.thing;
  const whole = (lands * (POINTS.country + TABS_PER_COUNTRY * POINTS.tab + POINTS.fact) + LAYERS.size * POINTS.layer + out) / EXPLORE_SHARE;
  // Round hundreds read better than exact shares
  const marks = RANKS.map((r) => Math.round((r.at * whole) / 10_000) * 100);
  let index = 0;
  // Points keep counting while a rank is shut, so the trip into space jumps straight to the rank earned
  const top = p.space ? RANKS.length - 1 : SPACE_GATE;
  while (index < top && points >= marks[index + 1]) index++;
  /** The next rank waits for that trip, whatever the points */
  const gated = index === top && !p.space;
  const next = RANKS[index + 1] ? { ...RANKS[index + 1], mark: marks[index + 1] } : undefined;
  /** How far from the last rank's mark to the next one's, 0–1 */
  const progress = next ? Math.min(1, Math.max(0, (points - marks[index]) / (next.mark - marks[index]))) : 1;
  return { points, marks, progress, done: { ...done, explored, quiz: p.correct.length, pins: p.pins.length, misses: p.misses, space }, index, rank: RANKS[index], next, gated };
}
