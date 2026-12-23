import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const NBS_2025: Source = {
  name: 'National Bureau of Statistics of China, 2025 Statistical Communiqué (28 Feb 2026)',
  url: 'https://www.stats.gov.cn/english/PressRelease/202602/t20260228_1962661.html',
};
const NBS_WAGE: Source = {
  name: 'National Bureau of Statistics: Average Annual Wages of Employees in Urban Units in 2025 (May 2026)',
  url: 'https://www.stats.gov.cn/english/PressRelease/202605/t20260518_1963740.html',
};
const MIN_WAGE: Source = {
  name: 'China Briefing: minimum wages by province',
  url: 'https://china-briefing.com/news/minimum-wages-china',
};
const PIP: Source = {
  name: 'World Bank Poverty and Inequality Platform, per person',
  url: 'https://pip.worldbank.org/',
};
const HOUSE: Source = {
  name: 'NBS: sales prices of residential buildings in 70 cities, December 2025',
  url: 'https://www.stats.gov.cn/english/PressRelease/202601/t20260119_1962346.html',
};
const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition): China',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/ch.json',
};
const WB_AGE: Source = {
  name: 'World Bank, population by age group (SP.POP.0014.TO.ZS, SP.POP.65UP.TO.ZS), 2025',
  url: 'https://data.worldbank.org/indicator/SP.POP.65UP.TO.ZS',
};
const WB_MIG: Source = {
  name: 'World Bank (SM.POP.NETM), from UN estimates',
  url: 'https://data.worldbank.org/indicator/SM.POP.NETM',
};
const WB_BORN: Source = {
  name: 'World Bank (SM.POP.TOTL), from UN migrant stock estimates',
  url: 'https://data.worldbank.org/indicator/SM.POP.TOTL',
};
const CENSUS_FOREIGN: Source = {
  name: '2020 census, foreigners by nationality, via Wikipedia: Demographics of China',
  url: 'https://en.wikipedia.org/wiki/Demographics_of_China',
};
const PEW_RELIGION: Source = {
  name: 'Pew Research Center, Religious Composition by Country 2010–2020 (2025)',
  url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'World Bank mid-year figure for mainland China. The statistics office counted 1,404.89 million at the end of 2025, 3.39 million fewer than a year before; Hong Kong, Macau and Taiwan are not included. India overtook China as the most populous country around 2023. Some demographers believe the official totals are too high.' },
      { label: 'Births minus deaths', value: '−3.39 million', year: '2025', confidence: 'official', note: '7.92 million births and 11.31 million deaths. The birth rate, 5.63 per 1,000, was the lowest since the People’s Republic was founded.', source: NBS_2025 },
      { label: 'Net migration', value: '−268,000', year: '2025', confidence: 'estimate', note: 'United Nations estimate of arrivals minus departures, as published by the World Bank. China publishes no full official figure.', source: WB_MIG },
      { label: 'Median age', value: '40.8 years', year: '2025', confidence: 'estimate', note: 'Half the people are older. China is ageing very fast after decades of birth limits.', source: FACTBOOK },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'estimate',
        source: WB_AGE,
        note: 'World Bank estimate. The statistics office counts 23.0% aged 60 or over and 15.9% aged 65 or over at the end of 2025.',
        segments: [
          { label: 'Under 15', value: 15.4, color: '#7da64a' },
          { label: '15–64', value: 69.7, color: '#c98b3a' },
          { label: '65+', value: 14.9, color: '#8c3b2e' },
        ],
      },
    ],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      { ...shared['Human Development Index'] },
      { ...shared['Life expectancy'], note: 'Average of men and women. China’s health authorities put it at 79 years for 2024.' },
      { label: 'Minimum wage', value: 'No national minimum', year: '2026', confidence: 'official', note: 'Each province sets its own monthly minimum, often with several levels. The highest is Shanghai, 2,740 yuan (€337) from July 2025; the lowest local level is about 1,800 yuan (€222), in parts of Hunan. Converted at 8.1247 yuan per euro.', source: MIN_WAGE },
      { label: 'Monthly pay', value: '€1,328', year: '2025', confidence: 'computed', note: 'Gross average for employees of urban “non-private” units (state, collective, listed and foreign-funded firms): 129,441 yuan a year, divided by 12 and converted at 8.1247 yuan per euro. In urban private firms it was only 71,590 yuan (€734 a month), so the typical worker earns less. Rural and self-employed people are not covered.', source: NBS_WAGE },
      { label: 'At risk of poverty', value: '19.9%', year: '2022', confidence: 'computed', note: 'Share of people whose consumption is under 60% of the middle (median) level, counted per person, so a little different from EU figures. China declared extreme poverty, by its own much lower rural line, eliminated in 2021.', source: PIP },
    ],
  },
  {
    title: 'Safety & fairness',
    stats: [
      { ...shared['Murder rate'], note: 'People killed on purpose in a year, for every 100,000. The figure comes from official police data and cannot be independently checked.' },
      { ...shared['Rich–poor gap'], note: 'The richest fifth get this many times more than the poorest fifth (World Bank, from household surveys). Official Gini figures are about 0.47, and some academics find the gap wider.' },
      { ...shared['House price rise'], note: 'Prices have been falling since 2021–22 in a property slump. In December 2025 new-home prices were higher than a year before in only 5 of 70 large cities, and second-hand prices fell in all 70.', source: HOUSE },
      { ...shared['Clean government'], note: 'How free of corruption the public sector is seen to be. 100 is the cleanest.' },
    ],
  },
  {
    title: 'Peoples',
    intro:
      'The state officially recognises 56 ethnic groups. In the 2020 census 91.1% were Han Chinese; the largest minorities include the Zhuang, Uyghurs, Hui, Miao, Manchus, Yi, Tibetans and Mongols. Foreigners are very few.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2020',
        confidence: 'computed',
        source: CENSUS_FOREIGN,
        note: '845,697 foreigners counted on the mainland in the 2020 census, out of about 1.41 billion. Another 585,000 residents from Hong Kong, Macau and Taiwan are counted as Chinese here.',
        segments: [
          { label: 'Chinese citizens', value: 99.94, color: '#2f6b5a' },
          { label: 'Foreign nationals', value: 0.06, color: '#d9b23d' },
        ],
      },
      {
        title: 'Religion',
        year: '2020',
        confidence: 'estimate',
        pie: true,
        source: PEW_RELIGION,
        note: 'Pew Research estimate of religious identity. Many people who say they have no religion still take part in folk customs and ancestor rites; other surveys count about a fifth as folk believers. The Party is officially atheist and allows only registered religious bodies. Government and independent counts of believers differ.',
        segments: [
          { label: 'Christian', value: 1.8, color: '#a8a27a', icon: 'christian' },
          { label: 'Muslim', value: 1.8, color: '#2f6b5a', icon: 'muslim' },
          { label: 'Buddhist', value: 3.7, color: '#c98b3a', icon: 'buddhist' },
          { label: 'Other religions', value: 3.1, color: '#9a7f6a', icon: 'other' },
          { label: 'No religion', value: 89.6, color: '#c9b99a', icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '846,000 (0.06%)', year: '2020', confidence: 'official', note: 'Foreign nationals on the mainland in the 2020 census. Residents from Hong Kong, Macau and Taiwan are counted separately and not included.', source: CENSUS_FOREIGN },
      { label: 'Born abroad', value: '1.6 M (0.1%)', year: '2024', confidence: 'estimate', note: 'UN estimate of residents born outside mainland China; it includes many born in Hong Kong, Macau or abroad to Chinese families.', source: WB_BORN },
      { label: 'Largest foreign group', value: 'Myanmar citizens', year: '2020', confidence: 'official', note: '351,248 people, many living in Yunnan along the border.', source: CENSUS_FOREIGN },
    ],
    items: [
      { name: 'Myanmar', detail: '351,248 residents (2020 census)' },
      { name: 'Vietnam', detail: '79,212 residents' },
      { name: 'South Korea', detail: '59,242 residents' },
      { name: 'United States', detail: '55,226 residents' },
      { name: 'Japan', detail: '36,838 residents' },
    ],
  },
];
