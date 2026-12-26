import { loadAllCountries } from './index';
import type { ReligionIconId } from './types';

/**
 * God mode "Faiths" map mode: each country painted in the colour of its largest religious group,
 * deeper where that group holds more of the people. Charted lands use their ledger's shares; the rest
 * `npm run religion` (Pew, 2020).
 */

export type Faith = 'christian' | 'muslim' | 'unaffiliated' | 'hindu' | 'buddhist' | 'jewish' | 'other';

export interface FaithStyle {
  id: Faith;
  label: string;
  /** Symbol on the legend token */
  icon: ReligionIconId;
  /** Pale (under half), middling (half to four in five), deep (over four in five) */
  shades: [string, string, string];
}

/** Old-atlas inks, one hue per faith. */
export const FAITHS: FaithStyle[] = [
  { id: 'christian', icon: 'catholic', label: 'Christian', shades: ['#a9bad0', '#7891b3', '#4f6b93'] },
  { id: 'muslim', icon: 'muslim', label: 'Muslim', shades: ['#b4c69c', '#88a46b', '#5d7e45'] },
  { id: 'hindu', icon: 'hindu', label: 'Hindu', shades: ['#e9bd8c', '#d6924f', '#b4692a'] },
  { id: 'buddhist', icon: 'buddhist', label: 'Buddhist', shades: ['#eed995', '#dcbb5c', '#b9952f'] },
  { id: 'jewish', icon: 'jewish', label: 'Jewish', shades: ['#c2b1d8', '#9a82bd', '#71559c'] },
  { id: 'other', icon: 'other', label: 'Folk & other', shades: ['#dcaaa0', '#c27d70', '#9b5246'] },
  { id: 'unaffiliated', icon: 'none', label: 'No religion', shades: ['#e6e2d8', '#cdc7b9', '#ada595'] },
];

export const SHADE_STEPS = ['<50%', '50%+', '80%+'];

export interface ReligionData {
  year: number;
  source: { name: string; url: string };
  /** ISO3 → share of people (0–100) in each group */
  countries: Record<string, Record<Faith, number>>;
}

/** Which group a ledger's slice belongs to; answers that name no faith ("Not stated") belong to none. */
export function faithOf(label: string): Faith | undefined {
  if (/no religion|^none|no church|no community/i.test(label)) return 'unaffiliated';
  if (/not stated|^unspecified|declined|no answer|undeclared|believer|church not named/i.test(label)) return undefined;
  if (/muslim|bektashi/i.test(label)) return 'muslim';
  if (/hindu/i.test(label)) return 'hindu';
  if (/buddhist/i.test(label)) return 'buddhist';
  if (/jewish/i.test(label)) return 'jewish';
  // "Other religions" before the churches, which include "Other Christian"
  if (/^other(?! christian| churches)/i.test(label)) return 'other';
  if (/christian|catholic|protestant|orthodox|lutheran|calvinist|church/i.test(label)) return 'christian';
  return 'other';
}

/** A charted land's shares are its ledger's own, so the map and the ledger give one figure. */
async function withLedgers(data: ReligionData): Promise<ReligionData> {
  const countries = { ...data.countries };
  for (const c of await loadAllCountries()) {
    const bar = c.population.flatMap((s) => s.bars ?? []).find((b) => b.title === 'Religion' && b.segments.length);
    if (!bar) continue;
    const shares = Object.fromEntries(FAITHS.map((f) => [f.id, 0])) as Record<Faith, number>;
    for (const slice of bar.segments) {
      const faith = faithOf(slice.label);
      if (faith) shares[faith] = Math.round((shares[faith] + slice.value) * 10) / 10;
    }
    countries[c.iso3] = shares;
  }
  return { ...data, countries };
}

let cache: Promise<ReligionData | null> | null = null;
export function loadReligion(): Promise<ReligionData | null> {
  cache ??= import('./generated/religion.json').then((m) => withLedgers(m.default as unknown as ReligionData)).catch(() => null);
  return cache;
}

/** Groups in a country, largest first (zero shares dropped). */
export function faithsOf(shares: Record<Faith, number>) {
  return FAITHS.map((f) => ({ ...f, share: shares[f.id] ?? 0 }))
    .filter((f) => f.share > 0)
    .sort((a, b) => b.share - a.share);
}

/** ISO3 → fill colour: the largest group's hue, shaded by how much of the country it holds. */
export function faithColours(data: ReligionData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [iso, shares] of Object.entries(data.countries)) {
    const top = faithsOf(shares)[0];
    if (!top) continue;
    out[iso] = top.shades[top.share >= 80 ? 2 : top.share >= 50 ? 1 : 0];
  }
  return out;
}
