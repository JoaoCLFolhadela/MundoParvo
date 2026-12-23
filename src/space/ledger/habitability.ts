/*
 * Habitability score: an idea João asked for and approved on Dec 23 2026, built as OUR OWN judgement and shown in the
 * app as that. It is not a measurement, not a published index and not a chance of life. Every number below was chosen
 * by us; the references only back the events they are judged from, none of them gives a score.
 *
 * Five things, 0 to 20 each, total out of 100:
 *   water        liquid water. 20 = oceans at the surface for ages. Buried oceans score high but under 20;
 *                rare brines or water only deep down score low.
 *   warmth       temperatures where water is liquid and large molecules hold together (about −20 to 120 °C),
 *                in the best place that has the water.
 *   energy       something to live off: sunlight, or chemical and tidal energy.
 *   ingredients  carbon, hydrogen, nitrogen, oxygen, phosphorus and sulfur within reach.
 *   shelter      cover from radiation and from losing the air or water: magnetic field, thick air, rock or ice.
 *
 * What the judgement rests on:
 *   Brightening Sun, loss of Earth's oceans in about a billion years, red giant in about 5 to 7.5 billion:
 *     Schröder & Smith 2008, https://doi.org/10.1111/j.1365-2966.2008.13022.x ; https://en.wikipedia.org/wiki/Future_of_Earth
 *   Venus may have had water until about a billion years ago (disputed): Way et al. 2016,
 *     https://doi.org/10.1002/2016GL069790
 *   Mars wet before about 3 billion years ago: https://en.wikipedia.org/wiki/Water_on_Mars
 *   Ocean moons: https://en.wikipedia.org/wiki/Europa_(moon) , https://en.wikipedia.org/wiki/Enceladus
 *   Titan under a red giant Sun: Lorenz et al. 1997, https://doi.org/10.1029/97GL52843
 *   Water on the Moon: https://en.wikipedia.org/wiki/Lunar_water
 * Other ledgers reuse this table; change a number only with a reason.
 */
export const PARTS = ['Water', 'Warmth', 'Energy', 'Ingredients', 'Shelter'] as const;
type Score = [water: number, warmth: number, energy: number, ingredients: number, shelter: number];

/** Billions of years from today */
export const TIMES = [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7.5];

export interface Contender {
  id: string;
  name: string;
  /** One score per entry of TIMES; null once it no longer exists */
  at: (Score | null)[];
}

const same = (s: Score, n: number): Score[] => Array<Score>(n).fill(s);

export const CONTENDERS: Contender[] = [
  { id: 'earth', name: 'Earth', at: [[19, 14, 17, 18, 8], [20, 17, 19, 19, 14], [20, 18, 19, 20, 17], [20, 19, 20, 20, 19], [20, 19, 20, 20, 19], [10, 9, 20, 19, 17], [2, 2, 18, 16, 13], [0, 0, 14, 12, 10], [0, 0, 11, 10, 8], [0, 0, 8, 8, 5], [0, 0, 4, 4, 2], null] },
  { id: 'venus', name: 'Venus', at: [[14, 12, 13, 15, 9], [13, 11, 13, 15, 9], [11, 9, 12, 14, 9], [8, 6, 11, 13, 8], [1, 2, 10, 9, 3], [0, 1, 8, 8, 3], [0, 1, 8, 8, 3], [0, 0, 7, 7, 2], [0, 0, 6, 6, 2], [0, 0, 5, 6, 1], [0, 0, 2, 3, 0], null] },
  { id: 'mars', name: 'Mars', at: [[17, 11, 13, 15, 11], [11, 8, 11, 14, 7], [5, 4, 8, 13, 4], [4, 3, 7, 12, 3], [3, 3, 7, 12, 2], [3, 4, 7, 12, 2], [3, 5, 8, 12, 2], [3, 7, 8, 11, 2], [3, 9, 9, 11, 2], [4, 11, 9, 10, 2], [2, 10, 9, 9, 1], [1, 4, 8, 8, 1]] },
  { id: 'europa', name: 'Europa', at: [...same([18, 9, 11, 12, 17], 9), [18, 10, 11, 12, 16], [14, 13, 12, 12, 9], [5, 7, 11, 11, 5]] },
  { id: 'enceladus', name: 'Enceladus', at: [[10, 8, 9, 12, 13], ...same([14, 9, 11, 13, 14], 3), ...same([17, 9, 12, 14, 15], 5), [16, 10, 12, 14, 13], [11, 13, 12, 12, 8], [3, 6, 9, 9, 4]] },
  { id: 'titan', name: 'Titan', at: [...same([9, 2, 9, 16, 14], 9), [10, 6, 10, 16, 14], [17, 14, 13, 17, 12], [13, 10, 13, 16, 8]] },
  { id: 'moon', name: 'Moon', at: [[2, 3, 5, 5, 3], ...same([1, 1, 4, 3, 1], 10), null] },
];

export const total = (s: Score | null) => (s ? s.reduce((a, b) => a + b, 0) : null);

export const TIME_LABELS = TIMES.map((t) => (t === 0 ? 'Today' : t < 0 ? `${-t} billion years ago` : `${t} billion years from now`));

/** What was or will be going on, for each entry of TIMES */
export const MOMENTS = [
  'The young planets. Venus, Earth and Mars may all have open water.',
  'Mars is starting to dry out.',
  'Mars is a cold desert. Venus may still be mild.',
  'Venus is turning into an oven.',
  'Only the Earth has seas in the open. Ice moons hide theirs.',
  'The brighter Sun is boiling away the Earth’s oceans.',
  'The Earth is too hot. The hidden oceans far out carry on.',
  'The inner planets keep baking.',
  'The Sun is running low on its first fuel.',
  'The Sun begins to swell.',
  'The giant Sun warms Titan: its ice starts to melt.',
  'The Earth is likely swallowed. For a while, Titan may be the best place left.',
];
