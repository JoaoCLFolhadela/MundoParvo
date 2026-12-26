import { WORLDS } from './bodies';
import type { Vec } from './craft';

/** Anything out here that can be pressed to read about it */
export interface Card {
  id: string;
  /** Its name beside it */
  name: string;
  /** Its name on its card */
  full: string;
  about: string;
  facts: [string, string][];
}

/** A named place at a level, by where it lies: 1 = the edge of that level's picture, z is up */
export interface Place extends Card {
  at: Vec;
}

export interface Level {
  title: string;
  line?: string;
  card: Card;
  places: Place[];
}

/*
 * Figures: NASA planetary fact sheets, and Wikipedia (Dec 2026) for the Sun, the galaxies and the oldest light.
 * Not settled among astronomers: the Milky Way's width (87,400 light years, plus or minus 3,600) and star count (100 to 400 billion).
 */
const DEG = Math.PI / 180;

/** Planets, from the Sun out: drawn distance (evenly spread, or the inner four would sit on the Sun), drawn size, colour,
 *  and the orbit's mean elements at J2000 (NASA/JPL): eccentricity, longitude, degrees per century, longitude of perihelion */
export interface Planet extends Card {
  r: number;
  size: number;
  colour: string;
  e: number;
  l: number;
  rate: number;
  peri: number;
}
const planet = (name: string, about: string, [across, spin, year, warm, moons]: string[], r: number, size: number, colour: string, e: number, l: number, rate: number, peri: number): Planet => ({
  id: name.toLowerCase(), name, full: name, about,
  facts: [['Across', across], ['Spins once in', spin], ['One year lasts', year], ['Temperature', warm], ['Known moons', moons]],
  r, size, colour, e, l, rate, peri,
});
export const PLANETS: Planet[] = [
  planet('Mercury', 'The smallest planet, and the closest to the Sun.', ['4,879 km', '59 days', '88 days', '167 °C', 'None'], 0.17, 2.6, '#a39a8d', 0.2056, 252.2503, 149472.6741, 77.4578),
  planet('Venus', 'The hottest planet, under thick clouds. It spins backwards.', ['12,104 km', '243 days', '225 days', '464 °C', 'None'], 0.26, 4, '#e6d9ae', 0.0068, 181.9791, 58517.8154, 131.6025),
  planet('Earth', 'You are here, along with everyone you have ever heard of.', ['12,756 km', '23.9 hours', '365 days', '15 °C', '1'], 0.35, 4.2, '#55a8e6', 0.0167, 100.4646, 35999.3724, 102.9377),
  planet('Mars', 'A cold desert, explored by rovers.', ['6,792 km', '24.6 hours', '687 days', '−65 °C', '2'], 0.44, 3.3, '#c1744f', 0.0934, -4.5534, 19140.3027, -23.9436),
  planet('Jupiter', 'The largest planet, more than twice as heavy as all the others together.', ['142,984 km', '9.9 hours', '11.9 years', '−110 °C', '115'], 0.63, 9.5, '#cbb59b', 0.0484, 34.3964, 3034.7461, 14.7285),
  planet('Saturn', 'Its rings are mostly pieces of ice.', ['120,536 km', '10.7 hours', '29.4 years', '−140 °C', '293'], 0.76, 8, '#dcc79c', 0.0539, 49.9542, 1222.4936, 92.5989),
  planet('Uranus', 'It rolls around the Sun lying on its side.', ['51,118 km', '17.2 hours', '84 years', '−195 °C', '29'], 0.88, 6, '#a9dcdf', 0.0473, 313.2381, 428.482, 170.9543),
  planet('Neptune', 'The farthest planet. Sunlight takes four hours to get there.', ['49,528 km', '16.1 hours', '164 years', '−200 °C', '16'], 1, 6, '#8fcadf', 0.0086, -55.12, 218.4595, 44.9648),
];
/** The asteroid belt, between Mars and Jupiter */
export const BELT: [number, number] = [0.5, 0.57];

/** Where a planet is on its (round, for the drawing) orbit at a moment, in radians */
export function planetAngle(p: Planet, when: number) {
  const centuries = (when - Date.UTC(2000, 0, 1, 12)) / (36525 * 86400000);
  const l = (p.l + p.rate * centuries) * DEG;
  const m = l - p.peri * DEG;
  // From the average speed to the real one: faster when near the Sun
  return l + (2 * p.e - p.e ** 3 / 4) * Math.sin(m) + 1.25 * p.e ** 2 * Math.sin(2 * m) + (13 / 12) * p.e ** 3 * Math.sin(3 * m);
}
export const moonAngle = (when: number) => (218.316 + 13.176396 * ((when - Date.UTC(2000, 0, 1, 12)) / 86400000)) * DEG;

/** From a place in the sky (right ascension and declination, in degrees) to the plane most nearby galaxies lie in */
function sky(ra: number, dec: number, far: number): Vec {
  const v = (a: number, d: number): Vec => [Math.cos(d * DEG) * Math.cos(a * DEG), Math.cos(d * DEG) * Math.sin(a * DEG), Math.sin(d * DEG)];
  const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const up = v(283.754, 15.709);
  const x = v(42.31, 59.528);
  const y: Vec = [up[1] * x[2] - up[2] * x[1], up[2] * x[0] - up[0] * x[2], up[0] * x[1] - up[1] * x[0]];
  const to = v(ra, dec);
  return [dot(to, x) * far, dot(to, y) * far, dot(to, up) * far];
}

/** The Sun's place in the Milky Way: 26,900 of the 43,700 light years to the rim */
export const SUN_AT: Vec = [-0.5, 0.36, 0];

// The nearest galaxies, in their real directions and at their real distances from ours; the picture is centred between us and Andromeda
const TO_ANDROMEDA = sky(10.68, 41.27, 1.36);
const TO_TRIANGULUM = sky(23.46, 30.66, 1.53);
export const MILKY_WAY_AT = TO_ANDROMEDA.map((v) => -v / 2) as Vec;
/** Our two small companions, seen from the south as pale clouds. Really five times closer, which is inside the drawn disc */
export const MAGELLANIC = [sky(80.9, -69.8, 0.21), sky(13.2, -72.8, 0.27)];
const beside = (v: Vec) => v.map((c, i) => c + MILKY_WAY_AT[i]) as Vec;

/** Great clusters, in their real directions. Distances are squeezed (square root), or Virgo would sit on top of us */
const cluster = (ra: number, dec: number, millions: number) => sky(ra, dec, 0.95 * Math.sqrt(millions / 650));

const earth = PLANETS[2];
const MILKY_WAY: Card = {
  id: 'milky-way', name: 'You are here', full: 'The Milky Way',
  about: 'Our galaxy. The pale band across a dark night sky is this disc, seen from inside.',
  facts: [['Across', '87,400 light years'], ['Stars', '100 to 400 billion'], ['Oldest stars', '13.6 billion years'], ['The Sun’s lap', '230 million years']],
};

/** The stops on the way out. The flight's t is a level's place in this list plus one */
export const LEVELS: Level[] = [
  { title: 'Earth', line: 'There is more further out', card: { ...earth, id: 'home' }, places: [] },
  {
    title: 'Earth and Moon', line: WORLDS.earth.line,
    card: {
      id: 'pair', name: '', full: 'Earth and Moon', about: 'The farthest people have ever been from home. Distances are squeezed here: the real gap would fit 30 Earths side by side.',
      facts: [['Distance', '384,000 km'], ['Light takes', '1.3 seconds'], ['People who walked there', '12'], ['The Moon’s weight', '1.2% of the Earth’s']],
    },
    places: [],
  },
  {
    title: 'The Solar System', line: 'The planets, where they are today',
    card: {
      id: 'solar', name: '', full: 'The Solar System', about: 'One star and everything it holds on to: eight planets, hundreds of moons and a belt of asteroids. Sizes and distances are squeezed so that it all fits.',
      facts: [['Age', '4.6 billion years'], ['Planets', '8'], ['The Sun’s share', '99.9% of the weight'], ['Sunlight to Neptune', '4 hours']],
    },
    places: [
      {
        id: 'sun', name: 'Sun', full: 'The Sun', about: 'Our star. More than a hundred Earths would fit side by side across it.', at: [0, 0, 0],
        facts: [['Across', '1.39 million km'], ['Surface', '5,500 °C'], ['Age', '4.6 billion years'], ['Light to Earth', '8 minutes']],
      },
      {
        id: 'voyager', name: 'Voyager 1', full: 'Voyager 1', about: 'The farthest thing people have ever sent. It has left the planets behind and still flies on.',
        // Really almost six times as far as Neptune and well above the planets' plane
        at: [Math.cos(255 * DEG) * 1.12, Math.sin(255 * DEG) * 1.12, 0.1],
        facts: [['From', 'United States'], ['Launched', '1977'], ['Distance', '26 billion km']],
      },
    ],
  },
  {
    title: 'The Milky Way', line: 'Our galaxy, at least 100 billion stars', card: MILKY_WAY,
    places: [
      {
        id: 'here', name: 'You are here', full: 'The Sun’s place', about: 'All the stars you can pick out by eye at night lie close around this dot.', at: SUN_AT,
        facts: [['To the centre', '26,900 light years'], ['One lap', '230 million years']],
      },
      {
        id: 'sgr', name: 'Black hole', full: 'Sagittarius A*', about: 'The giant black hole in the middle of our galaxy. Stars whip around it, one of them in just 16 years. It is drawn enormously bigger than it is, and its glowing gas is our own picture.', at: [0, 0, 0],
        facts: [['Weight', '4.3 million Suns'], ['Distance', '26,900 light years']],
      },
    ],
  },
  {
    title: 'The Local Group', line: 'Our galaxy and its nearest neighbours',
    card: {
      id: 'local', name: '', full: 'The Local Group', about: 'A few big galaxies and dozens of small ones, held together by their own pull. Galaxies are drawn larger than they are for the space between them.',
      facts: [['Biggest', 'Andromeda'], ['Second', 'The Milky Way'], ['Third', 'Triangulum']],
    },
    places: [
      { ...MILKY_WAY, at: MILKY_WAY_AT },
      {
        id: 'magellanic', name: 'Magellanic Clouds', full: 'Magellanic Clouds', about: 'Two small galaxies beside ours. From the southern half of the Earth you can see them without a telescope.', at: beside(MAGELLANIC[0]),
        facts: [['Distance', '163,000 and 206,000 light years']],
      },
      {
        id: 'andromeda', name: 'Andromeda', full: 'Andromeda Galaxy', about: 'The nearest big galaxy, and the farthest thing most people can see with their own eyes.', at: beside(TO_ANDROMEDA),
        facts: [['Distance', '2.5 million light years'], ['Across', '152,000 light years'], ['Stars', '1 trillion']],
      },
      {
        id: 'triangulum', name: 'Triangulum', full: 'Triangulum Galaxy', about: 'The third largest galaxy in our group.', at: beside(TO_TRIANGULUM),
        facts: [['Distance', '2.9 million light years'], ['Across', '61,000 light years']],
      },
    ],
  },
  {
    title: 'The web of galaxies', line: 'Every speck is a whole galaxy',
    card: {
      id: 'web', name: '', full: 'The web of galaxies', about: 'Galaxies gather in threads and clusters, with great empty spaces in between.',
      facts: [['Across, all we can see', '93 billion light years']],
    },
    places: [
      { ...MILKY_WAY, at: [0, 0, 0] },
      {
        id: 'virgo', name: 'Virgo', full: 'Virgo Cluster', about: 'The nearest big cluster of galaxies.', at: cluster(187.7, 12.4, 54),
        facts: [['Distance', '54 million light years'], ['Galaxies', '1,300 or more']],
      },
      {
        id: 'perseus', name: 'Perseus', full: 'Perseus Cluster', about: 'One of the heaviest things near us, filled with glowing hot gas.', at: cluster(49.95, 41.51, 240),
        facts: [['Distance', '240 million light years'], ['Galaxies', 'Over 1,000']],
      },
      {
        id: 'coma', name: 'Coma', full: 'Coma Cluster', about: 'The way its galaxies move gave one of the first hints of dark matter.', at: cluster(194.95, 27.98, 321),
        facts: [['Distance', '320 million light years'], ['Galaxies', 'Over 1,000']],
      },
      {
        id: 'shapley', name: 'Shapley', full: 'Shapley Supercluster', about: 'A cluster of clusters.', at: cluster(202, -31.5, 650),
        facts: [['Distance', '650 million light years']],
      },
    ],
  },
  {
    title: 'The oldest light', line: 'Nobody can see further than this',
    card: {
      id: 'light', name: '', full: 'The oldest light', about: 'The afterglow of the Big Bang, coming from every direction. Our eyes can’t see it, so its colours are chosen: the specks are tiny differences in warmth that grew into all the galaxies.',
      facts: [['Set out', '13.8 billion years ago'], ['The universe was', '380,000 years old'], ['Temperature now', '−270 °C'], ['Best mapped by', 'Planck, 2009 to 2013']],
    },
    places: [],
  },
];
