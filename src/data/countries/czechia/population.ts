import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const FACTBOOK_RELIGION: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Czechia, religions (2021 census)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/ez.json',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', christian: '#a8a27a', other: '#c98b3a', none: '#c9b99a', unstated: '#8f8f8f',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      shared['Population'],
      { ...shared['Births minus deaths'], note: 'Deaths exceed births by a wider margin each year, as fertility has fallen sharply since 2021. Growth comes from migration.' },
      { ...shared['Net migration'], note: 'Ukrainian refugees arrived in large numbers in 2023. Total population rose by only 6,339 in 2025.' },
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
      { ...shared['Minimum wage'], note: 'Gross national minimum for a full-time worker, CZK 22,400 a month in 2026, converted by Eurostat at the going rate. Set by government decree.' },
      { label: 'Monthly pay', value: '€2,146', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €25,755 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      { ...shared['At risk of poverty'], note: 'People below 60% of median income, one of the lowest rates in the EU. Counting social exclusion and material deprivation too, 11.5% are at risk (AROPE).' },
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
      'Czechia is one of Europe’s most homogeneous countries, but since 2022 it has taken in more refugees per head than almost any other. The bar and counts use citizenship and country of birth (Eurostat), which every EU country reports the same way. The 2021 census let people give Czech, Moravian or Silesian nationality.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 9,926,844 Czech, 197,668 other EU, 784,772 non-EU, the rest stateless or unknown.',
        segments: [
          { label: 'Czech', value: 91.0, color: '#2f6b5a' },
          { label: 'Other EU', value: 1.8, color: '#d9b23d' },
          { label: 'Non-EU', value: 7.2, color: '#a8a27a' },
          { label: 'Stateless & unknown', value: 0.0, color: '#c9b99a' },
        ],
      },
      {
        title: 'Religion',
        year: '2021',
        confidence: 'official',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: 'Census of 2021, in which the religion question was optional. A third did not answer. Only 13% belong to a church: Czechia is among the least religious countries in the world.',
        segments: [
          { label: 'Catholic', value: 7.0, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Other churches', value: 6.0, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Believers, no church', value: 9.1, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 47.8, color: RELIGION_COLORS.none, icon: 'none' },
          { label: 'Not stated', value: 30.1, color: RELIGION_COLORS.unstated },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '0.98 M (9.0%)', year: '2025', confidence: 'official', note: '982,656 people without Czech citizenship on 1 January 2025 (10,909,500 minus 9,926,844). Naturalised Czechs are not counted. Over half are Ukrainians, many with temporary protection.', source: EUROSTAT_CITIZENSHIP_2025 },
      { ...shared['Born abroad'], note: '1,095,599 people were born outside Czechia, 314,459 of them in other EU countries (mostly Slovakia). Many hold Czech citizenship.' },
      { label: 'Largest foreign group', value: 'Ukrainians, 553,501', year: '2025', confidence: 'official', note: 'Ukrainian citizens, 5.1% of residents, far ahead of Slovaks. Most arrived since the Russian invasion of 2022; Ukrainians were already the largest group before.', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Ukraine', detail: '553,501 residents (Eurostat, 2025)' },
      { name: 'Slovakia', detail: '114,648 residents (Eurostat, 2025)' },
      { name: 'Vietnam', detail: '57,451 residents (Eurostat, 2025)' },
      { name: 'Russia', detail: '31,157 residents (Eurostat, 2025)' },
      { name: 'Romania', detail: '16,060 residents (Eurostat, 2025)' },
    ],
  },
];
