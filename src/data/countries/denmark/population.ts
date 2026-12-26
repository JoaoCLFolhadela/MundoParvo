import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const EUROSTAT_MIN_WAGE: Source = {
  name: 'Eurostat, minimum wages (earn_mw_cur): Denmark has no national statutory minimum',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/earn_mw_cur/default/table',
};
const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const DST_ORIGIN: Source = {
  name: 'Statistics Denmark, immigrants and descendants by country of origin, 1 January 2025 (via Wikipedia: Demographics of Denmark)',
  url: 'https://en.wikipedia.org/wiki/Demographics_of_Denmark',
};
const FACTBOOK_RELIGION: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Denmark, religions',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/da.json',
};

const RELIGION_COLORS = { lutheran: '#4f6b7a', muslim: '#2f6b5a', other: '#c9b99a' };

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'About a quarter of Danes live in Greater Copenhagen. Greenland and the Faroe Islands are not included.' },
      { ...shared['Births minus deaths'], note: 'Fertility is about 1.5 children per woman.' },
      { ...shared['Net migration'], note: 'Total population rose by 32,869.' },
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
      { label: 'Minimum wage', value: 'None by law', year: '2026', confidence: 'official', note: 'Denmark has no statutory minimum wage. Unions and employers set pay floors sector by sector in collective agreements, which cover roughly four in five employees. In 2022 the EU adopted a minimum-wage directive that Denmark and Sweden contested; the EU Court of Justice annulled parts of it in 2025.', source: EUROSTAT_MIN_WAGE },
      { label: 'Monthly pay', value: '€6,125', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €73,500 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      { ...shared['At risk of poverty'], note: 'About 700,000 people below 60% of median income after transfers. Counting social exclusion and material deprivation too, 17.9% are at risk (AROPE).' },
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
      'Denmark does not record ethnicity. Statistics Denmark counts “immigrants and descendants” by country of origin, and Eurostat counts citizenship and country of birth; the bar and counts below use Eurostat, the list uses origin. Besides Danes the Kingdom includes the Faroese and Greenlandic Inuit, and there is a small, historic German-speaking minority in South Jutland.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 5,315,187 Danish, 276,115 other EU, 392,951 non-EU, the rest stateless or unknown.',
        segments: [
          { label: 'Danish', value: 88.7, color: '#2f6b5a' },
          { label: 'Other EU', value: 4.6, color: '#d9b23d' },
          { label: 'Non-EU', value: 6.6, color: '#a8a27a' },
          { label: 'Stateless & unknown', value: 0.1, color: '#c9b99a' },
        ],
      },
      {
        title: 'Religion',
        year: '2024',
        confidence: 'estimate',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: 'CIA Factbook estimate for 2024. Most Danes are members of the Evangelical Lutheran People’s Church (the state church) but few attend: church membership is not belief. The remaining 24.3% covers Catholics, other Christians, Jews, Buddhists and people with no religion, which are not split out.',
        segments: [
          { label: 'Lutheran (state church)', value: 71.4, color: RELIGION_COLORS.lutheran, icon: 'protestant' },
          { label: 'Muslim', value: 4.3, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other, none or unspecified', value: 24.3, color: RELIGION_COLORS.other, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '678 k (11.3%)', year: '2025', confidence: 'official', note: '677,509 people without Danish citizenship on 1 January 2025 (including 8,443 stateless). Naturalised Danes are not counted.', source: EUROSTAT_CITIZENSHIP_2025 },
      { ...shared['Born abroad'], note: '862,074 people were born outside Denmark: 278,351 in another EU country, 583,723 elsewhere. Many hold Danish citizenship.' },
      { label: 'Largest foreign group', value: 'Turkey, 80,937', year: '2025', confidence: 'official', note: 'Immigrants and descendants with Turkish origin (Statistics Denmark), ahead of Poland and Ukraine. Counts by origin, not citizenship, and include children born in Denmark. Ukrainians grew from 15,595 in 2021 to 49,854 after the 2022 invasion.', source: DST_ORIGIN },
    ],
    items: [
      { name: 'Turkey', detail: '80,937 immigrants and descendants (Statistics Denmark, 2025)' },
      { name: 'Poland', detail: '57,215 immigrants and descendants (Statistics Denmark, 2025)' },
      { name: 'Ukraine', detail: '49,854 immigrants and descendants (Statistics Denmark, 2025)' },
      { name: 'Syria', detail: '46,634 immigrants and descendants (Statistics Denmark, 2025)' },
      { name: 'Romania', detail: '46,132 immigrants and descendants (Statistics Denmark, 2025)' },
    ],
  },
];
