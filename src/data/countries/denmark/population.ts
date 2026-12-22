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
  name: 'Eurostat, minimum wages (earn_mw_cur): Denmark has no national statutory minimum',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/earn_mw_cur/default/table',
};
const EUROSTAT_PAY_2022: Source = {
  name: 'Eurostat, structure of earnings survey, monthly earnings (earn_ses_monthly), 2022',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/earn_ses_monthly/default/table',
};
const EUROSTAT_POVERTY_2025: Source = {
  name: 'Eurostat, at-risk-of-poverty rate by threshold (ilc_li02), 2025',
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
const DST_ORIGIN: Source = {
  name: 'Statistics Denmark, immigrants and descendants by country of origin, 1 January 2025 (via Wikipedia: Demographics of Denmark)',
  url: 'https://en.wikipedia.org/wiki/Demographics_of_Denmark',
};
const FACTBOOK_RELIGION: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Denmark, religions',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/da.json',
};

const RELIGION_COLORS = { lutheran: '#4f6b7a', muslim: '#2f6b5a', other: '#c9b99a' };

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'World Bank mid-year figure. Eurostat counts 5,992,734 on 1 January 2025. About a quarter of Danes live in Greater Copenhagen. Greenland and the Faroe Islands are not included.' },
      { label: 'Births minus deaths', value: '+1,258', year: '2025', confidence: 'official', note: '59,443 births and 58,185 deaths, a hair above zero: births were below deaths in 2022 for the first time since 1988. Fertility is about 1.5 children per woman.', source: EUROSTAT_DEMO_2025 },
      { label: 'Net migration', value: '+31,611', year: '2025', confidence: 'official', note: 'Net migration including statistical adjustment (Eurostat). Total population rose by 32,869.', source: EUROSTAT_DEMO_2025 },
      { label: 'Median age', value: '42.2 years', year: '2025', confidence: 'official', note: 'Half the people are older. Women 43.4, men 40.9.', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE_2025,
        note: 'On 1 January 2025. Ages 15–64 are what is left after under-15s (15.5%) and 65+ (20.9%).',
        segments: [
          { label: 'Under 15', value: 15.5, color: '#7da64a' },
          { label: '15–64', value: 63.6, color: '#c98b3a' },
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
      { label: 'Minimum wage', value: 'None by law', year: '2026', confidence: 'official', note: 'Denmark has no statutory minimum wage. Unions and employers set pay floors sector by sector in collective agreements, which cover roughly four in five employees. In 2022 the EU adopted a minimum-wage directive that Denmark and Sweden contested; the EU Court of Justice annulled parts of it in 2025.', source: EUROSTAT_MIN_WAGE },
      { label: 'Monthly pay', value: '€4,310', year: '2022', confidence: 'official', note: 'Mean gross monthly earnings of all employees (Eurostat structure of earnings survey; the 2022 edition is the latest). Among the highest in the EU.', source: EUROSTAT_PAY_2022 },
      { label: 'At risk of poverty', value: '11.8%', year: '2025', confidence: 'official', note: 'About 700,000 people below 60% of median income after transfers. Counting social exclusion and material deprivation too, 17.9% are at risk (AROPE).', source: EUROSTAT_POVERTY_2025 },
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
      'Denmark does not record ethnicity. Statistics Denmark counts “immigrants and descendants” by country of origin, and Eurostat counts citizenship and country of birth; the bar and counts below use Eurostat, the list uses origin. Besides Danes the Kingdom includes the Faroese and Greenlandic Inuit, and there is a small, historic German-speaking minority in South Jutland.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 5,315,187 Danish, 276,115 other EU, 392,951 non-EU, the rest stateless or unknown.',
        segments: [
          { label: 'Danish', value: 88.7, color: '#2f6b5a' },
          { label: 'Other EU', value: 4.6, color: '#d9b23d' },
          { label: 'Non-EU', value: 6.6, color: '#a8a27a' },
          { label: 'Stateless & unknown', value: 0.1, color: '#c9b99a' },
        ],
      },
      {
        title: 'Religion',
        year: '2024',
        confidence: 'estimate',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: 'CIA Factbook estimate for 2024. Most Danes are members of the Evangelical Lutheran People’s Church (the state church) but few attend: church membership is not belief. The remaining 24.3% covers Catholics, other Christians, Jews, Buddhists and people with no religion, which are not split out.',
        segments: [
          { label: 'Lutheran (state church)', value: 71.4, color: RELIGION_COLORS.lutheran, icon: 'protestant' },
          { label: 'Muslim', value: 4.3, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other, none or unspecified', value: 24.3, color: RELIGION_COLORS.other, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '678 k (11.3%)', year: '2025', confidence: 'official', note: '677,509 people without Danish citizenship on 1 January 2025 (including 8,443 stateless). Naturalised Danes are not counted.', source: EUROSTAT_CITIZENSHIP_2025 },
      { label: 'Born abroad', value: '862 k (14.4%)', year: '2025', confidence: 'official', note: '862,074 people were born outside Denmark: 278,351 in another EU country, 583,723 elsewhere. Many hold Danish citizenship.', source: EUROSTAT_BIRTH_2025 },
      { label: 'Largest foreign group', value: 'Turkey, 80,937', year: '2025', confidence: 'official', note: 'Immigrants and descendants with Turkish origin (Statistics Denmark), ahead of Poland and Ukraine. Counts by origin, not citizenship, and include children born in Denmark. Ukrainians grew from 15,595 in 2021 to 49,854 after the 2022 invasion.', source: DST_ORIGIN },
    ],
    items: [
      { name: 'Turkey', detail: '80,937 immigrants and descendants (Statistics Denmark, 2025)' },
      { name: 'Poland', detail: '57,215 immigrants and descendants (Statistics Denmark, 2025)' },
      { name: 'Ukraine', detail: '49,854 immigrants and descendants (Statistics Denmark, 2025)' },
      { name: 'Syria', detail: '46,634 immigrants and descendants (Statistics Denmark, 2025)' },
      { name: 'Romania', detail: '46,132 immigrants and descendants (Statistics Denmark, 2025)' },
    ],
  },
];
