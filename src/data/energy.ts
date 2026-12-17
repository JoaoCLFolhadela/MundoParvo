import type { Indicator } from './indicators';

/** Energy snapshot made by `npm run energy` (Our World in Data + GeoNuclearData). */
export type PowerSource = 'coal' | 'gas' | 'oil' | 'nuclear' | 'hydro' | 'wind' | 'solar' | 'bio' | 'other';

export type Mix = { year: number } & Record<PowerSource, number>;

export interface NuclearSite {
  /** Site name */
  n: string;
  /** ISO3 */
  c: string;
  /** Longitude, latitude */
  x: number;
  y: number;
  /** Reactors operating and under construction, with their net capacity in MW */
  op: number;
  uc: number;
  mw: number;
  ucmw: number;
}

export interface EnergyData {
  generatedAt: string;
  indicators: Record<string, Indicator>;
  mix: { source: { name: string; url: string }; countries: Record<string, Mix> };
  nuclear: { asOf: string; source: { name: string; url: string }; sites: NuclearSite[] };
}

/** Each source's name and ink, in the order they are listed: fossil first, then nuclear, then renewables. */
export const POWER_SOURCES: { id: PowerSource; label: string; colour: string }[] = [
  { id: 'coal', label: 'Coal', colour: '#2f2b28' },
  { id: 'gas', label: 'Gas', colour: '#d08a3e' },
  { id: 'oil', label: 'Oil', colour: '#7a4a2a' },
  { id: 'nuclear', label: 'Nuclear', colour: '#8a64b0' },
  { id: 'hydro', label: 'Hydro', colour: '#34698c' },
  { id: 'wind', label: 'Wind', colour: '#86b8ae' },
  { id: 'solar', label: 'Solar', colour: '#e6c04a' },
  { id: 'bio', label: 'Bioenergy', colour: '#6e7f37' },
  { id: 'other', label: 'Geothermal & other', colour: '#b5473a' },
];

/** The mix as slices, biggest first, leaving out sources under half a percent. */
export function mixSlices(m: Mix) {
  return POWER_SOURCES.map((s) => ({ ...s, value: m[s.id] }))
    .filter((s) => s.value >= 0.5)
    .sort((a, b) => b.value - a.value);
}

let cache: Promise<EnergyData | null> | null = null;

/** Lazy-loads the energy snapshot. Null if it has not been generated. */
export function loadEnergy(): Promise<EnergyData | null> {
  cache ??= import('./generated/energy.json').then((m) => m.default as unknown as EnergyData).catch(() => null);
  return cache;
}
