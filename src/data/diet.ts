import type { ShareBar } from './types';

/**
 * What people eat: daily calories per person by food group (UN FAO Food Balance Sheets via Our World in Data).
 * These are calories supplied to shops and kitchens, so they include food that is wasted.
 * Data from `npm run diet` → generated/diet.json.
 */
export interface DietEntry { year: number; kcal: number; groups: Record<string, number> }

/** Keys match scripts/fetch-diet.mjs. Earthy old-atlas inks. */
export const DIET_GROUPS: { id: string; label: string; color: string }[] = [
  { id: 'grains', label: 'Bread & grains', color: '#d9b45a' },
  { id: 'fats', label: 'Oils & fats', color: '#c98f3c' },
  { id: 'meat', label: 'Meat & fish', color: '#a4493a' },
  { id: 'dairy', label: 'Milk, cheese & eggs', color: '#e8dfc6' },
  { id: 'sugar', label: 'Sugar', color: '#d7a3a8' },
  { id: 'fruitVeg', label: 'Fruit & vegetables', color: '#7f9a4c' },
  { id: 'roots', label: 'Potatoes & roots', color: '#9a7a52' },
  { id: 'alcohol', label: 'Alcohol', color: '#6d3550' },
  { id: 'pulses', label: 'Beans & pulses', color: '#5e6e3a' },
  { id: 'other', label: 'Other', color: '#b8ad98' },
];

export const DIET_SOURCE = {
  name: 'UN FAO Food Balance Sheets, via Our World in Data',
  url: 'https://ourworldindata.org/grapher/dietary-compositions-by-commodity-group',
};

let cache: Promise<Record<string, DietEntry> | null> | null = null;
export function loadDiet(): Promise<Record<string, DietEntry> | null> {
  cache ??= import('./generated/diet.json').then((m) => m.default as unknown as Record<string, DietEntry>).catch(() => null);
  return cache;
}

/** The diet as a pie: share of daily calories per group (groups under 1% fold into Other). */
export function dietPie(d: DietEntry): ShareBar {
  let other = 0;
  const segments: ShareBar['segments'] = [];
  for (const g of DIET_GROUPS) {
    const share = ((d.groups[g.id] ?? 0) / d.kcal) * 100;
    if (g.id === 'other' || share < 1) other += share;
    else segments.push({ label: g.label, value: Math.round(share), color: g.color });
  }
  if (other > 0) segments.push({ label: 'Other', value: Math.round(other), color: '#b8ad98' });
  return { title: 'Calories by food', year: String(d.year), confidence: 'official', source: DIET_SOURCE, segments, pie: true };
}
