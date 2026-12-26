import { POINTS, standing, TABS_PER_COUNTRY, type Progress } from './ranks';
import { THING_IDS, VIEWS, WORLD_IDS } from './spaceFinds';

/**
 * Badges mark discoveries. They give no Sapientia of their own: each shows what the discoveries it counts
 * brought in. A growing badge changes its painting at each of five steps; a single feat has one. Everything
 * is worked out from what is already kept. The steps are fixed numbers, so new countries or places never
 * take a step back.
 */
export type BadgeGroup = 'earth' | 'mind' | 'space';

export const BADGE_GROUPS: [BadgeGroup, string][] = [['earth', 'Terra'], ['mind', 'Ingenium'], ['space', 'Astra']];

/** The metal of each step of a growing badge */
export const METALS = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Ornate gold'];

export interface BadgeState extends Progress {
  /** What each perfect quiz round was worth, in the order they were won */
  perfects: number[];
  /** Quiz rounds finished without a right answer */
  blanks: number;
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
  /** What each step takes */
  steps: number[];
  /** Steps won: 0 is not yet earned */
  level: number;
  /** The painting in assets/badges, without its ending */
  art: string;
  /** The Sapientia the discoveries up to this step brought in */
  worth: number;
}

/** Stars and galaxies, among the things out there; the rest are what people have sent */
const SKY = new Set(['sun', 'here', 'sgr', 'magellanic', 'andromeda', 'triangulum', 'virgo', 'perseus', 'coma', 'shapley']);
const CRAFT = THING_IDS.filter((id) => !SKY.has(id));

const sum = (of: number[]) => of.reduce((a, b) => a + b, 0);

export function badges(p: BadgeState): Badge[] {
  const { done } = standing(p);
  const found = new Set(p.found);
  const flag = (yes: boolean) => (yes ? 1 : 0);
  // What has been seen of the sky, in the order found, at what each brought
  const sky = p.found.flatMap((key) => {
    const [kind, id] = key.split(':');
    return kind === 'world' && WORLD_IDS.includes(id) ? [POINTS.world] : kind === 'thing' && SKY.has(id) ? [POINTS.thing] : [];
  });

  /** A badge in five steps. `worth` says what the first `n` discoveries brought */
  const growing = (id: string, group: BadgeGroup, name: string, how: string, have: number, steps: number[], worth: (n: number) => number, secret?: boolean): Badge => {
    const level = steps.filter((s) => have >= s).length;
    // Not yet earned, it shows its first painting, faded
    const at = Math.max(0, level - 1);
    return { id, group, name, how, secret, have, steps, level, art: `${id}-${at + 1}`, worth: level ? worth(steps[at]) : 0 };
  };
  const each = (n: number) => (count: number) => count * n;
  const feat = (id: string, group: BadgeGroup, name: string, how: string, yes: boolean, worth: number, secret?: boolean): Badge =>
    ({ id, group, name, how, secret, have: flag(yes), steps: [1], level: flag(yes), art: id, worth: yes ? worth : 0 });

  return [
    growing('pins', 'earth', 'Pin Collector', 'Pins read on the map.', p.pins.length, [1, 10, 50, 100, 250], each(POINTS.pin)),
    growing('cartographer', 'earth', 'Cartographer', 'Maps and layers tried.', done.layers.have, [3, 10, 20, 30, 40], each(POINTS.layer)),
    growing('grand-tour', 'earth', 'Grand Tour', 'Countries opened.', done.countries.have, [5, 10, 20, 35, 50], each(POINTS.country)),
    growing('cover-to-cover', 'earth', 'Cover to Cover', 'Countries read through, every tab.', done.explored, [1, 5, 10, 25, 50], each(POINTS.country + TABS_PER_COUNTRY * POINTS.tab)),
    feat('night-owl', 'earth', 'Night Owl', 'See the world by night.', p.layers.includes('night'), POINTS.layer),

    growing('perfect', 'mind', 'Not a Parvo', 'Quiz rounds with all ten right.', p.perfects.length, [1, 3, 5, 10, 25], (n) => sum(p.perfects.slice(0, n))),
    growing('know-it-all', 'mind', 'Know-It-All', 'Different quiz questions won.', p.correct.length, [25, 100, 250, 500, 1000],
      (n) => sum(p.correct.slice(0, n).map((id) => p.worth[id] ?? 10))),
    growing('creature-of-habit', 'mind', 'Creature of Habit', 'Days with a fact of the day read.', p.factDays.length, [3, 7, 30, 100, 365], each(POINTS.day)),
    growing('true-parvo', 'mind', 'True Parvo', 'Quiz rounds without a single right answer.', p.blanks, [1, 3, 5, 10, 25], () => 0, true),

    growing('heavens', 'space', 'Stargazer', 'Planets, moons, stars and galaxies seen.', sky.length, [1, 5, 12, 20, 29], (n) => sum(sky.slice(0, n))),
    growing('craft', 'space', 'Satellite Spotter', 'Satellites, probes and landers found.', CRAFT.filter((id) => found.has(`thing:${id}`)).length, [1, 5, 10, 18, 27], each(POINTS.thing)),
    growing('oldest-light', 'space', 'Far Enough', 'Views on the way out into space.', done.space.views.have, [1, 2, 3, 5, VIEWS], each(POINTS.view)),
    feat('black-hole', 'space', 'Point of No Return', 'Fall into the black hole.', done.space.fall, POINTS.fall, true),
    feat('the-end', 'space', 'The End of It All', 'Go on past the oldest light.', done.space.ending, POINTS.ending, true),
  ];
}
