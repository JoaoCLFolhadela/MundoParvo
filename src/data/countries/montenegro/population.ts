import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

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
      shared['Population'],
      { ...shared['Births minus deaths'], note: 'Births and deaths are almost level.' },
      { ...shared['Net migration'], note: 'Slightly more people leave than arrive. The number of foreigners with residence permits has grown fast.' },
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
      { ...shared['Minimum wage'], note: 'Gross monthly minimum as published by Eurostat, the same in both halves of 2026.' },
      { label: 'Monthly pay', value: '€1,206', year: '2025', confidence: 'official', note: 'Average gross monthly earnings for 2025; net pay was €1,012. A mean, so most people earn less.', source: { name: 'MONSTAT, average earnings in 2025', url: 'https://www.monstat.org/eng/novosti.php?id=4285' } },
      shared['At risk of poverty'],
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
