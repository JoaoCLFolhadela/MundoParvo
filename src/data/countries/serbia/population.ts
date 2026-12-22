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
  name: 'Eurostat, minimum wages (earn_mw_cur), first half of 2026',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/earn_mw_cur/default/table',
};
const SORS_WAGES: Source = {
  name: 'Tanjug, citing the Statistical Office of Serbia: average wages in October 2025',
  url: 'https://www.tanjug.rs/english/economy/218154/serbian-october-average-net-monthly-wage-at-110670-dinars/amp',
};
const EUROSTAT_POVERTY_2025: Source = {
  name: 'Eurostat, income distribution and poverty (ilc_li02, ilc_peps01n), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/ilc_li02/default/table',
};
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
const FACTBOOK_MIG: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Serbia, net migration rate',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/ri.json',
};

const RELIGION_COLORS = {
  orthodox: '#6a4c93', catholic: '#7a2e3a', christian: '#a8a27a',
  muslim: '#2f6b5a', none: '#c9b99a', other: '#c98b3a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'World Bank mid-year figure, without Kosovo. The 2022 census counted 6,647,003 and Eurostat has 6,567,783 on 1 January 2025. Serbia has lost about a million people since 1991.' },
      { label: 'Births minus deaths', value: '\u221235,764', year: '2025', confidence: 'official', note: '59,483 births and 95,247 deaths. One of the steepest natural declines in Europe: the death rate is 14.5 per 1,000 against 9.1 births.', source: EUROSTAT_DEMO_2025 },
      { label: 'Net migration', value: '0 per 1,000', year: '2025', confidence: 'estimate', note: 'CIA Factbook estimate. Eurostat does not estimate Serbia\u2019s net migration, and emigration of young people (to Germany, Austria) is offset on paper by returns and arrivals from Russia, China and India.', source: FACTBOOK_MIG },
      { label: 'Median age', value: '45.4 years', year: '2025', confidence: 'official', note: 'Half the people are older. Women 47.0, men 43.7. The CIA Factbook gives 44.1 for its own estimate.', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE_2025,
        note: 'On 1 January 2025. Ages 15\u201364 are what is left after under-15s (14.4%) and 65+ (22.7%).',
        segments: [
          { label: 'Under 15', value: 14.4, color: '#7da64a' },
          { label: '15\u201364', value: 62.9, color: '#c98b3a' },
          { label: '65+', value: 22.7, color: '#8c3b2e' },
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
      { label: 'Minimum wage', value: '\u20ac744 / month', year: '2026', confidence: 'official', note: 'Eurostat\u2019s figure for the national minimum wage in the first half of 2026 (it was \u20ac619 in 2025). It is set each year by the Social and Economic Council, and net pay is lower.', source: EUROSTAT_MIN_WAGE },
      { label: 'Monthly pay', value: '\u20ac1,303', year: '2025', confidence: 'computed', note: 'Average gross wage of RSD 153,153 in October 2025, converted at 117.5 dinars per euro. Net pay was RSD 110,670 (about \u20ac942). Half of employees earn less than the average: the median is about a quarter lower.', source: SORS_WAGES },
      { label: 'At risk of poverty', value: '19.6%', year: '2025', confidence: 'official', note: 'People below 60% of median income (Eurostat, EU-SILC). Counting social exclusion and material deprivation too, 23.2% are at risk (AROPE).', source: EUROSTAT_POVERTY_2025 },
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
