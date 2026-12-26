import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const FACTBOOK_RELIGION: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Sweden, religions',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/sw.json',
};
const MIN_WAGE_SOURCE: Source = {
  name: 'Eurostat, minimum wages (earn_mw_cur): Sweden is not among the countries with a statutory minimum',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/earn_mw_cur/default/table',
};

const RELIGION_COLORS = { lutheran: '#4f6b7a', other: '#c98b3a', none: '#c9b99a' };

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      shared['Population'],
      { ...shared['Births minus deaths'], note: 'Natural increase. Fertility has fallen sharply, so the gap is closing.' },
      { ...shared['Net migration'], note: 'Total population rose by about 17,800.' },
      { ...shared['Median age'], note: 'Half the people are older.' },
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
      { label: 'Minimum wage', value: 'None by law', year: '2026', confidence: 'official', note: 'Sweden has no statutory minimum wage. Pay floors are set by collective agreements that cover roughly nine in ten employees.', source: MIN_WAGE_SOURCE },
      { label: 'Monthly pay', value: '€4,135', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €49,622 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      { ...shared['At risk of poverty'], note: 'People below 60% of median income after transfers. Counting social exclusion and material deprivation too, 18.6% are at risk (AROPE).' },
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
      'Sweden does not record ethnicity. The bar and counts use citizenship and country of birth (Eurostat), which every EU country reports the same way. Sweden has five official national minorities: Sámi, Swedish Finns, Tornedalers, Roma and Jews.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 9,755,897 Swedish, 306,724 other EU, 508,931 non-EU, the rest stateless or unknown.',
        segments: [
          { label: 'Swedish', value: 92.1, color: '#2f6b5a' },
          { label: 'Other EU', value: 2.9, color: '#d9b23d' },
          { label: 'Non-EU', value: 4.8, color: '#a8a27a' },
          { label: 'Stateless & unknown', value: 0.2, color: '#c9b99a' },
        ],
      },
      {
        title: 'Religion',
        year: '2021',
        confidence: 'estimate',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: 'CIA Factbook estimate for 2021, based on registered members of the Church of Sweden and of state-funded faith communities (Catholic, Orthodox, Baptist, Muslim, Jewish, Buddhist and others), so people who belong to none or to unfunded groups fall under "no religion".',
        segments: [
          { label: 'Church of Sweden (Lutheran)', value: 53.9, color: RELIGION_COLORS.lutheran, icon: 'protestant' },
          { label: 'Other religions', value: 8.9, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion or unspecified', value: 37.2, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '823,000 (7.8%)', year: '2025', confidence: 'official', note: '822,876 foreign citizens and stateless people on 1 January 2025. Another 8,937 residents have no known citizenship and are not counted. Naturalised Swedes are not counted.', source: EUROSTAT_CITIZENSHIP_2025 },
      { ...shared['Born abroad'], note: '2,199,046 people were born outside Sweden: 552,988 in another EU country, the rest elsewhere. Most hold Swedish citizenship.' },
      { label: 'Largest foreign group', value: 'Poles, 54,617', year: '2025', confidence: 'official', note: 'Polish citizens, 0.5% of residents, ahead of Afghans, Syrians, Indians and Finns. By birth, Syria, Iraq and Finland are the largest countries of origin.', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Poland', detail: '54,617 residents (Eurostat, 2025)' },
      { name: 'Afghanistan', detail: '39,546 residents (Eurostat, 2025)' },
      { name: 'Syria', detail: '38,209 residents (Eurostat, 2025)' },
      { name: 'India', detail: '37,823 residents (Eurostat, 2025)' },
      { name: 'Finland', detail: '35,472 residents (Eurostat, 2025)' },
    ],
  },
];
