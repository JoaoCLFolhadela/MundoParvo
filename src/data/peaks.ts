import raw from './peaks.json';
import { formatValue, type Indicator } from './indicators';
import type { Stat } from './types';

/**
 * Each country's highest point. peaks.json gives each summit one height, so countries that share it
 * show the same figure and share a world rank.
 */
interface Peak {
  name: string;
  /** The mountain range, where it belongs to one */
  range?: string;
  m: number;
  url: string;
}

const PEAKS = raw.peaks as Record<string, Peak>;
const COUNTRIES = raw.countries as Record<string, string>;

const peakOf = (iso3: string): Peak | undefined => PEAKS[COUNTRIES[iso3] ?? ''];

/** The ledger's "Highest point" row. */
export function highestPoint(iso3: string, note?: string): Stat {
  const p = peakOf(iso3);
  if (!p) throw new Error(`peaks.json has no highest point for ${iso3}`);
  return {
    label: 'Highest point',
    value: `${p.name}, ${formatValue(p.m, 'm')}`,
    confidence: 'estimate',
    note,
    source: { name: `Wikipedia: ${p.name}`, url: p.url },
    indicator: 'peak',
  };
}

/** The same figures as a series with no history, for the world ranks. */
export function peakIndicator(): Indicator {
  const series: Indicator['series'] = {};
  const names: Record<string, string> = {};
  for (const iso of Object.keys(COUNTRIES)) {
    const p = peakOf(iso);
    if (!p) continue;
    series[iso] = [[0, p.m]];
    names[iso] = p.range ? `${p.name} (${p.range})` : p.name;
  }
  return { label: 'Highest point', unit: 'm', group: 'Geography', source: { name: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/List_of_elevation_extremes_by_country' }, series, names };
}
