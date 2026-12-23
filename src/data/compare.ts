/**
 * Two map layers at once: the map mixes two inks (blue for the first, red for the second, plum where
 * both are high) and a dot graph shows whether the two move together.
 * Only layers with a number per country can be paired.
 */
import { latest, type Indicator, type IndicatorData } from './indicators';
import { CUSTOM_MODES, type MapMode } from './mapModes';
import { layerIndicator } from './trivia';

export const canCompare = (mode: MapMode['id']) => !CUSTOM_MODES.has(mode);

/** [second layer low, high][first layer low, high]. Both low has a colour of its own, so it never reads as "nothing". */
export const PAIR_COLOURS = [
  ['#dcc27a', '#5a8db5'],
  ['#c8604a', '#56306a'],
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
  co2Total: ['little CO2', 'much CO2'],
  power: ['little power', 'much power'],
  powerPerPerson: ['little power', 'much power'],
  nobel: ['few Nobels', 'many Nobels'],
  olympics: ['few medals', 'many medals'],
  eurovision: ['few Eurovisions', 'many Eurovisions'],
  nfl: ['no Super Bowls', 'Super Bowls'],
  chocolate: ['little chocolate', 'lots of chocolate'],
  beer: ['little beer', 'lots of beer'],
  wine: ['little wine', 'lots of wine'],
  tea: ['little tea', 'lots of tea'],
  sheep: ['few sheep', 'many sheep'],
  mcdonalds: ["few McDonald's", "many McDonald's"],
  timezones: ['few time zones', 'many time zones'],
  islands: ['few islands', 'many islands'],
  holidays: ['few holidays', 'many holidays'],
  religiosity: ['less religious', 'religious'],
  saints: ['few saints', 'many saints'],
};
/** Scores that count the opposite of their name (Corruption's 100 is the cleanest): "high" is the low number. */
const BACKWARDS = new Set(['cleanGovernment']);
const signOf = (key: string) => (BACKWARDS.has(key) ? -1 : 1);
const wordsFor = (key: string): [string, string] => WORDS[key.split('/')[0]] ?? ['low', 'high'];

/** "Happy, lots of beer" */
export const sentence = (x: string, y: string) => `${x[0].toUpperCase()}${x.slice(1)}, ${y}`;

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
  /** True where the axis runs from the high number to the low one (see BACKWARDS) */
  flipped: { x: boolean; y: boolean };
}

const MIN_FOR_LINK = 10;
/** Below this the two are not related in any way worth a line */
const NO_LINK = 0.2;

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
  const xAxis = axis(xs);
  const yAxis = axis(ys);
  const points = both.map((d) => {
    const hx = sx * d.x > xMid ? 1 : 0;
    const hy = sy * d.y > yMid ? 1 : 0;
    return { ...d, px: xAxis.at(sx * d.x), py: yAxis.at(sy * d.y), colour: PAIR_COLOURS[hy][hx], says: sentence(words.x[hx], words.y[hy]) };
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
    flipped: { x: sx < 0, y: sy < 0 },
  };
}

/** The score in words. */
export function linkWords(r: number) {
  const s = Math.abs(r);
  if (s < NO_LINK) return 'No real link';
  return `${s < 0.4 ? 'Weak' : s < 0.65 ? 'Medium' : 'Strong'} link`;
}
