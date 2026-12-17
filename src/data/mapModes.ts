import { latest, latestRank, type IndicatorData, type IndicatorKey } from './indicators';

/** God mode map modes: recolour the world by one indicator, like a strategy game's map modes. */
export interface MapMode {
  /** 'density' is a picture layer rather than a colour per country (see density.ts) */
  id: 'political' | 'density' | IndicatorKey;
  label: string;
  /** Short glyph for the mode button */
  glyph: string;
}

export const MAP_MODES: MapMode[] = [
  { id: 'political', label: 'Political', glyph: '⚑' },
  { id: 'gdpPerCapita', label: 'Wealth per person', glyph: '¤' },
  { id: 'gdpGrowth', label: 'Growth', glyph: '↗' },
  { id: 'population', label: 'Population', glyph: '☗' },
  { id: 'density', label: 'Where people live', glyph: '⁂' },
  { id: 'lifeExpectancy', label: 'Life expectancy', glyph: '♥' },
  { id: 'hdi', label: 'Human development', glyph: '☀' },
  { id: 'happiness', label: 'Happiness', glyph: '☺' },
  { id: 'fertility', label: 'Births per woman', glyph: '✿' },
  { id: 'unemployment', label: 'Unemployment', glyph: '⚒' },
  { id: 'inflation', label: 'Inflation', glyph: '⚖' },
  { id: 'forest', label: 'Forest cover', glyph: '♣' },
  { id: 'debt', label: 'Public debt (EU)', glyph: '⛓' },
];

/** One hue (oxblood), parchment-light to dark: more = darker. */
export const RAMP = ['#efe3c4', '#e3c99a', '#d6ab74', '#c48957', '#a8653f', '#86432c', '#5e2518'];
export const NO_DATA = '#8b8478';

export interface Choropleth {
  /** ISO3 → ramp colour */
  colour: Record<string, string>;
  /** Upper bound of each ramp step (quantiles), for the legend */
  breaks: number[];
  min: number;
  max: number;
}

/** Quantile classes over every real country's latest value. */
export function choropleth(data: IndicatorData, key: string): Choropleth | null {
  const ind = data.indicators[key];
  if (!ind) return null;
  const vals: [string, number][] = [];
  for (const [iso, s] of Object.entries(ind.series)) {
    if (!(iso in data.countries)) continue;
    const p = latest(s);
    if (p) vals.push([iso, p[1]]);
  }
  if (!vals.length) return null;
  const sorted = vals.map((v) => v[1]).sort((a, b) => a - b);
  const n = RAMP.length;
  const breaks = RAMP.map((_, i) => sorted[Math.min(sorted.length - 1, Math.floor(((i + 1) * sorted.length) / n) - 1)]);
  const colour: Record<string, string> = {};
  for (const [iso, v] of vals) {
    const step = breaks.findIndex((b) => v <= b);
    colour[iso] = RAMP[step < 0 ? n - 1 : step];
  }
  return { colour, breaks, min: sorted[0], max: sorted[sorted.length - 1] };
}

/** Latest value + world rank, for the hover glance card. */
export function glance(data: IndicatorData, key: string, iso3: string) {
  const ind = data.indicators[key];
  const p = latest(ind?.series[iso3]);
  if (!ind || !p) return null;
  return { value: p[1], year: p[0], unit: ind.unit, label: ind.label, rank: latestRank(data, key, iso3) };
}
