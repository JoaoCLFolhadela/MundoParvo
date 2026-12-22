import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const ABS_POP: Source = { name: 'ABS, Australia’s population up 1.4% to 27.9 million in June 2026', url: 'https://www.abs.gov.au/media-centre/media-releases/australias-population-14-279-million-june' };
const ABS_BIRTH: Source = { name: 'ABS, Australia’s population by country of birth, June 2025', url: 'https://www.abs.gov.au/statistics/people/population/australias-population-country-birth/jun-2025' };
const FACTBOOK: Source = { name: 'CIA World Factbook: Australia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/as.json' };
const WB_AGE: Source = { name: 'World Bank, population by age group, 2025', url: 'https://data.worldbank.org/indicator/SP.POP.65UP.TO.ZS' };
const FWC: Source = { name: 'Fair Work Ombudsman: minimum wage increase from 1 July 2026', url: 'https://www.fairwork.gov.au/newsroom/media-releases/2026-media-releases/july-2026/20260701-minimum-wage-increase-media-release' };
const AWE: Source = { name: 'ABS, Average Weekly Earnings, May 2026', url: 'https://www.abs.gov.au/statistics/labour/earnings-and-working-conditions/average-weekly-earnings-australia/sort' };
const PIP: Source = { name: 'World Bank Poverty and Inequality Platform', url: 'https://pip.worldbank.org/' };
const APH: Source = { name: 'Parliamentary Library: 2021 Census (citizenship by state)', url: 'https://www.aph.gov.au/About_Parliament/Parliamentary_Departments/Parliamentary_Library/FlagPost/2022/June/2021_Census' };
const PEW: Source = { name: 'Pew Research Center, Religious Composition by Country 2010–2020 (2025)', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' };

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'World Bank mid-year figure for 2025. The statistics office (ABS) counted 27.99 million on 30 June 2026.' },
      { label: 'Births minus deaths', value: '+102,800', year: '2025-26', confidence: 'official', note: 'Year to June 2026. Births rose slightly, deaths rose faster.', source: ABS_POP },
      { label: 'Net migration', value: '+286,400', year: '2025-26', confidence: 'official', note: 'More people moved in than out, year to June 2026; the third fall in a row from the 2022-23 peak. World Bank series use a different method and show a much lower figure.', source: ABS_POP },
      { label: 'Median age', value: '38.5 years', year: '2025', confidence: 'estimate', note: 'Half the people are older than this (CIA estimate).', source: FACTBOOK },
    ],
    bars: [
      {
        title: 'Age structure', year: '2025', confidence: 'official', source: WB_AGE,
        note: 'Share of residents by age.',
        segments: [
          { label: 'Under 15', value: 17.7, color: '#7da64a' },
          { label: '15–64', value: 64.2, color: '#c98b3a' },
          { label: '65+', value: 18.1, color: '#8c3b2e' },
        ],
      },
    ],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      { ...shared['Human Development Index'] },
      { ...shared['Life expectancy'], note: 'Average of men and women. Aboriginal and Torres Strait Islander people live several years less on average, a gap governments have pledged to close.' },
      { label: 'Minimum wage', value: '€2,483 / month', year: '2026', confidence: 'computed', note: 'National minimum of A$1,004.90 a week (38 hours) or A$26.44 an hour from 1 July 2026, times 52 ÷ 12. Most jobs have higher minimums set by industry “awards”, and casual workers get 25% more. Converted at 1.7538 Australian dollars per euro.', source: FWC },
      { label: 'Monthly pay', value: '€5,148', year: '2026', confidence: 'computed', note: 'Average gross ordinary-time pay of full-time adults, A$2,083.70 a week in May 2026, times 52 ÷ 12. Overtime and bonuses are not included; the typical (median) worker earns less. Converted at 1.7538 Australian dollars per euro.', source: AWE },
      { label: 'At risk of poverty', value: '16.9%', year: '2020', confidence: 'computed', note: 'Share of people under 60% of the middle income, counted per person, so a little different from EU figures.', source: PIP },
    ],
  },
  {
    title: 'Safety & fairness',
    stats: [shared['Murder rate'], shared['Rich–poor gap'], shared['House price rise'], shared['Clean government']],
  },
  {
    title: 'Peoples',
    intro: 'Almost one in three residents was born overseas. Aboriginal and Torres Strait Islander people, whose ancestors have lived here for tens of thousands of years, are about 3% of the population (2021 census). The census asks about ancestry, not ethnicity: English, Australian, Irish, Scottish and Chinese are the most common answers.',
    bars: [
      {
        title: 'Residents by citizenship', year: '2021', confidence: 'computed', source: APH,
        note: 'From the 2021 census. The second slice is everyone not recorded as a citizen, which includes people who did not answer the question, so it overstates the share of foreigners.',
        segments: [
          { label: 'Australian citizens', value: 83.8, color: '#2f6b5a' },
          { label: 'Foreign or not stated', value: 16.2, color: '#d9b23d' },
        ],
      },
      {
        title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: PEW,
        note: 'Pew Research estimate for 2020. The 2021 census, where the question is optional, found 44% Christian and 39% with no religion.',
        segments: [
          { label: 'Christian', value: 46.8, color: '#a8a27a', icon: 'christian' },
          { label: 'Muslim', value: 3.5, color: '#2f6b5a', icon: 'muslim' },
          { label: 'Hindu', value: 3.0, color: '#d08a3e', icon: 'hindu' },
          { label: 'Buddhist', value: 2.6, color: '#c98b3a', icon: 'buddhist' },
          { label: 'Jewish', value: 0.4, color: '#4f6b7a', icon: 'jewish' },
          { label: 'Other religions', value: 1.4, color: '#9a7f6a', icon: 'other' },
          { label: 'No religion', value: 42.3, color: '#c9b99a', icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: 'No comparable figure', confidence: 'official', note: 'Australia publishes who was born overseas far more often than who holds a foreign passport. The 2021 census found 83.8% were citizens; the rest mixes foreigners with people who did not answer.' },
      { label: 'Born abroad', value: '8.8 M (32%)', year: '2025', confidence: 'official', note: 'Residents born outside Australia at 30 June 2025 (preliminary).', source: ABS_BIRTH },
      { label: 'Largest foreign group', value: 'Born in India', year: '2025', confidence: 'official', note: '971,020 residents born in India, just ahead of England (970,950): the first time India has led. Counted by birthplace, not passport.', source: ABS_BIRTH },
    ],
    items: [
      { name: 'India', detail: '971,000 born there (3.5% of residents), 2025' },
      { name: 'England', detail: '971,000 born there (3.5%)' },
      { name: 'China', detail: '732,000 born there (2.6%), not counting Hong Kong' },
      { name: 'New Zealand', detail: '638,000 born there (2.3%)' },
      { name: 'Philippines', detail: '413,000 born there (1.5%)' },
    ],
  },
];
