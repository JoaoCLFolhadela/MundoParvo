import { latest, latestValues, LOWER_IS_BETTER, type IndicatorData, type IndicatorKey } from './indicators';
import { COUNTED } from './counted';
import { isTrivia, layerIndicator, TRIVIA, type TriviaKey } from './trivia';
import type { SocietyKey } from './society';

import type { LayerIconId } from '../components/LayerIcons';

/**
 * God mode's map layers live in categories, so the picker stays short however many layers exist.
 * Adding a layer is one line in MAP_MODES: give it a category and (optionally) its own icon.
 * A category with no layers yet is not shown.
 */
export type LayerCategoryId = 'land' | 'people' | 'faith' | 'economy' | 'energy' | 'military' | 'science' | 'culture' | 'parvo';

export interface LayerCategory {
  id: LayerCategoryId;
  label: string;
  /** Tab name under the icon, when the full one is too long (the full one shows on hover) */
  short?: string;
  icon: LayerIconId;
}

export const LAYER_CATEGORIES: LayerCategory[] = [
  { id: 'land', label: 'Land', icon: 'land' },
  { id: 'people', label: 'Society', icon: 'people' },
  { id: 'faith', label: 'Faith', icon: 'faith' },
  { id: 'economy', label: 'Economy', icon: 'economy' },
  { id: 'energy', label: 'Energy', icon: 'energy' },
  { id: 'military', label: 'Military and power', short: 'Military', icon: 'military' },
  { id: 'science', label: 'Science and space', short: 'Science', icon: 'science' },
  { id: 'culture', label: 'Culture and sport', short: 'Culture', icon: 'culture' },
  // "Estatísticas parvas": true, sourced and gloriously pointless
  { id: 'parvo', label: 'Parvo: silly stats', short: 'Parvo', icon: 'laurel' },
];

/** Layers of a kind, folded under one row of their category's list. */
export const LAYER_GROUPS = {
  transport: { label: 'Transport', icon: 'signpost' },
  companies: { label: 'Companies', icon: 'tower' },
  wealth: { label: 'Wealth', icon: 'chest' },
  food: { label: 'Food', icon: 'cloche' },
  drinks: { label: 'Drinks', icon: 'glasses' },
} satisfies Record<string, { label: string; icon: LayerIconId }>;

export type LayerGroupId = keyof typeof LAYER_GROUPS;

/** God mode map modes: recolour the world by one indicator, like a strategy game's map modes. */
export interface MapMode {
  /**
   * 'density' and 'night' are picture layers rather than a colour per country (see density.ts, scripts/fetch-night.mjs); 'religion' colours by faith (religion.ts);
   * 'powerMix' colours each country by its main power source and 'reactors' marks nuclear sites (see energy.ts);
   * 'zones' lays the world's time zone bands over the map (see timezones.ts); 'stars' is a picture of where the night sky is good; society maps paint one group per country (society.ts).
   */
  id: 'political' | 'density' | 'night' | 'religion' | 'powerMix' | 'reactors' | 'zones' | 'stars' | 'climate' | 'relief' | IndicatorKey | TriviaKey | SocietyKey;
  label: string;
  category: LayerCategoryId;
  /** The fold it sits in, within its category (LAYER_GROUPS) */
  group?: LayerGroupId;
  /** Its own drawing in LayerIcons.tsx; the category's icon if left out */
  icon?: LayerIconId;
  /** Its own colour scale, parchment to dark (oxblood RAMP if left out) */
  ramp?: string[];
  /** Words for the legend's two ends, where the bare numbers would read backwards */
  ends?: [string, string];
  /** Zero sits in the middle of the ramp: negatives run down one half, positives up the other */
  diverging?: boolean;
}

export const MAP_MODES: MapMode[] = [
  { id: 'political', label: 'Political', category: 'land', icon: 'banner' },
  { id: 'forest', label: 'Forest cover', category: 'land', icon: 'tree', ramp: ['#efe8c8', '#d9dcae', '#b9c78f', '#93ad70', '#6c9055', '#46703e', '#27502b'] },
  { id: 'rain', label: 'Rainfall', category: 'land', icon: 'rain', ramp: ['#f2e8c9', '#d9dcc8', '#b6c9cb', '#8eaec2', '#6690b0', '#3f6e96', '#21486d'] },
  { id: 'elevation', label: 'Mean elevation', category: 'land', icon: 'summit', ramp: ['#e9ecd0', '#d8d6a6', '#c9b97c', '#b4945a', '#956f42', '#704f30', '#4a3320'] },
  { id: 'relief', label: 'Terrain and rivers', category: 'land', icon: 'hills' },
  { id: 'climate', label: 'Climate zones', category: 'land', icon: 'thermometer' },
  { id: 'zones', label: 'Time zones', category: 'land', icon: 'meridians' },

  { id: 'population', label: 'Population', category: 'people', icon: 'crowd' },
  { id: 'density', label: 'Where people live', category: 'people', icon: 'dots' },
  { id: 'medianAge', label: 'Median age', category: 'people', icon: 'cake' },
  { id: 'fertility', label: 'Births per woman', category: 'people', icon: 'cradle' },
  { id: 'lifeExpectancy', label: 'Life expectancy', category: 'people', icon: 'hourglass' },
  { id: 'height', label: 'Men’s height', category: 'people', icon: 'ruler' },
  { id: 'obesity', label: 'Obesity', category: 'people', icon: 'tape' },
  { id: 'tobacco', label: 'Tobacco use', category: 'people', icon: 'pipe' },
  { id: 'health', label: 'Health spending', category: 'people', icon: 'mortar' },
  { id: 'education', label: 'Education spending', category: 'people', icon: 'book' },
  { id: 'hdi', label: 'Human development', category: 'people', icon: 'temple' },
  { id: 'happiness', label: 'Happiness', category: 'people', icon: 'sun' },
  { id: 'murder', label: 'Murder rate', category: 'people', icon: 'dagger' },
  { id: 'democracy', label: 'Democracy', category: 'people', icon: 'ballot' },
  { id: 'womenParliament', label: 'Women in parliament', category: 'people', icon: 'chamber' },
  { id: 'samesex', label: 'Same-sex marriage', category: 'people', icon: 'rings' },
  { id: 'deathPenalty', label: 'Death penalty', category: 'people', icon: 'gavel' },

  { id: 'gdp', label: 'GDP', category: 'economy', icon: 'sack' },
  // Shrinking in red, growing in green, parchment at zero
  { id: 'gdpGrowth', label: 'Growth', category: 'economy', icon: 'growth', ramp: ['#7a2a1a', '#a8553a', '#cf9a76', '#efe3c4', '#b9c78f', '#6c9055', '#27502b'], diverging: true },
  { id: 'unemployment', label: 'Unemployment', category: 'economy', icon: 'idle' },
  { id: 'inflation', label: 'Inflation', category: 'economy', icon: 'balloon' },
  { id: 'debt', label: 'Public debt', category: 'economy', icon: 'flyingMoney' },
  // The score counts cleanliness (100 = cleanest), so the ink runs the other way: darker = more corrupt
  { id: 'cleanGovernment', label: 'Corruption', category: 'economy', icon: 'bribe', ramp: ['#5e2518', '#86432c', '#a8653f', '#c48957', '#d6ab74', '#e3c99a', '#efe3c4'], ends: ['more corrupt', 'less corrupt'] },
  { id: 'gap', label: 'Rich–poor gap', category: 'economy', icon: 'scales' },
  { id: 'housePrices', label: 'House price rise', category: 'economy', icon: 'house' },
  { id: 'hours', label: 'Hours worked', category: 'economy', icon: 'anvil' },
  { id: 'tourists', label: 'Tourists', category: 'economy', icon: 'suitcase' },
  { id: 'tourismRevenue', label: 'Tourism revenue', category: 'economy', icon: 'till' },
  { id: 'unicorns', label: 'Unicorns', category: 'economy', group: 'companies', icon: 'unicorn' },
  { id: 'bigCompanies', label: 'Worth over $10 bn', category: 'economy', group: 'companies', icon: 'tower' },
  { id: 'motorways', label: 'Motorways', category: 'economy', group: 'transport', icon: 'road' },
  { id: 'rail', label: 'Railways', category: 'economy', group: 'transport', icon: 'track' },

  { id: 'wealthMedian', label: 'Median wealth', category: 'economy', group: 'wealth', icon: 'chest' },
  { id: 'wealthMean', label: 'Mean wealth', category: 'economy', group: 'wealth', icon: 'chest' },

  { id: 'religion', label: 'Religion', category: 'faith' },
  { id: 'religiousFreedom', label: 'Religious freedom', category: 'faith', icon: 'dove' },
  { id: 'religiosity', label: 'Religion matters', category: 'faith', icon: 'beads', ramp: ['#efe6d2', '#ddd0dc', '#c4b2cf', '#a68dbb', '#8668a3', '#664a85', '#462f62'] },
  { id: 'saints', icon: 'halo', label: 'Patron saints', category: 'faith' },

  { id: 'power', label: 'Power produced', category: 'energy', icon: 'pylon' },
  { id: 'night', label: 'Night lights', category: 'energy', icon: 'lamps' },
  { id: 'powerMix', label: 'Main power source', category: 'energy', icon: 'mix' },
  { id: 'reactors', label: 'Nuclear reactors', category: 'energy', icon: 'cooling' },
  { id: 'co2', label: 'CO2 emissions', category: 'energy', icon: 'chimney' },

  { id: 'military', label: 'Military spending', category: 'military', icon: 'cannon' },

  { id: 'wars', label: 'Wars', category: 'military', icon: 'helmet' },
  { id: 'nuclearTests', label: 'Nuclear tests', category: 'military', icon: 'blast' },

  { id: 'stars', label: 'Stargazing', category: 'science', icon: 'stars' },
  { id: 'nobel', icon: 'medallion', label: 'Nobel prizes', category: 'science' },

  { id: 'language', label: 'Main language', category: 'culture', icon: 'speech' },
  { id: 'olympics', icon: 'podium', label: 'Olympic medals', category: 'culture' },
  { id: 'eurovision', icon: 'microphone', label: 'Eurovision wins', category: 'culture' },

  { id: 'nfl', icon: 'football', label: 'NFL wins', category: 'parvo' },
  { id: 'meat', icon: 'drumstick', label: 'Meat eaten', category: 'parvo', group: 'food' },
  { id: 'chocolate', icon: 'chocolate', label: 'Chocolate eaten', category: 'parvo', group: 'food' },
  { id: 'beer', icon: 'tankard', label: 'Beer drunk', category: 'parvo', group: 'drinks' },
  { id: 'wine', icon: 'goblet', label: 'Wine drunk', category: 'parvo', group: 'drinks' },
  { id: 'spirits', icon: 'bottle', label: 'Spirits drunk', category: 'parvo', group: 'drinks' },
  { id: 'alcohol', icon: 'barrel', label: 'Alcohol drunk', category: 'parvo', group: 'drinks' },
  { id: 'coffee', icon: 'cup', label: 'Coffee drunk', category: 'parvo', group: 'drinks' },
  { id: 'tea', icon: 'teapot', label: 'Tea drunk', category: 'parvo', group: 'drinks' },
  { id: 'milk', icon: 'churn', label: 'Milk and dairy', category: 'parvo', group: 'food' },
  { id: 'sheep', icon: 'sheep', label: 'Sheep', category: 'parvo' },
  { id: 'mcdonalds', icon: 'burger', label: "McDonald's", category: 'parvo' },
  { id: 'timezones', icon: 'clocks', label: 'Time zone count', category: 'parvo' },
  { id: 'islands', icon: 'island', label: 'Islands', category: 'parvo' },
  { id: 'holidays', icon: 'calendar', label: 'Holidays', category: 'parvo' },
];

/** Modes that draw their own legend instead of the indicator ramp. */
export const CUSTOM_MODES = new Set<MapMode['id']>(['political', 'density', 'night', 'religion', 'powerMix', 'reactors', 'zones', 'stars', 'samesex', 'deathPenalty', 'religiousFreedom', 'language', 'climate', 'relief']);

export const modeIcon = (m: MapMode): LayerIconId =>
  m.icon ?? LAYER_CATEGORIES.find((c) => c.id === m.category)!.icon;

/** One hue (oxblood), parchment-light to dark: more = darker. */
export const RAMP = ['#efe3c4', '#e3c99a', '#d6ab74', '#c48957', '#a8653f', '#86432c', '#5e2518'];
/** The stargazing picture's colours, poor to great. Mirrors RAMP in scripts/fetch-stars.mjs. */
export const STARS_RAMP = ['#efe6cc', '#d8cdb4', '#aeb2ae', '#7f93a4', '#56739a', '#35548a', '#1f3670', '#111d4a'];
/** ERA5's licence asks for this credit */
export const STARS_SOURCES = [
  { name: 'Contains modified Copernicus Climate Change Service information 2026', url: 'https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels' },
  { name: 'NASA Black Marble 2016', url: 'https://science.nasa.gov/earth/earth-observatory/earth-at-night/' },
];
export const NO_DATA = '#8b8478';
/** Curiosity layers: a nation with none at all (no medals, no wins), in plain stone grey outside the warm scale */
export const NONE = '#d3cdbf';

export interface Choropleth {
  /** ISO3 → colour, anywhere along the ramp */
  colour: Record<string, string>;
  min: number;
  max: number;
  /** Paint and list "none" (curiosity layers where absence means zero) */
  none?: boolean;
}

/** The colour scale of a layer key ("nobel/pc" uses the "nobel" layer's). */
export const rampOf = (key: string) => MAP_MODES.find((m) => m.id === key.split('/')[0])?.ramp ?? RAMP;

/** The colour a share `t` (0 to 1) of the way along a ramp. Hex, as the hover tint reads nothing else. */
function along(ramp: string[], t: number) {
  const x = t * (ramp.length - 1);
  const i = Math.min(Math.floor(x), ramp.length - 2);
  const [a, b] = [ramp[i], ramp[i + 1]].map((c) => parseInt(c.slice(1), 16));
  const mix = [16, 8, 0].map((bits) => {
    const from = (a >> bits) & 255;
    return Math.round(from + (((b >> bits) & 255) - from) * (x - i)).toString(16).padStart(2, '0');
  });
  return `#${mix.join('')}`;
}

/** How much of a country's place on the scale comes from the figure itself; the rest comes from its order */
const BY_SIZE = 0.6;

/**
 * Where each value falls on the scale, 0 to 1. The size of the figure sets most of it, so 30 and 94 million
 * look different; its order among countries sets the rest, so the many small ones don't all turn pale.
 */
function placer(sorted: number[]) {
  const n = sorted.length;
  const min = sorted[0];
  const span = sorted[n - 1] - min;
  // Few distinct values with many ties (time zones: 176 countries have one): order the values, not the
  // countries, or the ties swallow most of the ramp and 2 looks the same as 1
  const distinct = [...new Set(sorted)];
  const ordered = distinct.length <= 12 ? distinct : sorted;
  // Where a few giants dwarf the rest (GDP, tourists), the square root keeps the rest apart
  const root = span && (sorted[Math.floor(n / 2)] - min) / span < 0.35 ? 0.5 : 1;
  return (v: number) => {
    // One value shared by all (only the US has Super Bowls): darkest ink, not the palest
    if (!span) return 1;
    const order = (ordered.indexOf(v) + ordered.lastIndexOf(v)) / 2 / (ordered.length - 1);
    return BY_SIZE * ((v - min) / span) ** root + (1 - BY_SIZE) * order;
  };
}

/** A scale with zero at its middle, each side placed as `placer` places it, counting from zero. */
function aroundZero(sorted: number[]) {
  const side = (values: number[]) => (values.length ? placer([0, ...values].sort((a, b) => a - b)) : () => 0);
  const up = side(sorted.filter((v) => v > 0));
  const down = side(sorted.filter((v) => v < 0).map((v) => -v));
  return (v: number) => 0.5 + (v < 0 ? -down(-v) : up(v)) / 2;
}

/** A smooth colour scale over every real country's latest value. Zeros on curiosity layers are "none", outside the scale. */
export function choropleth(data: IndicatorData, key: string): Choropleth | null {
  const ind = layerIndicator(data, key);
  if (!ind) return null;
  const mode = key.split('/')[0];
  const trivia = isTrivia(mode);
  const vals: [string, number][] = [];
  const colour: Record<string, string> = {};
  for (const [iso, s] of Object.entries(ind.series)) {
    if (!trivia && !(iso in data.countries)) continue;
    const p = latest(s);
    if (!p) continue;
    if (trivia && p[1] === 0) colour[iso] = NONE;
    else vals.push([iso, p[1]]);
  }
  if (!vals.length) return null;
  const sorted = vals.map((v) => v[1]).sort((a, b) => a - b);
  const ramp = rampOf(key);
  const diverging = MAP_MODES.find((m) => m.id === mode)?.diverging;
  const place = diverging ? aroundZero(sorted) : placer(sorted);
  for (const [iso, v] of vals) colour[iso] = along(ramp, place(v));
  return { colour, min: sorted[0], max: sorted[sorted.length - 1], none: trivia && (TRIVIA[mode as TriviaKey].absentIsNone || Object.values(colour).includes(NONE)) };
}

/** Latest value + world rank (ties share a rank), for the hover glance card. */
export function glance(data: IndicatorData, key: string, iso3: string, uncounted: ReadonlySet<string>) {
  const ind = layerIndicator(data, key);
  const p = latest(ind?.series[iso3]);
  if (!ind || !p) return null;
  const trivia = isTrivia(key.split('/')[0]);
  let higher = 0;
  let of = 0;
  // Every country's latest figure, as in the ledger's rank
  const all = trivia
    ? Object.entries(ind.series).flatMap(([iso, s]) => { const q = latest(s); return q && COUNTED.has(iso) ? [{ iso, v: q[1] }] : []; })
    // A layer made from two series (CO2 in all, spending per capita) is not among the data's own
    : latestValues({ ...data, indicators: { ...data.indicators, [key]: ind } }, key);
  for (const { iso, v } of all) {
    if (uncounted.has(iso)) continue;
    if (trivia && v === 0) continue;
    of++;
    // Same order as the ledger's rank: for debt or murders, the lowest is 1st
    if (LOWER_IS_BETTER.has(key) ? v < p[1] : v > p[1]) higher++;
  }
  // A series held only for Europe has no world rank
  const rank = ind.europeOnly || !COUNTED.has(iso3) || uncounted.has(iso3) || (p[1] === 0 && trivia) ? undefined : { rank: higher + 1, of };
  return { value: p[1], year: p[0], unit: ind.unit, label: ind.label, rank };
}
