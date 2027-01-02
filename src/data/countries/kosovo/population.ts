import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const WIKI_DEMO: Source = {
  name: 'Wikipedia: Demographics of Kosovo (2024 census)',
  url: 'https://en.wikipedia.org/wiki/Demographics_of_Kosovo',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'The 2024 census was boycotted by many Serbs, mostly in the north, so they are under-counted.' },
      { ...shared['Births minus deaths'] },
      { label: 'Net migration', value: '−18,380', year: '2025', confidence: 'estimate', note: 'Modelled by the UN. Many Kosovars leave for Germany, Switzerland and other western European countries.', source: { name: 'World Bank (SM.POP.NETM)', url: 'https://data.worldbank.org/indicator/SM.POP.NETM?locations=XK' } },
      { ...shared['Median age'], note: 'One of the youngest populations in Europe.' },
    ],
    bars: [
      sharedCharts['Age structure'],
    ],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      { label: 'Human Development Index', value: 'No comparable figure', confidence: 'unavailable', note: 'The UN’s global report leaves Kosovo out.' },
      { ...shared['Life expectancy'] },
      { label: 'Minimum wage', value: '€500', year: '2026', confidence: 'official', note: 'Gross a month from July 2026. It was €425 from January and €350 for years before.', source: { name: 'GAP Institute on the 2026 minimum wage', url: 'https://www.institutigap.org/documents/98185_minimum_wage.pdf' } },
      { label: 'Monthly pay', value: '€713', year: '2025', confidence: 'official', note: 'Average gross monthly salary.', source: { name: 'Kosovo Agency of Statistics, as reported by Reporteri', url: 'https://reporteri.net/en/NEWS/The-average-gross-salary-in-Kosovo-increased-to-713-euros-last-year.-These-are-the-highest-paid-jobs./' } },
      { label: 'At risk of poverty', value: 'No comparable figure', confidence: 'unavailable', note: 'No share below 60% of middle income was found. The World Bank counts 38.2% of people below US$8.30 a day (2022).' },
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
    intro: 'About nine in ten are Albanians. No recent count of foreign residents was found, so the list below shows the largest communities other than Albanians (citizens, not foreigners). Serbs are under-counted because of the census boycott.',
    bars: [
      { title: 'Residents by citizenship', confidence: 'official', note: 'No count of residents by citizenship was found.', segments: [] },
      {
        title: 'Religion',
        year: '2024',
        confidence: 'official',
        pie: true,
        source: WIKI_DEMO,
        note: '2024 census. Orthodox Christians are mostly Serbs, many of whom did not take part.',
        segments: [
          { label: 'Muslim', value: 93.5, color: '#2f6b5a', icon: 'muslim' },
          { label: 'Orthodox', value: 2.3, color: '#7a5a2e', icon: 'christian' },
          { label: 'Catholic', value: 1.8, color: '#7a2e3a', icon: 'catholic' },
          { label: 'No religion', value: 0.5, color: '#c9b99a', icon: 'none' },
          { label: 'Other & not stated', value: 1.9, color: '#c98b3a', icon: 'other' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: 'No comparable figure', confidence: 'unavailable', note: 'No recent total was found.' },
      { label: 'Born abroad', value: 'No comparable figure', confidence: 'unavailable', note: 'No recent figure was found.' },
      { label: 'Largest foreign group', value: 'No comparable figure', confidence: 'unavailable', note: 'No breakdown of foreign residents was found.' },
    ],
    items: [
      { name: 'Serbs', detail: '2.3% (2024 census, under-counted)' },
      { name: 'Bosniaks', detail: '1.7% (2024 census)' },
      { name: 'Turks', detail: '1.2% (2024 census), mostly around Prizren' },
      { name: 'Ashkali', detail: '1.0% (2024 census)' },
      { name: 'Egyptians, Roma and Gorani', detail: 'Each under 1% (2024 census)' },
    ],
  },
];
