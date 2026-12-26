import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const CENSUS_2022: Source = {
  name: 'Statistical Office of Serbia, 2022 census: migration and citizenship',
  url: 'https://www.stat.gov.rs/en-US/vesti/20230929-migracije',
};
const SORS_IMMIGRANTS_2024: Source = {
  name: 'Statistical Office of Serbia, immigrants of foreign nationality by citizenship, 2024',
  url: 'https://publikacije.stat.gov.rs/G2026/HtmlE/G20261105.html',
};
const CENSUS_RELIGION: Source = {
  name: 'Statistical Office of Serbia, 2022 census: religion (also CIA Factbook, final edition Jan 2026)',
  url: 'https://www.stat.gov.rs/en-us/vesti/20230616-st/',
};

const RELIGION_COLORS = {
  orthodox: '#6a4c93', catholic: '#7a2e3a', christian: '#a8a27a',
  muslim: '#2f6b5a', none: '#c9b99a', other: '#c98b3a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'Without Kosovo. The population has been shrinking since 1991.' },
      { ...shared['Births minus deaths'], note: 'One of the steepest natural declines in Europe.' },
      { ...shared['Net migration'], note: 'Many young people emigrate to Germany and Austria, while others return or arrive from Russia, China and India.' },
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
      { ...shared['Life expectancy'] },
      { ...shared['Minimum wage'], note: 'Set each year by the Social and Economic Council. Net pay is lower.' },
      { label: 'Monthly pay', value: '€1,286', year: '2025', confidence: 'computed', note: 'Average gross monthly wage for January to December 2025, RSD 151,086, converted at RSD 117.49 per euro (2025 average, World Bank). A mean, so most people earn less.', source: { name: 'Statistical Office of the Republic of Serbia, average earnings, December 2025', url: 'https://publikacije.stat.gov.rs/G2026/HtmlL/G20261050.html' } },
      { ...shared['At risk of poverty'], note: 'People below 60% of median income (Eurostat, EU-SILC). Counting social exclusion and material deprivation too, 23.2% are at risk (AROPE).' },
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
      'Serbia\u2019s 2022 census counted ethnicity too: Serbs 80.6%, Hungarians 2.8% (mostly Vojvodina), Bosniaks 2.3% (Sand\u017eak), Roma 2.0% (probably undercounted), then Albanians, Slovaks, Croats and many small groups. The bars and lists below use citizenship and recent immigration. Kosovo, whose independence Serbia does not recognise, is not counted in these figures.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2022',
        confidence: 'computed',
        source: CENSUS_2022,
        note: '2022 census: about 6% hold Serbian and another citizenship, about 0.5% only a foreign one, 0.01% are stateless; the rest (93.5%) are Serbian only, worked out as the remainder.',
        segments: [
          { label: 'Serbian only', value: 93.5, color: '#2f6b5a' },
          { label: 'Serbian and another', value: 6.0, color: '#d9b23d' },
          { label: 'Foreign only', value: 0.5, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2022',
        confidence: 'official',
        pie: true,
        source: CENSUS_RELIGION,
        note: '2022 census. Other Christians (Protestant 0.8%, others 0.9%) are shown together; \u201cnot religious\u201d adds atheists 1.1% and agnostics 0.1%. The Factbook rounds the undeclared and unknown share to 5.3% plus 2.5% who gave no answer.',
        segments: [
          { label: 'Orthodox', value: 81.1, color: RELIGION_COLORS.orthodox, icon: 'christian' },
          { label: 'Catholic', value: 3.9, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Other Christian', value: 1.7, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Muslim', value: 4.2, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'No religion', value: 1.2, color: RELIGION_COLORS.none, icon: 'none' },
          { label: 'Undeclared or other', value: 7.9, color: RELIGION_COLORS.other, icon: 'other' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '0.5%', year: '2022', confidence: 'official', note: 'About 0.5% of residents (roughly 33,000 people) held only a foreign citizenship at the 2022 census. Since then arrivals from Russia, China, India and Turkey have grown, and employment-based residence permits dominate; the methodology changed in 2025, so recent counts are not comparable.', source: CENSUS_2022 },
      { label: 'Born abroad', value: '10%', year: '2022', confidence: 'official', note: 'About one in ten residents was born abroad; 88% of them in the other former Yugoslav republics (many are refugees from the 1990s wars and their families) and 12% elsewhere.', source: CENSUS_2022 },
      { label: 'Largest foreign group', value: 'Russians, 17,103', year: '2024', confidence: 'official', note: 'Russian citizens made up half of the 34,155 foreign immigrants registered in 2024. This counts arrivals in the year, not the total living in Serbia.', source: SORS_IMMIGRANTS_2024 },
    ],
    items: [
      { name: 'Russia', detail: '17,103 immigrants in 2024 (Statistical Office)' },
      { name: 'China', detail: '4,511 immigrants in 2024, mostly Belgrade, Bor and Zrenjanin' },
      { name: 'India', detail: '2,109 immigrants in 2024, many workers on construction and transport projects' },
      { name: 'Turkey', detail: '1,951 immigrants in 2024' },
      { name: 'Sri Lanka', detail: '829 immigrants in 2024' },
    ],
  },
];
