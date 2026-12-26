import raw from './rivers.json';
import { formatValue, type Indicator } from './indicators';
import type { Stat } from './types';

/**
 * The longest river that flows through or along each country, measured over its whole length, not just
 * the stretch inside the border. rivers.json gives each river one length, so countries that share a
 * river show the same figure and share a world rank. `null`: no river that flows all year.
 */
interface River {
  name: string;
  km: number;
  url: string;
}

const RIVERS = raw.rivers as Record<string, River>;
const COUNTRIES = raw.countries as Record<string, string | null>;

const riverOf = (iso3: string): River | undefined => RIVERS[COUNTRIES[iso3] ?? ''];

/** The ledger's "Longest river" row. */
export function longestRiver(iso3: string, note?: string): Stat {
  const r = riverOf(iso3);
  return {
    label: 'Longest river',
    value: r ? `${r.name}, ${formatValue(r.km, 'km')}` : 'No permanent river',
    indicator: r && 'river',
    confidence: 'estimate',
    note,
    source: r ? { name: `Wikipedia: ${r.name}`, url: r.url } : { name: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/List_of_countries_without_rivers' },
  };
}

/** The same figures as a series with no history, for the world ranks. */
export function riverIndicator(): Indicator {
  const series: Indicator['series'] = {};
  const names: Record<string, string> = {};
  for (const iso of Object.keys(COUNTRIES)) {
    const r = riverOf(iso);
    if (!r) continue;
    series[iso] = [[0, r.km]];
    names[iso] = r.name;
  }
  return { label: 'Longest river', unit: 'km', group: 'Geography', source: { name: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/List_of_rivers_by_length' }, series, names };
}
