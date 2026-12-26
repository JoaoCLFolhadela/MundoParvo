import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const FACTBOOK_RELIGION: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Bulgaria, religions (2021 census)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/bu.json',
};

const RELIGION_COLORS = {
  christian: '#7a2e3a', muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a', unspecified: '#d8cdb0',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'The population has fallen almost every year since 1988.' },
      { ...shared['Births minus deaths'], note: 'Deaths are almost twice births, one of the widest gaps in the EU.' },
      { ...shared['Net migration'], note: 'It softens but does not cancel the natural decline: total population fell by 14,153.' },
      { ...shared['Median age'], note: 'Half the people are older. One of the oldest populations in the EU.' },
    ],
    bars: [
      sharedCharts['Age structure'],
    ],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      { ...shared['Human Development Index'] },
      { ...shared['Life expectancy'] },
      { ...shared['Minimum wage'], note: 'Gross national minimum for a full-time worker (Eurostat, first half of 2026), the first set in euros after the currency switch.' },
      { label: 'Monthly pay', value: '€1,350', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €16,201 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      { ...shared['At risk of poverty'], note: 'People below 60% of median income, among the highest in the EU. Counting material deprivation and low work intensity too, 29.0% are at risk of poverty or social exclusion (AROPE).' },
    ],
  },
  {
    title: 'Safety & fairness',
    stats: [
      shared['Murder rate'],
      shared['Rich–poor gap'],
      shared['House price rise'],
      shared['Corruption'],
    ],
  },
  {
    title: 'Peoples',
    intro:
      'Bulgaria’s census records ethnic self-identification: 84.6% Bulgarian, 8.4% Turkish and 4.4% Roma in 2021, with many people leaving the question blank (Roma are likely undercounted). The bar and counts below use citizenship and country of birth (Eurostat), which every EU country reports the same way.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 6,284,422 Bulgarian, 31,035 other EU, 115,754 non-EU, the rest stateless or unknown.',
        segments: [
          { label: 'Bulgarian', value: 97.6, color: '#2f6b5a' },
          { label: 'Other EU', value: 0.5, color: '#d9b23d' },
          { label: 'Non-EU', value: 1.8, color: '#a8a27a' },
          { label: 'Stateless & unknown', value: 0.1, color: '#c9b99a' },
        ],
      },
      {
        title: 'Religion',
        year: '2021',
        confidence: 'estimate',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: 'Census of 2021 as reported by the CIA Factbook (an estimate for our purposes): Christian 64.7%, Muslim 9.8%, other 0.1%, none 4.7%, and 20.7% who did not answer. Most Christians are Eastern Orthodox.',
        segments: [
          { label: 'Christian', value: 64.7, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Muslim', value: 9.8, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other religions', value: 0.1, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 4.7, color: RELIGION_COLORS.none, icon: 'none' },
          { label: 'Not stated', value: 20.7, color: RELIGION_COLORS.unspecified, icon: 'other' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '147,419 (2.3%)', year: '2025', confidence: 'official', note: 'People without Bulgarian citizenship on 1 January 2025, including 630 stateless or unknown. Naturalised Bulgarians are not counted.', source: EUROSTAT_CITIZENSHIP_2025 },
      { ...shared['Born abroad'], note: '75,774 were born in another EU country and 170,801 elsewhere. A very low share by EU standards: Bulgaria has sent far more people out than it has taken in.' },
      { label: 'Largest foreign group', value: 'Russians, 27,499', year: '2025', confidence: 'official', note: 'Russian citizens, 0.4% of residents, ahead of Ukrainians (25,664). By birthplace the order is the same: 36,427 born in Russia, 31,988 in Ukraine, 21,377 in Turkey.', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Russia', detail: '27,499 residents (Eurostat, 2025)' },
      { name: 'Ukraine', detail: '25,664 residents (Eurostat, 2025)' },
      { name: 'Syria', detail: '17,186 residents (Eurostat, 2025)' },
      { name: 'Turkey', detail: '14,366 residents (Eurostat, 2025)' },
      { name: 'Germany', detail: '8,099 residents (Eurostat, 2025)' },
    ],
  },
];
