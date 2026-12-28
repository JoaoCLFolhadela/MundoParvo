/**
 * Two map layers at once: the map mixes two inks (blue for the first, red for the second, plum where
 * both are high) and a dot graph shows whether the two move together.
 * Only layers with a number per country can be paired.
 */
import { latest, type Indicator, type IndicatorData } from './indicators';
import { CUSTOM_MODES, type MapMode } from './mapModes';
import { layerIndicator } from './trivia';

export const canCompare = (mode: MapMode['id']) => !CUSTOM_MODES.has(mode);

/**
 * The four corners of the blend, [second layer low, high][first layer low, high]; countries in between get the colours
 * in between. Both low has a colour of its own, so it never reads as "nothing".
 */
const PAIR_COLOURS = [
  ['#ecca5c', '#2b86cf'],
  ['#dd4527', '#461b69'],
];

/** How a country reads on each layer: [low, high], in everyday words. */
const WORDS: Record<string, [string, string]> = {
  forest: ['little forest', 'much forest'],
  rain: ['dry', 'rainy'],
  population: ['few people', 'many people'],
  lifeExpectancy: ['shorter lives', 'long lives'],
  fertility: ['few births', 'many births'],
  hdi: ['less developed', 'developed'],
  happiness: ['less happy', 'happy'],
  gdp: ['small economy', 'big economy'],
  gdpPerCapita: ['poorer', 'richer'],
  gdpGrowth: ['slow growth', 'fast growth'],
  unemployment: ['few jobless', 'many jobless'],
  inflation: ['low inflation', 'high inflation'],
  debt: ['little debt', 'much debt'],
  health: ['little on health', 'much on health'],
  education: ['little on schools', 'much on schools'],
  murder: ['few murders', 'many murders'],
  gap: ['more equal', 'wide rich–poor gap'],
  housePrices: ['slow house prices', 'soaring house prices'],
  military: ['little on the army', 'much on the army'],
  cleanGovernment: ['less corrupt', 'more corrupt'],
  co2: ['little CO2', 'much CO2'],
  medianAge: ['young', 'old'],
  obesity: ['little obesity', 'much obesity'],
  tobacco: ['little tobacco', 'much tobacco'],
  height: ['shorter men', 'taller men'],
  hours: ['short hours', 'long hours'],
  tourists: ['few tourists', 'many tourists'],
  tourismRevenue: ['little tourism money', 'much tourism money'],
  unicorns: ['few unicorns', 'many unicorns'],
  bigCompanies: ['few big companies', 'many big companies'],
  motorways: ['few motorways', 'many motorways'],
  rail: ['little railway', 'much railway'],
  elevation: ['low-lying', 'high up'],
  alcohol: ['little alcohol', 'lots of alcohol'],
  wealthMedian: ['little wealth', 'much wealth'],
  wealthMean: ['little wealth', 'much wealth'],
  nuclearTests: ['no tests', 'nuclear tests'],
  democracy: ['less democratic', 'democratic'],
  womenParliament: ['few women elected', 'many women elected'],
  meat: ['little meat', 'lots of meat'],
  power: ['little power', 'much power'],
  nobel: ['few Nobels', 'many Nobels'],
  olympics: ['few medals', 'many medals'],
  eurovision: ['few Eurovisions', 'many Eurovisions'],
  nfl: ['no Super Bowls', 'Super Bowls'],
  chocolate: ['little chocolate', 'lots of chocolate'],
  beer: ['little beer', 'lots of beer'],
  coffee: ['little coffee', 'lots of coffee'],
  milk: ['little dairy', 'lots of dairy'],
  wine: ['little wine', 'lots of wine'],
  spirits: ['few spirits', 'lots of spirits'],
  tea: ['little tea', 'lots of tea'],
  sheep: ['few sheep', 'many sheep'],
  mcdonalds: ["few McDonald's", "many McDonald's"],
  timezones: ['few time zones', 'many time zones'],
  islands: ['few islands', 'many islands'],
  holidays: ['few holidays', 'many holidays'],
  religiosity: ['less religious', 'religious'],
  saints: ['few saints', 'many saints'],
  wars: ['few wars', 'many wars'],
  warsStarted: ['started few wars', 'started many wars'],
  warsWon: ['few wars won', 'many wars won'],
  warsLost: ['few wars lost', 'many wars lost'],
};
/** Scores that count the opposite of their name (Corruption's 100 is the cleanest): "high" is the low number. */
const BACKWARDS = new Set(['cleanGovernment']);
const signOf = (key: string) => (BACKWARDS.has(key) ? -1 : 1);
const wordsFor = (key: string): [string, string] => WORDS[key.split('/')[0].replace(/(Total|PerPerson|OfGdp)$/, '')] ?? ['low', 'high'];

export const capital = (s: string) => `${s[0].toUpperCase()}${s.slice(1)}`;

/** "Happy, lots of beer" */
export const sentence = (x: string, y: string) => `${capital(x)}, ${y}`;

export interface PairPoint {
  iso: string;
  name: string;
  x: number;
  y: number;
  xYear: number;
  yYear: number;
  /** Place on the graph, 0 (lowest) to 1 (highest) */
  px: number;
  py: number;
  colour: string;
  /** What the colour says about this country */
  says: string;
}

export interface Pair {
  a: Indicator;
  b: Indicator;
  /** [low, high] wording of the first and second layer */
  words: { x: [string, string]; y: [string, string] };
  points: PairPoint[];
  byIso: Record<string, PairPoint>;
  /** Correlation between the graph positions, -1 to 1; null with too few countries to say */
  r: number | null;
  /** Heights (0 to 1) of the fitted line at the left and right edges */
  line: [number, number] | null;
  /** True where an axis is stretched at its low end, so a few giants don't squash everyone else */
  stretched: { x: boolean; y: boolean };
  /** Where any value falls along each axis, 0 to 1 */
  at: { x: (v: number) => number; y: (v: number) => number };
}

const MIN_FOR_LINK = 10;
/** Below this the two are not related in any way worth a line */
const NO_LINK = 0.2;

/** Pulls the middle of the blend towards its ends, so a country leaning one way shows it instead of turning grey-brown. */
export const lean = (t: number) => (t < 0.5 ? (2 * t) ** 2 / 2 : 1 - (2 - 2 * t) ** 2 / 2);

/** A country's shade: the four corner colours mixed by how far up each layer it stands (0 to 1). */
export function blend(x: number, y: number) {
  const tx = lean(x);
  const ty = lean(y);
  const channel = (hex: string, i: number) => parseInt(hex.slice(1 + 2 * i, 3 + 2 * i), 16);
  const [[ll, hl], [lh, hh]] = PAIR_COLOURS;
  const mix = [0, 1, 2].map((i) => Math.round(
    (channel(ll, i) * (1 - tx) + channel(hl, i) * tx) * (1 - ty) + (channel(lh, i) * (1 - tx) + channel(hh, i) * tx) * ty,
  ));
  // Hex like every other map colour: the hover tint reads nothing else
  return `#${mix.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

/**
 * Where a value stands among the others, 0 (lowest) to 1 (highest), by its place in the queue rather than its size,
 * so a few giants don't leave everyone else the same shade. Equal values share a shade.
 */
function standing(values: number[]) {
  const s = [...values].sort((a, b) => a - b);
  const top = s.indexOf(s[s.length - 1]);
  return (v: number) => (top ? s.indexOf(v) / top : 0.5);
}

/** The middle country's value: "high" is anything above it. */
const middle = (values: number[]) => [...values].sort((a, b) => a - b)[Math.ceil(values.length / 2) - 1];

/** Where each value sits along an axis. Very lopsided numbers (people, GDP) are spread out at the low end. */
function axis(values: number[]) {
  const s = [...values].sort((a, b) => a - b);
  const min = s[0];
  const max = s[s.length - 1];
  const median = s[Math.floor(s.length / 2)];
  const lopsided = min >= 0 && max > 8 * Math.max(median, max / 1000);
  const f = !lopsided ? (v: number) => v : min > 0 ? Math.log : Math.sqrt;
  const lo = f(min);
  const span = f(max) - lo;
  return { at: (v: number) => (span ? (f(v) - lo) / span : 0.5), stretched: lopsided };
}

export function buildPair(data: IndicatorData, aKey: string, bKey: string): Pair | null {
  const a = layerIndicator(data, aKey);
  const b = layerIndicator(data, bKey);
  if (!a || !b) return null;
  const both = Object.keys(data.countries).flatMap((iso) => {
    const p = latest(a.series[iso]);
    const q = latest(b.series[iso]);
    return p && q ? [{ iso, name: data.countries[iso], x: p[1], y: q[1], xYear: p[0], yYear: q[0] }] : [];
  });
  if (!both.length) return null;
  const sx = signOf(aKey);
  const sy = signOf(bKey);
  const xs = both.map((d) => sx * d.x);
  const ys = both.map((d) => sy * d.y);
  const xMid = middle(xs);
  const yMid = middle(ys);
  const words = { x: wordsFor(aKey), y: wordsFor(bKey) };
  const xStanding = standing(xs);
  const yStanding = standing(ys);
  const xAxis = axis(xs);
  const yAxis = axis(ys);
  const points = both.map((d) => {
    const hx = sx * d.x > xMid ? 1 : 0;
    const hy = sy * d.y > yMid ? 1 : 0;
    return { ...d, px: xAxis.at(sx * d.x), py: yAxis.at(sy * d.y), colour: blend(xStanding(sx * d.x), yStanding(sy * d.y)), says: sentence(words.x[hx], words.y[hy]) };
  });

  const n = points.length;
  const mx = points.reduce((t, p) => t + p.px, 0) / n;
  const my = points.reduce((t, p) => t + p.py, 0) / n;
  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  for (const p of points) {
    sxx += (p.px - mx) ** 2;
    syy += (p.py - my) ** 2;
    sxy += (p.px - mx) * (p.py - my);
  }
  const r = n >= MIN_FOR_LINK && sxx > 0 && syy > 0 ? sxy / Math.sqrt(sxx * syy) : null;
  const slope = sxx ? sxy / sxx : 0;
  return {
    a,
    b,
    words,
    points,
    byIso: Object.fromEntries(points.map((p) => [p.iso, p])),
    r,
    line: r !== null && Math.abs(r) >= NO_LINK ? [my - slope * mx, my + slope * (1 - mx)] : null,
    stretched: { x: xAxis.stretched, y: yAxis.stretched },
    at: { x: (v) => xAxis.at(sx * v), y: (v) => yAxis.at(sy * v) },
  };
}

/** The score in words. */
export function linkWords(r: number) {
  const s = Math.abs(r);
  if (s < NO_LINK) return 'No real link';
  return `${s < 0.4 ? 'Weak' : s < 0.65 ? 'Medium' : 'Strong'} link`;
}
