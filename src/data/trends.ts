import { useEffect, useMemo, useState } from 'react';
import { useSeaZones, type SeaZones } from './eez';
import type { Indicator, IndicatorData, Point } from './indicators';
import { useIndicators } from '../hooks/useIndicators';

/**
 * What only the "trends & world ranks" window needs: the extra series from `npm run trends`, on top of
 * the map's snapshot, plus the sea zone (a fixed figure, ranked but with no history). Loaded on opening.
 */
interface Extra {
  indicators: Record<string, Indicator>;
  /** European Union lines for series the snapshot holds without one, or only in part: these replace it */
  eu: Record<string, Point[] | undefined>;
}

let cache: Promise<Extra | null> | null = null;
const loadExtra = () =>
  (cache ??= import('./generated/trends.json').then((m) => m.default as unknown as Extra).catch(() => null));

/** The list, grouped and ordered like the ledger's tabs. Keys with no data are skipped. */
export const TREND_GROUPS: { title: string; keys: string[] }[] = [
  { title: 'Economy', keys: ['gdp', 'gdpPerCapita', 'gdpGrowth', 'unemployment', 'inflation', 'exports', 'debt', 'budgetBalance', 'military', 'education', 'health', 'hours', 'tourists'] },
  { title: 'Energy', keys: ['power', 'powerPerPerson', 'renewableShare', 'energyPerPerson', 'powerImports', 'co2'] },
  {
    title: 'Population',
    keys: [
      'population', 'naturalChange', 'netMigration', 'medianAge', 'over65', 'bornAbroad', 'fertility',
      'hdi', 'lifeExpectancy', 'happiness', 'minimumWage', 'poverty', 'calories', 'gap', 'murder', 'housePrices', 'cleanGovernment',
      'obesity', 'tobacco', 'height', 'meat', 'democracy', 'womenParliament',
    ],
  },
  { title: 'Land', keys: ['area', 'seaZone', 'peak', 'river', 'temperature', 'rain', 'forest', 'farmland', 'protected'] },
];

/** A single figure with no history: shown as a world ranking only. */
export const isFixed = (key: string) => key === 'seaZone' || key === 'height' || key === 'river' || key === 'peak';

function seaZoneIndicator(zones: SeaZones): Indicator {
  const series: Indicator['series'] = {};
  for (const [iso, z] of Object.entries(zones)) if (z.sov) series[iso] = [[0, z.km2]];
  return {
    label: 'Sea zone',
    unit: 'km2',
    group: 'Geography',
    source: { name: 'Marine Regions EEZ v11, CC BY 4.0', url: 'https://www.marineregions.org/' },
    series,
    allCountries: true,
  };
}

export function useTrendData(): IndicatorData | null | undefined {
  const base = useIndicators();
  const zones = useSeaZones();
  const [extra, setExtra] = useState<Extra | null | undefined>(undefined);
  useEffect(() => {
    let live = true;
    loadExtra().then((e) => live && setExtra(e));
    return () => {
      live = false;
    };
  }, []);

  return useMemo(() => {
    if (!base) return base;
    if (extra === undefined) return undefined;
    const indicators = { ...base.indicators, ...extra?.indicators };
    for (const [key, points] of Object.entries(extra?.eu ?? {})) {
      const ind = indicators[key];
      if (ind && points) indicators[key] = { ...ind, series: { ...ind.series, EUU: points } };
    }
    if (zones) indicators.seaZone = seaZoneIndicator(zones);
    return { ...base, indicators };
  }, [base, extra, zones]);
}
