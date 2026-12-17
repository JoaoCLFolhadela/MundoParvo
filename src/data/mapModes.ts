import { latest, latestRank, type IndicatorData, type IndicatorKey } from './indicators';

import type { LayerIconId } from '../components/LayerIcons';

/**
 * God mode's map layers live in categories, so the picker stays short however many layers exist.
 * Adding a layer is one line in MAP_MODES: give it a category and (optionally) its own icon.
 * A category with no layers yet is not shown.
 */
export type LayerCategoryId = 'land' | 'people' | 'faith' | 'economy' | 'energy' | 'military' | 'science' | 'culture';

export interface LayerCategory {
  id: LayerCategoryId;
  label: string;
  /** Tab name under the icon, when the full one is too long (the full one shows on hover) */
  short?: string;
  icon: LayerIconId;
}

export const LAYER_CATEGORIES: LayerCategory[] = [
  { id: 'land', label: 'Land', icon: 'land' },
  { id: 'people', label: 'People', icon: 'people' },
  { id: 'faith', label: 'Faith and society', short: 'Faith', icon: 'faith' },
  { id: 'economy', label: 'Economy', icon: 'economy' },
  { id: 'energy', label: 'Energy', icon: 'energy' },
  { id: 'military', label: 'Military and power', short: 'Military', icon: 'military' },
  { id: 'science', label: 'Science and space', short: 'Science', icon: 'science' },
  { id: 'culture', label: 'Culture and sport', short: 'Culture', icon: 'culture' },
];

/** God mode map modes: recolour the world by one indicator, like a strategy game's map modes. */
export interface MapMode {
  /**
   * 'density' is a picture layer rather than a colour per country (see density.ts); 'powerMix'
   * colours each country by its main power source and 'reactors' marks nuclear sites (see energy.ts).
   */
  id: 'political' | 'density' | 'powerMix' | 'reactors' | IndicatorKey;
  label: string;
  category: LayerCategoryId;
  /** Its own drawing in LayerIcons.tsx; the category's icon if left out */
  icon?: LayerIconId;
}

export const MAP_MODES: MapMode[] = [
  { id: 'political', label: 'Political', category: 'land', icon: 'banner' },
  { id: 'forest', label: 'Forest cover', category: 'land', icon: 'tree' },

  { id: 'population', label: 'Population', category: 'people', icon: 'crowd' },
  { id: 'density', label: 'Where people live', category: 'people', icon: 'dots' },
  { id: 'lifeExpectancy', label: 'Life expectancy', category: 'people', icon: 'hourglass' },
  { id: 'fertility', label: 'Births per woman', category: 'people', icon: 'cradle' },
  { id: 'hdi', label: 'Human development', category: 'people', icon: 'temple' },
  { id: 'happiness', label: 'Happiness', category: 'people', icon: 'sun' },

  { id: 'gdpPerCapita', label: 'Wealth per person', category: 'economy', icon: 'coins' },
  { id: 'gdpGrowth', label: 'Growth', category: 'economy', icon: 'growth' },
  { id: 'unemployment', label: 'Unemployment', category: 'economy', icon: 'hammer' },
  { id: 'inflation', label: 'Inflation', category: 'economy', icon: 'scales' },
  { id: 'debt', label: 'Public debt (EU)', category: 'economy', icon: 'chain' },

  { id: 'power', label: 'Power produced', category: 'energy', icon: 'pylon' },
  { id: 'powerMix', label: 'Main power source', category: 'energy', icon: 'mix' },
  { id: 'reactors', label: 'Nuclear reactors', category: 'energy', icon: 'atom' },
];

/** Modes that draw their own legend instead of the indicator ramp. */
export const CUSTOM_MODES = new Set<MapMode['id']>(['political', 'density', 'powerMix', 'reactors']);

export const modeIcon = (m: MapMode): LayerIconId =>
  m.icon ?? LAYER_CATEGORIES.find((c) => c.id === m.category)!.icon;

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
