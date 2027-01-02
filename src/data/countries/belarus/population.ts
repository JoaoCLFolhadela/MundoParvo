import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const WB_POVERTY: Source = {
  name: 'World Bank (SI.POV.NAHC), national poverty line',
  url: 'https://data.worldbank.org/indicator/SI.POV.NAHC?locations=BY',
};
const WIKI_DEMO: Source = {
  name: 'Wikipedia: Demographics of Belarus (Belstat, 2019 census)',
  url: 'https://en.wikipedia.org/wiki/Demographics_of_Belarus',
};
const TE_WAGES: Source = {
  name: 'Trading Economics: Belarus minimum wage and wages',
  url: 'https://id.tradingeconomics.com/belarus/minimum-wages',
};

const RELIGION_COLORS = {
  orthodox: '#7a2e3a', catholic: '#4f6b7a', christian: '#a8a27a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'The population has fallen since the mid-1990s.' },
      { ...shared['Births minus deaths'], note: 'Fertility was 1.03 children per woman.' },
      { label: 'Net migration', value: '+9,073', year: '2025', confidence: 'official', note: 'Belstat: 46,897 arrivals and 37,824 departures. Figures for 2020–2023 were not published, and counts of people who left after the 2020 protests and the 2022 war are not in this series.', source: WIKI_DEMO },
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
      { ...shared['Human Development Index'], note: 'Very high (UNDP).' },
      { ...shared['Life expectancy'], note: 'The gap between men and women is one of Europe’s widest.' },
      { label: 'Minimum wage', value: '€247 / month', year: '2026', confidence: 'computed', note: '858 Belarusian rubles a month from January 2026 (726 in 2025) ÷ 3.4681 BYN per euro (2025 average rate).', source: TE_WAGES },
      { label: 'Monthly pay', value: '€773', year: '2025', confidence: 'computed', note: 'Average gross monthly wage for 2025, 2,679.7 Belarusian rubles, converted at 3.4681 per euro (2025 average, World Bank). Covers all employees, not only full-time.', source: { name: 'Belstat, number and wages of employees in 2025', url: 'https://www.belstat.gov.by/upload/iblock/2d2/iotagk0izrm0ml29ar75z7rf8seyrgv1.pdf' } },
      { label: 'At risk of poverty', value: '3.5%', year: '2024', confidence: 'estimate', note: 'Share below the national poverty line, an absolute line that is much lower than the EU’s 60%-of-median measure, so it is not comparable with EU figures.', source: WB_POVERTY },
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
      'The 2019 census asked about ethnic background and language, not citizenship, so the shares below are ethnic groups, mostly Belarusian citizens. Russians are the largest minority.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2019',
        confidence: 'official',
        source: WIKI_DEMO,
        note: 'Ethnic groups in the 2019 census (9,413,446 people), because no citizenship split is published: Belarusians 84.9%, Russians 7.5%, Poles 3.1%, Ukrainians 1.7%; others (Jews, Armenians, Tatars, Roma and more) 2.8% (computed).',
        segments: [
          { label: 'Belarusian', value: 84.9, color: '#2f6b5a' },
          { label: 'Russian', value: 7.5, color: '#8c3b2e' },
          { label: 'Polish', value: 3.1, color: '#c98b3a' },
          { label: 'Ukrainian', value: 1.7, color: '#d9b23d' },
          { label: 'Others', value: 2.8, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2020',
        confidence: 'estimate',
        pie: true,
        source: WIKI_DEMO,
        note: 'Estimate of religious background: Orthodox about 60%, Catholic about 10%, other Christian and other faiths 8% (computed from 78% Christian background), non-religious about 22%. The Factbook’s 2011 survey gave Orthodox 48.3%, Catholic 7.1%, other 3.5% and non-believers 41.1%, so the split depends on how it is asked.',
        segments: [
          { label: 'Orthodox', value: 60, color: RELIGION_COLORS.orthodox, icon: 'christian' },
          { label: 'Catholic', value: 10, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Other Christian & other faiths', value: 8, color: RELIGION_COLORS.christian, icon: 'other' },
          { label: 'No religion', value: 22, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: 'No recent count', year: '2019', confidence: 'unavailable', note: 'Belarus publishes ethnic groups, not a count of foreign citizens. Many Russian and Ukrainian citizens live and work here under the Union State and visa-free rules.', source: WIKI_DEMO },
      { label: 'Born abroad', value: '11.6%', year: '2024', confidence: 'estimate', note: 'Migrant stock share (UN estimate cited by Wikipedia), about 1.06 million people, most of them born in other Soviet republics.', source: WIKI_DEMO },
      { label: 'Largest foreign group', value: 'Russians, 706,992', year: '2019', confidence: 'official', note: 'By ethnicity (7.5% of the population); most hold Belarusian citizenship, so this is an ethnic minority rather than a count of foreigners.', source: WIKI_DEMO },
    ],
    items: [
      { name: 'Russians', detail: '706,992 people, 7.5% (census 2019)' },
      { name: 'Poles', detail: '287,693 people, 3.1% (census 2019); concentrated near Hrodna' },
      { name: 'Ukrainians', detail: '159,656 people, 1.7% (census 2019)' },
      { name: 'Jews', detail: '13,705 people (census 2019), a fraction of the pre-war community' },
      { name: 'Armenians', detail: '9,392 people (census 2019)' },
    ],
  },
];
