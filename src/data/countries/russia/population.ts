import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const MT_ROSSTAT: Source = {
  name: 'The Moscow Times: Rosstat stops publishing monthly population data (Oct 2025)',
  url: 'https://www.themoscowtimes.com/2025/10/06/rosstat-stops-publishing-monthly-population-data-amid-war-deaths-demographic-crisis',
};
const MROT: Source = {
  name: 'WageIndicator: minimum wage updated in Russia from 1 January 2026 (₽27,093)',
  url: 'https://wageindicator.org/work/minimum-wage/updates/2026/minimum-wage-updated-in-russia-from-01-january-2026-january-01-2026',
};
const ROSSTAT_POVERTY: Source = {
  name: 'Rosstat, poverty rate 2025 (preliminary, 13 Mar 2026, via RBC)',
  url: 'https://www.rbc.ru/society/13/03/2026/69b41e229a7947343b842d41',
};
const MT_MIGRANTS: Source = {
  name: 'The Moscow Times: sharp drop in foreigners taking Russian citizenship (Mar 2026), Interior Ministry data',
  url: 'https://www.themoscowtimes.com/2026/03/23/russia-sees-sharp-drop-in-foreigners-taking-citizenship-amid-migration-crackdown-a92304',
};
const UN_MIGRANT_STOCK: Source = {
  name: 'UN DESA International Migrant Stock 2020 (Russia: 11.6 million)',
  url: 'https://www.un.org/development/desa/pd/content/international-migrant-stock',
};
const DARYO: Source = {
  name: 'Daryo/TASS: Uzbek citizens lead foreign workers entering Russia (Oct 2026)',
  url: 'https://daryo.uz/2026/10/27/uzbek-citizens-lead-foreign-workers-entering-russia-tass-reports/',
};
const PEW_RELIGION: Source = {
  name: 'Pew Research Center, Religious Composition by Country 2010–2020 (2025)',
  url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'Within internationally recognised borders, so Crimea is not included.' },
      shared['Births minus deaths'],
      { label: 'Net migration', value: 'No official figure', year: '2025', confidence: 'unavailable', note: 'Rosstat no longer publishes monthly population flows. Arrivals from Central Asia are partly offset by emigration since 2022 (estimates run to several hundred thousand people) and by tighter migration rules. No reliable net number is available.', source: MT_ROSSTAT },
      { ...shared['Median age'], note: 'Half the people are older. Russia has a pronounced shortage of men aged 30–50, a legacy of high male mortality and war losses.' },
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
      { ...shared['Life expectancy'], note: 'Average of men and women. Women live roughly ten years longer than men, one of the widest gaps in the world. Mortality rose sharply during COVID-19 (2020–21).' },
      { label: 'Minimum wage', value: '€287 / month', year: '2026', confidence: 'official', note: 'Gross national minimum wage of ₽27,093 from 1 January 2026, up 20.7% from ₽22,440. Converted at 94.5 roubles per euro, the 2025 average; the rouble value changes more than this stat.', source: MROT },
      { label: 'Monthly pay', value: '€1,062', year: '2025', confidence: 'computed', note: 'Average gross monthly wage for 2025, 100,360 roubles (Rosstat), converted at 94.53 roubles per euro (2025 average, World Bank). Covers all employees, not only full-time; the median is far lower.', source: { name: 'Interfax, Rosstat average wage for 2025', url: 'https://www.interfax.ru/russia/1076110' } },
      { label: 'At risk of poverty', value: '6.7%', year: '2025', confidence: 'official', note: 'Preliminary Rosstat share of people below the national poverty line, 9.8 million people. The line is the official subsistence minimum, set low, so the figure is not comparable with the EU’s 60%-of-median measure. Independent researchers dispute how low the line is.', source: ROSSTAT_POVERTY },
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
      'Russia counts ethnicity in its census: in 2021, 71.7% of people who stated one called themselves Russian, followed by Tatars (3.2%), Chechens, Bashkirs, Chuvash and Avars, with 190 groups in all. The bar below uses citizenship so it can be compared with other countries. The 2021 census included Crimea and was run partly under war-time conditions, so some groups question it.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'estimate',
        source: MT_MIGRANTS,
        note: 'About 5.7 million foreign nationals were legally resident in 2025 (Interior Ministry, down 8.6% year on year); the rest are taken to be Russian citizens, on a total of 146.0 million from Rosstat that includes Crimea. Foreign nationals here do not include people granted citizenship (152,400 in 2025, down from 735,000 in 2021). Irregular migrants are not counted.',
        segments: [
          { label: 'Russian citizens', value: 96.1, color: '#2f6b5a' },
          { label: 'Foreign nationals', value: 3.9, color: '#d9b23d' },
        ],
      },
      {
        title: 'Religion',
        year: '2020',
        confidence: 'estimate',
        pie: true,
        source: PEW_RELIGION,
        note: 'Pew Research estimate for 2020. Christians are mostly Russian Orthodox. About a fifth are unaffiliated. Muslims are concentrated in Tatarstan, Bashkortostan and the North Caucasus. The state names Orthodoxy, Islam, Buddhism and Judaism as traditional religions. Hindus (0.1%) are folded into rounding. Russia has not asked about religion in a census.',
        segments: [
          { label: 'Christian', value: 69.9, color: '#a8a27a', icon: 'christian' },
          { label: 'Muslim', value: 8.2, color: '#2f6b5a', icon: 'muslim' },
          { label: 'Buddhist', value: 0.4, color: '#c98b3a', icon: 'buddhist' },
          { label: 'Jewish', value: 0.1, color: '#4f6b7a', icon: 'jewish' },
          { label: 'Other religions', value: 1.2, color: '#9a7f6a', icon: 'other' },
          { label: 'No religion', value: 20.2, color: '#c9b99a', icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '5.7 M (3.9%)', year: '2025', confidence: 'official', note: 'Foreign nationals legally resident, per the Interior Ministry. Share computed on Rosstat’s 146.0 million, which includes Crimea. Many more work and live without registered status, and Russia has been tightening rules since 2024.', source: MT_MIGRANTS },
      { label: 'Born abroad', value: '11.6 M (8%)', year: '2020', confidence: 'estimate', note: 'UN estimate of people living in Russia who were born elsewhere, mostly in other former Soviet republics. It is one of the largest migrant stocks in the world. No newer official count exists.', source: UN_MIGRANT_STOCK },
      { label: 'Largest foreign group', value: 'Uzbekistan citizens', year: '2026', confidence: 'estimate', note: 'Uzbek citizens lead the arrivals of foreign workers, followed by Tajiks and Kyrgyz. Stock figures by nationality are not published openly, so no count is given. Ukrainians were the largest group before 2022.', source: DARYO },
    ],
    items: [
      { name: 'Uzbekistan', detail: 'Largest flow of labour migrants (TASS, 2026)' },
      { name: 'Tajikistan', detail: 'Second-largest source of workers; many in construction and services' },
      { name: 'Kyrgyzstan', detail: 'Eurasian Economic Union member: citizens need no work permit' },
      { name: 'Ukraine', detail: 'Large pre-war community; counts since 2022 disputed' },
      { name: 'Kazakhstan', detail: 'EAEU member with an open border with Russia' },
    ],
  },
];
