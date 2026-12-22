import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const EUROSTAT_DEMO_2025: Source = {
  name: 'Eurostat, population change (demo_gind), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_gind/default/table',
};
const EUROSTAT_AGE_2025: Source = {
  name: 'Eurostat, population structure indicators (demo_pjanind), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_pjanind/default/table',
};
const EUROSTAT_MIN_WAGE: Source = {
  name: 'Eurostat, minimum wages (earn_mw_cur), second half of 2026',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/earn_mw_cur/default/table',
};
const EUROSTAT_PAY_2022: Source = {
  name: 'Eurostat, structure of earnings survey, monthly earnings (earn_ses_monthly), 2022',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/earn_ses_monthly/default/table',
};
const EUROSTAT_POVERTY_2025: Source = {
  name: 'Eurostat, at-risk-of-poverty rate by threshold (ilc_li02) and AROPE (ilc_peps01n), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/ilc_li02/default/table',
};
const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const EUROSTAT_BIRTH_2025: Source = {
  name: 'Eurostat, population by country of birth (migr_pop3ctb), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop3ctb/default/table',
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
      { ...shared['Population'], note: 'World Bank mid-year figure. Eurostat counts 9,539,502 on 1 January 2025. The population has fallen since 1980, when it peaked near 10.7 million.' },
      { label: 'Births minus deaths', value: '−51,567', year: '2025', confidence: 'official', note: 'About 73,300 births and 124,831 deaths (births worked out as the natural change plus deaths). A record low for births; the decline is steady.', source: EUROSTAT_DEMO_2025 },
      { label: 'Net migration', value: '+493', year: '2025', confidence: 'official', note: 'Net migration including statistical adjustment (Eurostat): arrivals barely exceed departures. Total population fell by 51,074.', source: EUROSTAT_DEMO_2025 },
      { label: 'Median age', value: '44.8 years', year: '2025', confidence: 'official', note: 'Half the people are older.', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE_2025,
        note: 'On 1 January 2025. Ages 15–64 are what is left after under-15s (14.3%) and 65+ (20.9%).',
        segments: [
          { label: 'Under 15', value: 14.3, color: '#7da64a' },
          { label: '15–64', value: 64.8, color: '#c98b3a' },
          { label: '65+', value: 20.9, color: '#8c3b2e' },
        ],
      },
    ],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      { ...shared['Human Development Index'] },
      { ...shared['Life expectancy'] },
      { label: 'Minimum wage', value: '€906 / month', year: '2026', confidence: 'official', note: 'Gross national minimum for a full-time worker in the second half of 2026, up from €838 in the first half as the forint strengthened (Eurostat’s conversion; HUF 322,800 in forint). A higher guaranteed minimum applies to skilled workers.', source: EUROSTAT_MIN_WAGE },
      { label: 'Monthly pay', value: '€1,161', year: '2022', confidence: 'official', note: 'Mean gross monthly earnings of employees in firms with 10+ staff, excluding public administration (Eurostat structure of earnings survey; 2022 is the latest edition). Pay has risen sharply in forint since, but the forint also lost value.', source: EUROSTAT_PAY_2022 },
      { label: 'At risk of poverty', value: '14.0%', year: '2025', confidence: 'official', note: 'People below 60% of median income after transfers. Counting social exclusion and material deprivation too, 19.5% are at risk (AROPE).', source: EUROSTAT_POVERTY_2025 },
    ],
  },
  {
    title: 'Safety & fairness',
    stats: [
      shared['Murder rate'],
      shared['Rich–poor gap'],
      shared['House price rise'],
      shared['Clean government'],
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
      { label: 'Born abroad', value: '693,156 (7.3%)', year: '2025', confidence: 'official', note: '693,156 people were born outside Hungary: 349,414 in another EU country (mostly Romania and Slovakia, many of them ethnic Hungarians) and 343,742 elsewhere. Most hold Hungarian citizenship.', source: EUROSTAT_BIRTH_2025 },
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
