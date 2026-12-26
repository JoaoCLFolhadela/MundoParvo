import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const FACTBOOK_RELIGION: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Hungary, religions (2022 census)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/hu.json',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', protestant: '#4f6b7a', christian: '#a8a27a',
  other: '#c98b3a', none: '#c9b99a', unknown: '#8a8470',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'The population has fallen since 1980.' },
      { ...shared['Births minus deaths'], note: 'Births are at a record low and falling steadily.' },
      { ...shared['Net migration'], note: 'Arrivals barely exceed departures. Total population fell by 51,074.' },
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
      { ...shared['Minimum wage'], note: 'Set at HUF 322,800 a month. A higher guaranteed minimum applies to skilled workers.' },
      { label: 'Monthly pay', value: '€1,678', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €20,138 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      { ...shared['At risk of poverty'], note: 'People below 60% of median income after transfers. Counting social exclusion and material deprivation too, 19.5% are at risk (AROPE).' },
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
      'Hungary is one of the EU’s most homogeneous countries: Hungarian speakers are 98.8% of the population in the Factbook. The Roma, a few percent by census and more by outside estimates, are the largest minority, and there are small German, Slovak, Romanian, Croatian and Serb communities. Hungarian minorities also live in neighbouring countries, a major theme in politics. The bar and counts use citizenship and country of birth (Eurostat), which every EU country reports the same way.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 9,284,059 Hungarian, 87,962 other EU, 167,205 non-EU and a small remainder stateless or unknown.',
        segments: [
          { label: 'Hungarian', value: 97.3, color: '#2f6b5a' },
          { label: 'Other EU', value: 0.9, color: '#d9b23d' },
          { label: 'Non-EU', value: 1.8, color: '#a8a27a' },
          { label: 'Stateless & unknown', value: 0.0, color: '#c9b99a' },
        ],
      },
      {
        title: 'Religion',
        year: '2022',
        confidence: 'official',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: '2022 census as given in the CIA Factbook. Religion was an optional question and 40.1% gave no answer, so every share is of all residents. Catholic includes Roman Catholic 27.5%, Greek Catholic 1.7% and other 0.9%; Lutheran 1.8% and other Christian 1.6% are shown together.',
        segments: [
          { label: 'Catholic', value: 30.1, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Calvinist', value: 9.8, color: RELIGION_COLORS.protestant, icon: 'protestant' },
          { label: 'Other Christian', value: 3.4, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Other religions', value: 0.4, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 16.1, color: RELIGION_COLORS.none, icon: 'none' },
          { label: 'No answer', value: 40.1, color: RELIGION_COLORS.unknown, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '255,443 (2.7%)', year: '2025', confidence: 'official', note: '255,443 people without Hungarian citizenship on 1 January 2025 (9,539,502 minus 9,284,059), including stateless people. Hungarians who naturalised are not counted.', source: EUROSTAT_CITIZENSHIP_2025 },
      { ...shared['Born abroad'], note: '693,156 people were born outside Hungary: 349,414 in another EU country (mostly Romania and Slovakia, many of them ethnic Hungarians) and 343,742 elsewhere. Most hold Hungarian citizenship.' },
      { label: 'Largest foreign group', value: 'Germans, 25,381', year: '2025', confidence: 'official', note: 'German citizens, 0.3% of residents, narrowly ahead of Chinese (24,343) and Ukrainians (20,458). Many Germans work for car makers or retire near Lake Balaton.', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Germany', detail: '25,381 residents (Eurostat, 2025)' },
      { name: 'China', detail: '24,343 residents (Eurostat, 2025)' },
      { name: 'Ukraine', detail: '20,458 residents (Eurostat, 2025)' },
      { name: 'Viet Nam', detail: '17,871 residents (Eurostat, 2025)' },
      { name: 'Slovakia', detail: '17,124 residents (Eurostat, 2025)' },
    ],
  },
];
