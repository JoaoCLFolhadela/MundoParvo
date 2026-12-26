import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const FACTBOOK_RELIGION: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Spain, religions',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/sp.json',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', christian: '#a8a27a',
  muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      shared['Population'],
      { ...shared['Births minus deaths'], note: 'Deaths have exceeded births in most years since 2015. Population growth comes entirely from immigration.' },
      { ...shared['Net migration'], note: 'Among the highest in the EU in absolute terms. Total population rose by 461,802.' },
      shared['Median age'],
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
      { ...shared['Life expectancy'], note: 'Among the longest in the world, with the Mediterranean diet and a strong public health system often credited.' },
      { ...shared['Minimum wage'], note: 'Set at €1,221, paid 14 times a year. Gross, for a full-time adult.' },
      { label: 'Monthly pay', value: '€2,927', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €35,125 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      { ...shared['At risk of poverty'], note: 'Share of people below 60% of median income, among the highest in the EU. Counting social exclusion and material deprivation too, 25.7% are at risk (AROPE).' },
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
      'Spain does not record ethnicity. The bar and counts use citizenship and country of birth (Eurostat), which every EU country reports the same way. The main divide is regional and linguistic: Castilian Spanish is spoken everywhere, while Catalan, Galician and Basque are co-official in their regions. The largest immigrant groups come from Morocco and Latin America.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 42,216,326 Spanish, 1,757,955 other EU, 5,149,235 non-EU, 4,781 stateless.',
        segments: [
          { label: 'Spanish', value: 85.9, color: '#2f6b5a' },
          { label: 'Other EU', value: 3.6, color: '#d9b23d' },
          { label: 'Non-EU', value: 10.5, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2021',
        confidence: 'estimate',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: 'CIA Factbook estimate for 2021: Roman Catholic 58.2%, atheist 16.2%, agnostic 10.8%, non-believer 10.5%, other 2.7%, unspecified 1.7%. Atheist, agnostic and non-believer are shown together as no religion. Muslims are about 2.7% by independent counts but are not listed separately by the Factbook.',
        segments: [
          { label: 'Catholic', value: 58.2, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Other religions', value: 2.7, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 37.5, color: RELIGION_COLORS.none, icon: 'none' },
          { label: 'Unspecified', value: 1.7, color: RELIGION_COLORS.christian, icon: 'christian' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '6.91 M (14.1%)', year: '2025', confidence: 'official', note: '6,911,971 people without Spanish citizenship on 1 January 2025 (49,128,297 minus 42,216,326), including 4,781 stateless. Naturalised Spaniards are not counted, and the country has a large Latin American community with fast-track naturalisation.', source: EUROSTAT_CITIZENSHIP_2025 },
      { ...shared['Born abroad'], note: '9,464,210 people were born outside Spain: 1,601,863 in another EU country, 7,862,347 elsewhere. Many hold Spanish citizenship. Colombia (978,041), Morocco (1,165,955) and Venezuela (692,316) are the largest non-EU birthplaces among those listed.' },
      { label: 'Largest foreign group', value: 'Moroccans, 968,999', year: '2025', confidence: 'official', note: 'Moroccan citizens, 2.0% of residents, ahead of Colombians and Romanians. Many other Latin Americans hold Spanish citizenship, so by birth Morocco (1.17 M) and Colombia (0.98 M) lead.', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Morocco', detail: '968,999 residents (Eurostat, 2025)' },
      { name: 'Colombia', detail: '676,534 residents (Eurostat, 2025)' },
      { name: 'Romania', detail: '609,270 residents (Eurostat, 2025)' },
      { name: 'Venezuela', detail: '377,809 residents (Eurostat, 2025)' },
      { name: 'Italy', detail: '345,777 residents (Eurostat, 2025)' },
    ],
  },
];
