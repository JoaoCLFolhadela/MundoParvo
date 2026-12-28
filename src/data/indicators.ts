import { peakIndicator } from './peaks';
import { COUNTED } from './counted';
import { riverIndicator } from './rivers';
import { EURO, formatMoney, type Money } from './money';
import { loadEnergy } from './energy';
/** Time series for every country (World Bank + IMF snapshot made by `npm run data`). */
export type Unit = 'eur' | 'pct' | 'pctGdp' | 'pctLand' | 'count' | 'years' | 'number' | 'km2' | 'index' | 'score' | 'twh' | 'kwh' | 'tonnes' | 'perMillion' | 'kgPerPerson' | 'litres' | 'litresPerPerson' | 'litresPerAdult' | 'alcoholPerAdult' | 'kgFine' | 'perPerson' | 'kmPerMillion' | 'mm' | 'celsius' | 'kcal' | 'per100k' | 'times' | 'co2' | 'score100' | 'rise' | 'km' | 'm' | 'cm' | 'hours';
export type Point = [year: number, value: number];

export interface Indicator {
  label: string;
  unit: Unit;
  group: string;
  source: { name: string; url: string };
  /** Figures exist for European countries only: charted, but not ranked as if against the world */
  europeOnly?: boolean;
  /** What each country's figure is of (its river, its peak), named beside it in the world ranks */
  names?: Record<string, string>;
  /** Countries the main source lacks, filled from another: what the ledger cites for them */
  fills?: Record<string, { year: string; source: { name: string; url: string } }>;
  /** ISO3 code → [year, value][], oldest first. Includes EUU (EU) and WLD (World) aggregates. */
  series: Record<string, Point[]>;
}

export interface IndicatorData {
  generatedAt: string;
  countries: Record<string, string>;
  aggregates: Record<string, string>;
  /** Exchange rates (World Bank yearly averages). Money series are already in euros. */
  fx: {
    year: number;
    /** Currency code → units per euro */
    rates: Record<string, number>;
    rateYear: Record<string, number>;
    /** Country (ISO 3166 alpha-2) → its currency code */
    currencyByRegion: Record<string, string>;
    source: { name: string; url: string };
  };
  indicators: Record<string, Indicator>;
}

export type IndicatorKey =
  | 'gdp' | 'gdpPerCapita' | 'gdpGrowth' | 'inflation' | 'unemployment' | 'exports' | 'debt'
  | 'population' | 'lifeExpectancy' | 'fertility' | 'area' | 'forest' | 'rain' | 'hdi' | 'happiness'
  | 'power' | 'powerPerPerson' | 'renewableShare' | 'energyPerPerson'
  | 'budgetBalance' | 'powerImports' | 'naturalChange' | 'netMigration' | 'bornAbroad' | 'medianAge' | 'minimumWage' | 'poverty' | 'temperature' | 'farmland' | 'protected'
  | 'military' | 'education' | 'health' | 'co2' | 'murder' | 'gap' | 'housePrices' | 'cleanGovernment' | 'river' | 'peak'
  | 'obesity' | 'tobacco' | 'height' | 'hours' | 'tourists' | 'democracy' | 'womenParliament' | 'meat' | 'tourismRevenue';

/** World Bank names that read badly in a list. */
const SHORT: Record<string, string> = {
  BHS: 'Bahamas', COD: 'DR Congo', COG: 'Congo', EGY: 'Egypt', FSM: 'Micronesia', GMB: 'Gambia', HKG: 'Hong Kong',
  IRN: 'Iran', KOR: 'South Korea', PRK: 'North Korea', LAO: 'Laos', MAC: 'Macao', MMR: 'Myanmar', RUS: 'Russia',
  SVK: 'Slovakia', SOM: 'Somalia', SYR: 'Syria', TUR: 'Turkey', VEN: 'Venezuela', VNM: 'Vietnam', YEM: 'Yemen',
  PSE: 'Palestine', CZE: 'Czechia', KGZ: 'Kyrgyzstan', TWN: 'Taiwan',
};

let cache: Promise<IndicatorData | null> | null = null;

/**
 * Lazy-loads the snapshot (it is large), so the map appears first. Null if not generated yet.
 * The energy series (`npm run energy`) are merged in, so they rank and chart like any other indicator.
 */
export function loadIndicators(): Promise<IndicatorData | null> {
  cache ??= Promise.all([import('./generated/indicators.json'), loadEnergy()])
    .then(([m, energy]) => {
      const d = m.default as unknown as IndicatorData;
      if (!d?.indicators || !Object.keys(d.indicators).length) return null;
      // The longest river and highest point are fixed figures (rivers.json, peaks.json), ranked like the rest
      const indicators = { ...d.indicators, ...energy?.indicators, river: riverIndicator(), peak: peakIndicator() };
      return { ...d, countries: { ...d.countries, ...SHORT }, indicators };
    })
    .catch(() => null);
  return cache;
}

export const latest = (s?: Point[]) => (s && s.length ? s[s.length - 1] : undefined);
export const valueAt = (s: Point[] | undefined, year: number) => s?.find((p) => p[0] === year)?.[1];

/** Indicators where less is better: the lowest value ranks 1st (least debt, fewest out of work). */
export const LOWER_IS_BETTER = new Set<string>(['debt', 'unemployment', 'murder', 'gap', 'co2', 'co2Total', 'debtTotal', 'debtPerPerson', 'housePrices', 'poverty', 'inflation', 'obesity', 'tobacco']);

/**
 * The latest figure of each country that ranks (counted.ts). The newest is used for every country, so one
 * ranking can mix years; a figure more than ten years behind the newest is left out.
 */
export function latestValues(data: IndicatorData, key: string) {
  const ind = data.indicators[key];
  if (!ind) return [];
  const all = Object.entries(ind.series).flatMap(([iso, s]) => {
    const p = latest(s);
    return p && COUNTED.has(iso) ? [{ iso, year: p[0], v: p[1] }] : [];
  });
  const newest = Math.max(...all.map((x) => x.year));
  return all.filter((x) => x.year >= newest - 10);
}

/**
 * World rank of a country's latest figure: highest value = 1, or lowest for LOWER_IS_BETTER.
 * `uncounted` (from useUncounted) get no rank and do not count in anyone else's.
 */
export function latestRank(data: IndicatorData, key: string, iso3: string, uncounted: ReadonlySet<string>) {
  const ind = data.indicators[key];
  if (!ind || ind.europeOnly) return undefined;
  const vals = latestValues(data, key).filter((x) => !uncounted.has(x.iso));
  const own = vals.find((x) => x.iso === iso3);
  if (!own) return undefined;
  // Ties share a rank (two countries on 0.892 are both 43rd)
  const low = LOWER_IS_BETTER.has(key);
  return { rank: 1 + vals.filter((x) => (low ? x.v < own.v : x.v > own.v)).length, of: vals.length, year: own.year };
}

/** Median across all real countries for each year. */
export function medianSeries(data: IndicatorData, key: string): Point[] {
  const ind = data.indicators[key];
  if (!ind) return [];
  const byYear = new Map<number, number[]>();
  for (const [iso, s] of Object.entries(ind.series)) {
    if (!(iso in data.countries)) continue;
    for (const [y, v] of s) {
      if (!byYear.has(y)) byYear.set(y, []);
      byYear.get(y)!.push(v);
    }
  }
  return [...byYear.entries()]
    .filter(([, vs]) => vs.length >= 30)
    .sort((a, b) => a[0] - b[0])
    .map(([y, vs]) => {
      vs.sort((a, b) => a - b);
      const m = vs.length / 2;
      return [y, vs.length % 2 ? vs[Math.floor(m)] : (vs[m - 1] + vs[m]) / 2] as Point;
    });
}

export const ordinal = (n: number) => {
  const t = n % 100;
  const suffix = t >= 11 && t <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[n % 10] ?? 'th';
  return `${n}${suffix}`;
};

export function formatValue(v: number, unit: Unit, short = false, money: Money = EURO): string {
  // A true minus sign, as the ledger writes it
  return written(v, unit, short, money).replace(/^-/, '−');
}

function written(v: number, unit: Unit, short: boolean, money: Money): string {
  const big = (x: number) =>
    Math.abs(x) >= 1e12 ? `${(x / 1e12).toFixed(2)} tn` : Math.abs(x) >= 1e9 ? `${(x / 1e9).toFixed(Math.abs(x) < 1e10 ? 2 : short ? 0 : 1)} bn` : Math.abs(x) >= 1e6 ? `${(x / 1e6).toFixed(short ? 1 : 2)} M` : x.toLocaleString('en-GB', { maximumFractionDigits: 0 });
  switch (unit) {
    case 'eur': return formatMoney(v * money.rate, money.code, short);
    case 'count': return big(v);
    case 'pct': return `${v.toFixed(1)}%`;
    case 'pctGdp': return short ? `${v.toFixed(Math.abs(v) < 10 ? 1 : 0)}%` : `${v.toFixed(1)}% of GDP`;
    case 'years': return `${v.toFixed(1)} yrs`;
    case 'pctLand': return short ? `${v.toFixed(0)}%` : `${v.toFixed(1)}% of land`;
    case 'km2': return `${big(v)} km²`;
    case 'index': return v.toFixed(3);
    case 'score': return `${v.toFixed(2)} / 10`;
    case 'twh': return v < 0.1 ? `${Math.round(v * 1000)} GWh` : `${v >= 100 ? Math.round(v).toLocaleString('en-GB') : v.toFixed(v >= 10 ? 0 : 1)} TWh`;
    case 'kwh': return `${Math.round(v).toLocaleString('en-GB')} kWh`;
    case 'tonnes': return `${big(v)} t`;
    case 'perMillion': {
      const n = v < 0.01 ? v.toPrecision(1) : v < 1 ? v.toFixed(2) : v < 10 ? v.toFixed(short ? 1 : 2) : v.toFixed(0);
      return short ? n : `${n} per million`;
    }
    case 'kgPerPerson': return short ? `${v.toFixed(1)} kg` : `${v.toFixed(1)} kg per capita`;
    case 'litres': return `${big(v)} L`;
    case 'litresPerPerson': return short ? `${v.toFixed(0)} L` : `${v.toFixed(1)} L per capita`;
    case 'litresPerAdult': return short ? `${v.toFixed(0)} L` : `${v.toFixed(1)} L per adult`;
    case 'alcoholPerAdult': return short ? `${v.toFixed(2)} L` : `${v.toFixed(2)} L per adult`;
    case 'kgFine': return short ? `${v.toFixed(2)} kg` : `${v.toFixed(2)} kg per capita`;
    case 'perPerson': return short ? (v < 0.005 ? '0' : v.toFixed(v < 1 ? 2 : 1)) : `${v.toFixed(v < 1 ? 2 : 1)} per capita`;
    case 'celsius': return `${v.toFixed(1)} °C`;
    case 'kcal': return `${Math.round(v).toLocaleString('en-GB')} kcal`;
    case 'per100k': return short ? v.toFixed(1) : `${v.toFixed(1)} per 100,000`;
    case 'times': return short ? `${v.toFixed(1)}×` : `${v.toFixed(1)} times`;
    case 'co2': return short ? `${v.toFixed(1)} t` : `${v.toFixed(1)} tonnes`;
    case 'score100': return short ? `${v.toFixed(0)} clean` : `${v.toFixed(0)}/100 clean`;
    case 'cm': return `${v.toFixed(1)} cm`;
    case 'hours': return short ? `${Math.round(v).toLocaleString('en-GB')} h` : `${Math.round(v).toLocaleString('en-GB')} hours`;
    case 'rise': { const t = `${v < 0 ? '−' : '+'}${Math.abs(v).toFixed(0)}%`; return short ? t : `${t} since 2015`; }
    case 'm': return `${v.toLocaleString('en-US', { maximumFractionDigits: 1 })} m`;
    case 'kmPerMillion': { const n = v >= 100 ? Math.round(v).toLocaleString('en-GB') : v.toFixed(v < 10 ? 1 : 0); return short ? `${n} km` : `${n} km per million`; }
    case 'km': return v > 0 && v < 1 ? `${Math.round(v * 1000)} m` : `${Math.round(v).toLocaleString('en-US')} km`;
    case 'mm': return short ? `${big(v)} mm` : `${big(v)} mm a year`;
    default: return v.toFixed(2);
  }
}
