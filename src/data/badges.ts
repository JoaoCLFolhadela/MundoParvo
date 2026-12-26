import { countries } from './index';
import { POINTS, standing, WORTH, type Progress } from './ranks';
import { MODULE_IDS, VIEWS, WORLD_IDS } from './spaceFinds';

/**
 * Badges mark discoveries. They give no Sapientia of their own: each shows what the discoveries it counts
 * brought in. Everything is worked out from what is already kept, so it is never stored twice.
 */
export type BadgeGroup = 'earth' | 'mind' | 'space';

export const BADGE_GROUPS: [BadgeGroup, string][] = [['earth', 'Terra'], ['mind', 'Ingenium'], ['space', 'Astra']];

export interface BadgeState extends Progress {
  /** Right answers in the best quiz round */
  best: number;
  feats: Record<string, number>;
}

export interface Badge {
  id: string;
  group: BadgeGroup;
  name: string;
  /** How it is earned */
  how: string;
  /** Not named, nor explained, until earned */
  secret?: boolean;
  have: number;
  of: number;
  /** The Sapientia its discoveries brought in */
  worth: number;
}

/** The charted lands of Europe. Vatican City has its own ledger and counts nowhere */
const EUROPE = new Set([
  'ALB', 'AND', 'AUT', 'BEL', 'BGR', 'BIH', 'BLR', 'CHE', 'CYP', 'CZE', 'DEU', 'DNK', 'ESP', 'EST', 'FIN', 'FRA',
  'GBR', 'GRC', 'HRV', 'HUN', 'IRL', 'ISL', 'ITA', 'LIE', 'LTU', 'LUX', 'LVA', 'MCO', 'MDA', 'MKD', 'MLT', 'MNE',
  'NLD', 'NOR', 'POL', 'PRT', 'ROU', 'RUS', 'SMR', 'SRB', 'SVK', 'SVN', 'SWE', 'UKR', 'XKX',
]);
const PLANETS = WORLD_IDS.slice(0, 7);
/** A quiz round, as in data/quiz.ts, which is too heavy to load here */
const ROUND = 10;

export function badges(p: BadgeState): Badge[] {
  const { done } = standing(p);
  const europe = Object.entries(countries).filter(([, c]) => EUROPE.has(c.iso3));
  const seen = new Set(p.seen);
  const found = new Set(p.found);
  const flag = (yes: boolean) => (yes ? 1 : 0);
  const perfect = 'perfect' in p.feats || p.best >= ROUND;

  /** One earned by counting: worth that many of whatever each brings */
  const count = (id: string, group: BadgeGroup, name: string, how: string, have: number, of: number, each: number): Badge =>
    ({ id, group, name, how, have: Math.min(have, of), of, worth: of * each });

  const explored = POINTS.country + 5 * POINTS.tab;
  return [
    count('first-pin', 'earth', 'Pin Prick', 'Read your first pin on the map.', p.pins.length, 1, POINTS.pin),
    count('ten-pins', 'earth', 'Pin Collector', 'Read 10 pins.', p.pins.length, 10, POINTS.pin),
    count('hundred-pins', 'earth', 'Human Pincushion', 'Read 100 pins.', p.pins.length, 100, POINTS.pin),
    count('cartographer', 'earth', 'Cartographer', 'Try 10 maps or layers.', done.layers.have, 10, POINTS.layer),
    count('night-owl', 'earth', 'Night Owl', 'See the world by night.', flag(p.layers.includes('night')), 1, POINTS.layer),
    count('grand-tour', 'earth', 'Grand Tour', 'Open every country in Europe.', europe.filter(([id]) => seen.has(id)).length, europe.length, POINTS.country),
    count('cover-to-cover', 'earth', 'Cover to Cover', 'Read every tab of 10 countries.', done.explored, 10, explored),

    { id: 'perfect', group: 'mind', name: 'Not a Parvo', how: 'Win all ten questions of a quiz round.', have: flag(perfect), of: 1, worth: p.feats.perfect ?? ROUND * WORTH[1] },
    {
      id: 'know-it-all', group: 'mind', name: 'Know-It-All', how: 'Win 100 different quiz questions.',
      have: Math.min(p.correct.length, 100), of: 100,
      worth: p.correct.slice(0, 100).reduce((sum, id) => sum + (p.worth[id] ?? WORTH[1]), 0),
    },
    count('creature-of-habit', 'mind', 'Creature of Habit', 'Read the fact of the day on 7 different days.', p.factDays.length, 7, POINTS.day),
    { id: 'true-parvo', group: 'mind', name: 'True Parvo', how: 'Finish a quiz round without a single right answer.', secret: true, have: flag('blank' in p.feats), of: 1, worth: 0 },

    count('oldest-light', 'space', 'Far Enough', 'Zoom all the way out to the oldest light.', done.space.views.have, VIEWS, POINTS.view),
    count('seven-worlds', 'space', 'Planet Hopper', 'See the other seven planets up close.', PLANETS.filter((id) => found.has(`world:${id}`)).length, PLANETS.length, POINTS.world),
    count('half-station', 'space', 'Space Lodger', 'Visit half of the space station’s modules.', done.space.modules.have, MODULE_IDS.length / 2, POINTS.module),
    { ...count('black-hole', 'space', 'Point of No Return', 'Fall into the black hole.', flag(done.space.fall), 1, POINTS.fall), secret: true },
    { ...count('the-end', 'space', 'The End of It All', 'Go on past the oldest light.', flag(done.space.ending), 1, POINTS.ending), secret: true },
  ];
}

export const earned = (b: Badge) => b.have >= b.of;
