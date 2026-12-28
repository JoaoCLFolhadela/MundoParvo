import type { LedgerTab } from '../hooks/useCountryLink';
import type { MapMode } from './mapModes';

/** Where the ledger has what a map layer shows: a tab (none = the overview) and the row, bar or tile on it. */
export interface LedgerSpot {
  tab: LedgerTab | null;
  /** The label on the row, as in ledger.ts (or the Rights section, or the overview) */
  row: string;
}

const at = (tab: LedgerTab | null, row: string): LedgerSpot => ({ tab, row });

/**
 * A layer the ledger says nothing about (heights, chocolate, night lights…) is left out: the ledger then
 * opens as it would on the Political map. A new layer whose figure is in the ledger gets a line here.
 */
const SPOTS: Partial<Record<MapMode['id'] | 'gdpPerCapita' | 'powerPerPerson', LedgerSpot>> = {
  forest: at('geography', 'Forest cover'),
  rain: at('geography', 'Rainfall'),
  zones: at(null, 'Local time'),
  climate: at('geography', 'Type'),
  elevation: at('geography', 'Mean elevation'),

  population: at('population', 'Population'),
  density: at('population', 'Population'),
  medianAge: at('population', 'Median age'),
  lifeExpectancy: at('population', 'Life expectancy'),
  hdi: at('population', 'Human Development Index'),
  happiness: at(null, 'Happiness'),
  murder: at('population', 'Murder rate'),
  samesex: at('population', 'Same-sex couples'),
  deathPenalty: at('population', 'Death penalty'),

  gdp: at('economy', 'GDP'),
  gdpPerCapita: at('economy', 'GDP per capita'),
  gdpGrowth: at('economy', 'GDP growth'),
  unemployment: at('economy', 'Unemployment'),
  inflation: at('economy', 'Inflation'),
  debt: at('economy', 'Public debt'),
  cleanGovernment: at('population', 'Corruption'),
  gap: at('population', 'Rich–poor gap'),
  housePrices: at('population', 'House price rise'),
  health: at('economy', 'Health spending'),
  education: at('economy', 'Education spending'),
  military: at('economy', 'Military spending'),

  religion: at('population', 'Religion'),
  religiousFreedom: at('population', 'Religious freedom'),

  power: at('economy', 'Power produced'),
  powerPerPerson: at('economy', 'Power per capita'),
  powerMix: at('economy', 'Top power source'),
  reactors: at('economy', 'Nuclear reactors'),
  co2: at('economy', 'CO2 per capita'),
};

/** `layer` is the figure on show where a layer has two (GDP or GDP per capita). */
export const ledgerSpot = (mode: MapMode['id'], layer: string): LedgerSpot | undefined =>
  SPOTS[layer as keyof typeof SPOTS] ?? SPOTS[mode];
