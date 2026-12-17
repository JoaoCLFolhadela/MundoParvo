import { EURO, formatMoney, type Money } from './money';
/** Time series for every country (World Bank + IMF snapshot made by `npm run data`). */
export type Unit = 'eur' | 'pct' | 'pctGdp' | 'pctLand' | 'count' | 'years' | 'number' | 'km2' | 'index' | 'score' | 'tonnes' | 'perMillion' | 'kgPerPerson';
export type Point = [year: number, value: number];

export interface Indicator {
  label: string;
  unit: Unit;
  group: string;
  source: { name: string; url: string };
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
  | 'population' | 'lifeExpectancy' | 'fertility' | 'area' | 'forest' | 'hdi' | 'happiness';

let cache: Promise<IndicatorData | null> | null = null;

/** Lazy-loads the snapshot (it is large), so the map appears first. Null if not generated yet. */
export function loadIndicators(): Promise<IndicatorData | null> {
  cache ??= import('./generated/indicators.json')
    .then((m) => m.default as unknown as IndicatorData)
    .then((d) => (d && d.indicators && Object.keys(d.indicators).length ? d : null))
    .catch(() => null);
  return cache;
}

export const latest = (s?: Point[]) => (s && s.length ? s[s.length - 1] : undefined);
export const valueAt = (s: Point[] | undefined, year: number) => s?.find((p) => p[0] === year)?.[1];

/** Rank of a country among real countries (aggregates excluded) for one year, highest value = 1. */
export function rankIn(data: IndicatorData, key: string, iso3: string, year: number) {
  const ind = data.indicators[key];
  if (!ind) return undefined;
  const vals: { iso: string; v: number }[] = [];
  for (const [iso, s] of Object.entries(ind.series)) {
    if (!(iso in data.countries)) continue;
    const v = valueAt(s, year);
    if (v !== undefined) vals.push({ iso, v });
  }
  const own = vals.find((x) => x.iso === iso3);
  if (!own) return undefined;
  // Ties share a rank (two countries on 0.892 are both 43rd)
  return { rank: 1 + vals.filter((x) => x.v > own.v).length, of: vals.length, year };
}

/** Latest-year rank for a country. */
export function latestRank(data: IndicatorData, key: string, iso3: string) {
  const p = latest(data.indicators[key]?.series[iso3]);
  return p ? rankIn(data, key, iso3, p[0]) : undefined;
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
  const big = (x: number) =>
    x >= 1e12 ? `${(x / 1e12).toFixed(2)} tn` : x >= 1e9 ? `${(x / 1e9).toFixed(short ? 0 : 1)} bn` : x >= 1e6 ? `${(x / 1e6).toFixed(short ? 1 : 2)} M` : x.toLocaleString('en-GB', { maximumFractionDigits: 0 });
  switch (unit) {
    case 'eur': return formatMoney(v * money.rate, money.code, short);
    case 'count': return big(v);
    case 'pct': return `${v.toFixed(1)}%`;
    case 'pctGdp': return short ? `${v.toFixed(0)}%` : `${v.toFixed(1)}% of GDP`;
    case 'years': return `${v.toFixed(1)} yrs`;
    case 'pctLand': return short ? `${v.toFixed(0)}%` : `${v.toFixed(1)}% of land`;
    case 'km2': return `${big(v)} km²`;
    case 'index': return v.toFixed(3);
    case 'score': return `${v.toFixed(2)} / 10`;
    case 'tonnes': return `${big(v)} t`;
    case 'perMillion': {
      const n = v < 0.01 ? v.toPrecision(1) : v < 1 ? v.toFixed(2) : v < 10 ? v.toFixed(short ? 1 : 2) : v.toFixed(0);
      return short ? n : `${n} per million`;
    }
    case 'kgPerPerson': return short ? `${v.toFixed(1)} kg` : `${v.toFixed(1)} kg a head`;
    default: return v.toFixed(2);
  }
}
