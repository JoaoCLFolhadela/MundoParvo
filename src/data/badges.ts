import { CONFLICTS } from './conflicts';
import { LANDMARKS, pinKey } from './landmarks';
import { PILGRIMAGES } from './pilgrimages';
import { POINTS, standing, TABS_PER_COUNTRY, type Progress } from './ranks';
import { THING_IDS, VIEWS, WORLD_IDS } from './spaceFinds';
import { COUNTED } from './counted';

/**
 * Badges mark discoveries. They give no Sapientia of their own: each shows what the discoveries it counts
 * brought in. A growing badge changes its painting at each of five fixed steps; a single feat has one.
 * Most go on to a sixth, Laureatus. Where there is an end, it is everything, ornate gold stops just short, and
 * a set once finished is kept (`full`). The country badges count every country that exists. The upper steps of the
 * other sets are shares of the whole (`shares`), so they move up as content is added. The quiz and the daily facts have no end: theirs is a big number.
 */
export type BadgeGroup = 'earth' | 'mind' | 'space';

export const BADGE_GROUPS: [BadgeGroup, string][] = [['earth', 'Terra'], ['mind', 'Ingenium'], ['space', 'Astra']];

/** The places that count (counted.ts). The two country badges are measured against them all, not those charted so far */
const WORLD_COUNTRIES = COUNTED.size;

/** Every set of pins on the map. Reactors and space incidents are not sets of pins there */
const MAP_PINS = [...LANDMARKS.map(pinKey), ...PILGRIMAGES.map((r) => `road:${r.name}`), ...CONFLICTS.map((c) => `war:${c.name}`)];

/** The metal of each step of a growing badge */
export const METALS = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Ornate gold', 'Laureatus'];

export interface BadgeState extends Progress {
  /** What each perfect quiz round was worth, in the order they were won */
  perfects: number[];
  /** Quiz rounds finished without a right answer */
  blanks: number;
  /** Quiz questions missed once and since answered right */
  learned: string[];
  /** Sets that have been finished: they stay Laureatus */
  full: string[];
}

export interface Crown {
  have: number;
  need: number;
  /** What is counted, when it is not what the lower steps count */
  of?: string;
  /** Held now */
  held: boolean;
  /** The whole set is there now, to be remembered */
  finished?: boolean;
}

export interface Badge {
  id: string;
  group: BadgeGroup;
  name: string;
  /** What it counts */
  how: string;
  /** Not named, nor explained, until earned */
  secret?: boolean;
  have: number;
  /** What each counted step takes; Laureatus comes after these */
  steps: number[];
  /** Steps won: 0 is not yet earned */
  level: number;
  /** The painting in assets/badges, without its ending */
  art: string;
  /** The Sapientia the discoveries up to this step brought in */
  worth: number;
  /** The way to Laureatus, where a badge has one */
  crown?: Crown;
}

/** Stars and galaxies, among the things out there; the rest are what people have sent */
const SKY = new Set(['here', 'sgr', 'magellanic', 'andromeda', 'triangulum', 'virgo', 'perseus', 'coma', 'shapley']);
const CRAFT = THING_IDS.filter((id) => !SKY.has(id));

const sum = (of: number[]) => of.reduce((a, b) => a + b, 0);

/** Steps at these shares of a set, in fives when the set is a big one */
const shares = (all: number, ...of: number[]) => of.map((s) => (all >= 50 ? 5 * Math.round((all * s) / 5) : Math.round(all * s)));

export function badges(p: BadgeState): Badge[] {
  const { done } = standing(p);
  const found = new Set(p.found);
  // Never less than what is charted, should the atlas come to hold more
  const lands = Math.max(WORLD_COUNTRIES, done.countries.of);
  const flag = (yes: boolean) => (yes ? 1 : 0);
  // What has been seen of the sky, in the order found, at what each brought
  const sky = p.found.flatMap((key) => {
    const [kind, id] = key.split(':');
    return kind === 'world' && WORLD_IDS.includes(id) ? [POINTS.world] : kind === 'thing' && SKY.has(id) ? [POINTS.thing] : [];
  });

  /** A badge in five steps, and Laureatus after them if it has one. `worth` says what the first `n` discoveries brought */
  const growing = (id: string, group: BadgeGroup, name: string, how: string, have: number, steps: number[], worth: (n: number) => number, secret?: boolean, crown?: Crown): Badge => {
    const level = crown?.held ? steps.length + 1 : steps.filter((s) => have >= s).length;
    // Not yet earned, it shows its first painting, faded
    const at = Math.max(0, level - 1);
    return { id, group, name, how, secret, have, steps, level, crown, art: `${id}-${at + 1}`, worth: level ? worth(Math.min(have, steps[at] ?? have)) : 0 };
  };
  /** Laureatus at a number */
  const at = (have: number, need: number): Crown => ({ have, need, held: have >= need });
  /** A badge for a set with an end: Laureatus is all of it, and ornate gold just short */
  const set = (id: string, group: BadgeGroup, name: string, how: string, have: number, all: number, steps: number[], worth: (n: number) => number) => {
    const met = have >= all;
    return growing(id, group, name, how, have, steps, worth, false, { have, need: all, held: met || p.full.includes(id), finished: met });
  };
  const each = (n: number) => (count: number) => count * n;
  const feat = (id: string, group: BadgeGroup, name: string, how: string, yes: boolean, worth: number, secret?: boolean): Badge =>
    ({ id, group, name, how, secret, have: flag(yes), steps: [1], level: flag(yes), art: id, worth: yes ? worth : 0 });

  const read = new Set(p.pins);
  const pins = MAP_PINS.filter((key) => read.has(key)).length;
  const allPins = pins === MAP_PINS.length;
  return [
    growing('pins', 'earth', 'Pin Collector', 'Pins read on the map.', p.pins.length, [1, 25, 100, 250, 500], each(POINTS.pin), false,
      { have: pins, need: MAP_PINS.length, of: 'pins on the map', held: allPins || p.full.includes('pins'), finished: allPins }),
    set('cartographer', 'earth', 'Cartographer', 'Maps and layers tried.', done.layers.have, done.layers.of, [5, 15, ...shares(done.layers.of, 0.4, 0.65, 0.9)], each(POINTS.layer)),
    set('grand-tour', 'earth', 'Grand Tour', 'Countries opened.', done.countries.have, lands, [5, 25, 75, 125, 175], each(POINTS.country)),
    set('cover-to-cover', 'earth', 'Cover to Cover', 'Countries read through, every tab.', done.explored, lands, [1, 10, 40, 90, 175], each(POINTS.country + TABS_PER_COUNTRY * POINTS.tab)),
    feat('night-owl', 'earth', 'Night Owl', 'See the world by night.', p.layers.includes('night'), POINTS.layer),

    growing('perfect', 'mind', 'Not a Parvo', 'Quiz rounds with all ten right.', p.perfects.length, [1, 3, 5, 10, 25], (n) => sum(p.perfects.slice(0, n)), false, at(p.perfects.length, 50)),
    growing('know-it-all', 'mind', 'Know-It-All', 'Different quiz questions won.', p.correct.length, [25, 100, 250, 500, 1000],
      (n) => sum(p.correct.slice(0, n).map((id) => p.worth[id] ?? 10)), false,
      at(p.correct.length, 1250)),
    growing('creature-of-habit', 'mind', 'Creature of Habit', 'Days with a fact of the day read.', p.factDays.length, [3, 7, 30, 100, 200], each(POINTS.day), false, at(p.factDays.length, 365)),
    growing('lesson-learned', 'mind', 'Lesson Learned', 'Questions got right after missing them.', p.learned.length, [5, 15, 40, 80, 150],
      (n) => sum(p.learned.slice(0, n).map((id) => p.worth[id] ?? 10)), false, at(p.learned.length, 300)),
    feat('true-parvo', 'mind', 'True Parvo', 'A quiz round without a single right answer.', p.blanks > 0, 10 * POINTS.miss, true),

    set('heavens', 'space', 'Stargazer', 'Planets, moons, stars and galaxies seen.', sky.length, WORLD_IDS.length + SKY.size, [1, 5, ...shares(WORLD_IDS.length + SKY.size, 0.4, 0.65, 0.9)], (n) => sum(sky.slice(0, n))),
    set('craft', 'space', 'Satellite Spotter', 'Satellites, probes and landers found.', CRAFT.filter((id) => found.has(`thing:${id}`)).length, CRAFT.length, [1, 5, ...shares(CRAFT.length, 0.4, 0.65, 0.9)], each(POINTS.thing)),
    set('oldest-light', 'space', 'Far Enough', 'Views on the way out into space.', done.space.views.have, VIEWS, [1, 2, 3, 5, VIEWS - 1], each(POINTS.view)),
    feat('ascent', 'space', 'On Giants’ Shoulders', 'Read every discovery on the way up to space.', done.space.steps.have === done.space.steps.of, done.space.steps.of * POINTS.thing),
    feat('black-hole', 'space', 'Point of No Return', 'Fall into the black hole.', done.space.fall, POINTS.fall, true),
    feat('icarus', 'space', 'Icarus', 'Fly too close to the Sun.', done.space.icarus, POINTS.icarus, true),
    feat('the-end', 'space', 'The End of It All', 'Go on past the oldest light.', done.space.ending, POINTS.ending, true),
  ];
}
