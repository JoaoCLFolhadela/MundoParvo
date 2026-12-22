import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const EUROSTAT_DEMO: Source = {
  name: 'Eurostat, population change (demo_gind), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_gind/default/table',
};
const EUROSTAT_AGE: Source = {
  name: 'Eurostat, population structure indicators (demo_pjanind), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_pjanind/default/table',
};
const MONSTAT_SILC_2025: Source = {
  name: 'MONSTAT, Survey on Income and Living Conditions EU-SILC 2025 (preliminary)',
  url: 'https://monstat.org/uploads/files/SILC/2025/RELEASE_Survey_on_Income_and_Living_Conditions_EU-SILC_2025.pdf',
};
const MONSTAT_EARNINGS: Source = {
  name: 'MONSTAT, Average earnings, July 2026',
  url: 'https://monstat.org/uploads/files/zarade/2026/7/RAD_EN_Jul_2026.pdf',
};
const MIN_WAGE: Source = {
  name: 'Eurostat, minimum wages (earn_mw_cur), 2026-S2',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/earn_mw_cur/default/table',
};
const RESIDENCE: Source = {
  name: 'MINA news: Interior Minister Šaranović, 97,995 foreigners with granted residence (June 2026)',
  url: 'https://mina.news/en/article/saranovic-97.995-foreigners-with-granted-residence-in-montenegro',
};
const WIKI_DEMO: Source = {
  name: 'Wikipedia: Demographics of Montenegro and Montenegro (2023 census)',
  url: 'https://en.wikipedia.org/wiki/Demographics_of_Montenegro',
};

const RELIGION_COLORS = {
  orthodox: '#7a5a2e', catholic: '#7a2e3a', muslim: '#2f6b5a', christian: '#a8a27a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'World Bank mid-year figure. The 2023 census counted 623,633 people.' },
      { label: 'Births minus deaths', value: '+512', year: '2025', confidence: 'official', note: '6,925 births and 6,413 deaths: births and deaths are almost level, down from +648 in 2024.', source: EUROSTAT_DEMO },
      { label: 'Net migration', value: '−937', year: '2025', confidence: 'official', note: 'Net migration including statistical adjustment (Eurostat): slightly more people leave than arrive. Foreigners with residence permits have grown fast, so other counts may differ.', source: EUROSTAT_DEMO },
      { label: 'Median age', value: '40.4 years', year: '2025', confidence: 'official', note: 'Half the people are older.', source: EUROSTAT_AGE },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE,
        note: 'On 1 January 2025. Ages 15–64 are what is left after under-15s (18.0%) and 65+ (17.2%).',
        segments: [
          { label: 'Under 15', value: 18.0, color: '#7da64a' },
          { label: '15–64', value: 64.8, color: '#c98b3a' },
          { label: '65+', value: 17.2, color: '#8c3b2e' },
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
      { label: 'Minimum wage', value: '€670 / month', year: '2026', confidence: 'official', note: 'Gross monthly minimum as published by Eurostat, the same in both halves of 2026.', source: MIN_WAGE },
      { label: 'Monthly pay', value: '€1,238', year: '2026', confidence: 'official', note: 'Average gross monthly earnings, July 2026; net pay (after tax and contributions) was €1,037, up 2.3% on a year earlier.', source: MONSTAT_EARNINGS },
      { label: 'At risk of poverty', value: '20.9%', year: '2025', confidence: 'official', note: 'Preliminary EU-SILC figure, up 0.9 points on 2024; the line is €4,868 a year for one person. Counting material deprivation and low work intensity too, 28.3% are at risk (AROPE).', source: MONSTAT_SILC_2025 },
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
      'Montenegro is a country of many identities: in the 2023 census 41.1% called themselves Montenegrin, 32.9% Serb, 9.5% Bosniak, 5.0% Albanian, 1.6% Muslim, 0.9% Roma and 0.8% Croat. Ethnicity, language and religion do not line up neatly. The bars and counts below use residence permits (foreigners) and the census (religion).',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2026',
        confidence: 'estimate',
        source: RESIDENCE,
        note: 'No census count of citizenship was found, so this uses 97,995 foreigners with temporary or permanent residence (June 2026) against the 623,633 counted in 2023, assuming they live inside that count. Citizens are the remainder. Treat as rough.',
        segments: [
          { label: 'Citizens', value: 84.3, color: '#2f6b5a' },
          { label: 'Serbian', value: 3.8, color: '#d9b23d' },
          { label: 'Russian', value: 3.3, color: '#a8a27a' },
          { label: 'Turkish', value: 2.2, color: '#c98b3a' },
          { label: 'Other foreign', value: 6.4, color: '#c9b99a' },
        ],
      },
      {
        title: 'Religion',
        year: '2023',
        confidence: 'official',
        pie: true,
        source: WIKI_DEMO,
        note: '2023 census as given on Wikipedia: Orthodox 71.1%, Muslim 20.0%, Catholic 3.3%, other Christian 0.6%, no religion 2.7% (atheist or agnostic); other and not stated are shown together. Most Orthodox Montenegrins belong to the Serbian Orthodox Church; a rival Montenegrin Orthodox Church is unrecognised.',
        segments: [
          { label: 'Orthodox', value: 71.1, color: RELIGION_COLORS.orthodox, icon: 'christian' },
          { label: 'Muslim', value: 20.0, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Catholic', value: 3.3, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Other Christian', value: 0.6, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'No religion', value: 2.7, color: RELIGION_COLORS.none, icon: 'none' },
          { label: 'Other & not stated', value: 2.3, color: RELIGION_COLORS.other, icon: 'other' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '98,000 (15.7%)', year: '2026', confidence: 'estimate', note: '97,995 foreigners held temporary (26,539, plus 41,782 with a work permit) or permanent (29,664) residence in June 2026, against the 2023 census total of 623,633. Many are Russians and Ukrainians who arrived after 2022, and company directors.', source: RESIDENCE },
      { label: 'Born abroad', value: '14.4%', year: '2024', confidence: 'estimate', note: 'Immigrant share from the UN migrant stock, as quoted by Wikipedia (Demographics of Montenegro). It includes many born in the former Yugoslavia.', source: WIKI_DEMO },
      { label: 'Largest foreign group', value: 'Serbs, 23,980', year: '2026', confidence: 'official', note: 'Serbian citizens with residence, ahead of Russians (20,793) and Turks (13,506). Citizens of the neighbouring states of the former Yugoslavia need no visa.', source: RESIDENCE },
    ],
    items: [
      { name: 'Serbia', detail: '23,980 residents (Interior Ministry, 2026)' },
      { name: 'Russia', detail: '20,793 residents (Interior Ministry, 2026)' },
      { name: 'Turkey', detail: '13,506 residents (Interior Ministry, 2026)' },
      { name: 'Bosnia and Herzegovina', detail: '7,287 residents (Interior Ministry, 2026)' },
      { name: 'Kosovo', detail: '4,023 residents (Interior Ministry, 2026)' },
    ],
  },
];
