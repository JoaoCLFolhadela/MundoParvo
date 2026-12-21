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
const EUROSTAT_PAY_2022: Source = {
  name: 'Eurostat, structure of earnings survey, monthly earnings (earn_ses_monthly), 2022',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/earn_ses_monthly/default/table',
};
const EUROSTAT_POVERTY_2025: Source = {
  name: 'Eurostat, at-risk-of-poverty rate by threshold (ilc_li02), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/ilc_li02/default/table',
};
const EUROSTAT_AROPE_2025: Source = {
  name: 'Eurostat, people at risk of poverty or social exclusion (ilc_peps01n), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/ilc_peps01n/default/table',
};
const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const EUROSTAT_BIRTH_2025: Source = {
  name: 'Eurostat, population by country of birth (migr_pop3ctb), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop3ctb/default/table',
};
const FACTBOOK_RELIGION: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Czechia, religions (2021 census)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/ez.json',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', christian: '#a8a27a', other: '#c98b3a', none: '#c9b99a', unstated: '#8f8f8f',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'World Bank mid-year figure. Eurostat counts 10,909,500 on 1 January 2025 and 10,915,839 on 1 January 2026.' },
      { label: 'Births minus deaths', value: '−35,701', year: '2025', confidence: 'official', note: 'Deaths exceed births by a wider margin each year, as fertility has fallen sharply since 2021. Growth comes from migration.', source: EUROSTAT_DEMO_2025 },
      { label: 'Net migration', value: '+42,040', year: '2025', confidence: 'official', note: 'Net migration including statistical adjustment (Eurostat). It was +94,672 in 2023, when Ukrainian refugees arrived in large numbers. Total population rose by only 6,339 in 2025.', source: EUROSTAT_DEMO_2025 },
      { label: 'Median age', value: '44.3 years', year: '2025', confidence: 'official', note: 'Half the people are older.', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE_2025,
        note: 'On 1 January 2025. Ages 15–64 are what is left after under-15s (15.5%) and 65+ (20.7%).',
        segments: [
          { label: 'Under 15', value: 15.5, color: '#7da64a' },
          { label: '15–64', value: 63.8, color: '#c98b3a' },
          { label: '65+', value: 20.7, color: '#8c3b2e' },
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
      { label: 'Minimum wage', value: '€924 / month', year: '2026', confidence: 'official', note: 'Gross national minimum for a full-time worker, CZK 22,400 a month in 2026, converted by Eurostat at the going rate. Set by government decree.', source: EUROSTAT_MIN_WAGE },
      { label: 'Monthly pay', value: '€1,600', year: '2022', confidence: 'official', note: 'Mean gross monthly earnings of employees (Eurostat structure of earnings survey; the 2022 edition is the latest). National statistics show higher figures for 2025, but they use a different definition.', source: EUROSTAT_PAY_2022 },
      { label: 'At risk of poverty', value: '8.6%', year: '2025', confidence: 'official', note: 'People below 60% of median income, one of the lowest rates in the EU. Counting social exclusion and material deprivation too, 11.5% are at risk (AROPE).', source: EUROSTAT_POVERTY_2025 },
    ],
  },
  {
    title: 'Peoples',
    intro:
      'Czechia is one of Europe’s most homogeneous countries, but since 2022 it has taken in more refugees per head than almost any other. The bar and counts use citizenship and country of birth (Eurostat), which every EU country reports the same way. The 2021 census let people give Czech, Moravian or Silesian nationality.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 9,926,844 Czech, 197,668 other EU, 784,772 non-EU, the rest stateless or unknown.',
        segments: [
          { label: 'Czech', value: 91.0, color: '#2f6b5a' },
          { label: 'Other EU', value: 1.8, color: '#d9b23d' },
          { label: 'Non-EU', value: 7.2, color: '#a8a27a' },
          { label: 'Stateless & unknown', value: 0.0, color: '#c9b99a' },
        ],
      },
      {
        title: 'Religion',
        year: '2021',
        confidence: 'official',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: 'Census of 2021, in which the religion question was optional. A third did not answer. Only 13% belong to a church: Czechia is among the least religious countries in the world.',
        segments: [
          { label: 'Catholic', value: 7.0, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Other churches', value: 6.0, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Believers, no church', value: 9.1, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 47.8, color: RELIGION_COLORS.none, icon: 'none' },
          { label: 'Not stated', value: 30.1, color: RELIGION_COLORS.unstated },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '0.98 M (9.0%)', year: '2025', confidence: 'official', note: '982,440 people without Czech citizenship on 1 January 2025 (10,909,500 minus 9,926,844). Naturalised Czechs are not counted. Over half are Ukrainians, many with temporary protection.', source: EUROSTAT_CITIZENSHIP_2025 },
      { label: 'Born abroad', value: '1.10 M (10.0%)', year: '2025', confidence: 'official', note: '1,095,599 people were born outside Czechia, 314,459 of them in other EU countries (mostly Slovakia). Many hold Czech citizenship.', source: EUROSTAT_BIRTH_2025 },
      { label: 'Largest foreign group', value: 'Ukrainians, 553,501', year: '2025', confidence: 'official', note: 'Ukrainian citizens, 5.1% of residents, far ahead of Slovaks. Most arrived since the Russian invasion of 2022; Ukrainians were already the largest group before.', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Ukraine', detail: '553,501 residents (Eurostat, 2025)' },
      { name: 'Slovakia', detail: '114,648 residents (Eurostat, 2025)' },
      { name: 'Vietnam', detail: '57,451 residents (Eurostat, 2025)' },
      { name: 'Russia', detail: '31,157 residents (Eurostat, 2025)' },
      { name: 'Romania', detail: '16,060 residents (Eurostat, 2025)' },
    ],
  },
];
