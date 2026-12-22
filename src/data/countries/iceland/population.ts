import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const STATICE_BIRTHS_2025: Source = {
  name: 'Statistics Iceland, births 2025 and deaths 2025 (May and June 2026)',
  url: 'https://old.statice.is/publications/news-archive/inhabitants/births-2025/',
};
const STATICE_MIGRATION_2025: Source = {
  name: 'Statistics Iceland, migration 2025 (19 March 2026)',
  url: 'https://statice.is/publications/news-archive/inhabitants/migration-2025',
};
const EUROSTAT_AGE_2025: Source = {
  name: 'Eurostat, population structure indicators (demo_pjanind), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_pjanind/default/table',
};
const STATICE_POVERTY: Source = {
  name: 'Statistics Iceland, at-risk-of-poverty rate 2023 (8 January 2025)',
  url: 'https://www.statice.is/publications/news-archive/quality-of-life/at-risk-of-poverty-rate-2023/',
};
const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const STATICE_ORIGIN_2026: Source = {
  name: 'Statistics Iceland, population by origin (10 June 2026)',
  url: 'https://statice.is/publications/news-archive/inhabitants/population-by-origin/',
};
const STATICE_Q4_2025: Source = {
  name: 'Statistics Iceland, population at the end of the fourth quarter 2025 (10 February 2026)',
  url: 'https://old.statice.is/publications/news-archive/inhabitants/population-in-the-end-of-fourth-quarter-of-2025/',
};
const FACTBOOK_RELIGION: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Iceland, religions',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/ic.json',
};

const RELIGION_COLORS = {
  lutheran: '#4f6b7a', catholic: '#7a2e3a', christian: '#a8a27a',
  other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'World Bank mid-year figure. Statistics Iceland counts 394,324 on 1 January 2026, up 1.3% in a year.' },
      { label: 'Births minus deaths', value: '+1,729', year: '2025', confidence: 'official', note: '4,387 births and 2,658 deaths. The fertility rate was 1.56 children per woman (1.78 for women with Icelandic citizenship), a record low and below the 2.1 needed to keep the population steady.', source: STATICE_BIRTHS_2025 },
      { label: 'Net migration', value: '+3,167', year: '2025', confidence: 'official', note: '18,674 arrivals and 15,507 departures. Foreign citizens added 3,512, while Icelandic citizens had a net loss of 345, mostly to Denmark. Net migration peaked at 8,660 in 2022.', source: STATICE_MIGRATION_2025 },
      { label: 'Median age', value: '37.2 years', year: '2025', confidence: 'official', note: 'Half the people are older. Women 37.9, men 36.7. One of the youngest populations in Europe. The CIA Factbook gives 38.2 for 2025.', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE_2025,
        note: 'On 1 January 2025. Ages 15–64 are what is left after under-15s (17.9%) and 65+ (15.9%).',
        segments: [
          { label: 'Under 15', value: 17.9, color: '#7da64a' },
          { label: '15–64', value: 66.2, color: '#c98b3a' },
          { label: '65+', value: 15.9, color: '#8c3b2e' },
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
      { label: 'Minimum wage', value: 'None by law', year: '2026', confidence: 'estimate', note: 'Iceland has no statutory minimum wage. Minimum pay is set by collective agreements between unions (ASÍ, BSRB) and employers (SA) for each occupation, and the rates bind every employer in the sector. No single monthly figure was verified.', source: { name: 'Commoner Law: Minimum Wage and Collective Agreements in Iceland', url: 'https://commoner-law.com/iceland/workers-rights/minimum-wage' } },
      { label: 'Monthly pay', value: '€7,289', year: '2025', confidence: 'computed', note: 'Average total gross monthly earnings of full-time employees, ISK 1,058,000 including overtime and irregular bonuses, converted at ISK 145.14 per euro (2025 average, World Bank). Payments in kind are left out.', source: { name: 'Statistics Iceland, wage distributions in the Icelandic labour market 2025', url: 'https://www.statice.is/publications/news-archive/wages-and-income/wage-distributions-in-the-icelandic-labour-market-2025/' } },
      { label: 'At risk of poverty', value: '9.0%', year: '2023', confidence: 'official', note: 'People below 60% of median income. Iceland has one of the lowest rates in Europe; the 2023 figure is the latest on Statistics Iceland’s release page.', source: STATICE_POVERTY },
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
      'Iceland’s population was among the most uniform in Europe, descended from Norse settlers and Irish and Scottish people brought as slaves or wives in the 9th and 10th centuries. Since 2000 labour migration has changed that: nearly one resident in five was born abroad.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 321,854 Icelandic, 47,753 other EU or EEA, 19,801 non-EU, out of 389,444.',
        segments: [
          { label: 'Icelandic', value: 82.6, color: '#2f6b5a' },
          { label: 'Other EU', value: 12.3, color: '#d9b23d' },
          { label: 'Non-EU', value: 5.1, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2024',
        confidence: 'estimate',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: 'CIA Factbook estimate for 2024: Evangelical Lutheran Church (national church) 58.6%, Catholic 3.8%, independent congregations of Reykjavík and Hafnarfjörður 4.5%, no religion 7.7%. "Other & unspecified" is what is left and includes pagan worship (1.5%), the Humanist Association (1.4%) and the Factbook’s 18.7% for others or unspecified; the Factbook’s own figures add to 96.2%. Many people stay registered in a congregation without belief.',
        segments: [
          { label: 'Lutheran', value: 58.6, color: RELIGION_COLORS.lutheran, icon: 'christian' },
          { label: 'Catholic', value: 3.8, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Other Christian', value: 4.5, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Other & unspecified', value: 25.4, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 7.7, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '70,420 (17.8%)', year: '2025', confidence: 'official', note: 'People without Icelandic citizenship at the end of 2025. Eurostat counted 67,554 (17.3%) on 1 January 2025. Naturalised citizens are not counted.', source: STATICE_Q4_2025 },
      { label: 'Born abroad', value: '77,226 (19.6%)', year: '2026', confidence: 'official', note: 'Immigrants on 1 January 2026, up from 73,795 (18.9%) a year earlier. A further 8,351 people are born in Iceland to two immigrant parents.', source: STATICE_ORIGIN_2026 },
      { label: 'Largest foreign group', value: 'Poles, 23,268', year: '2025', confidence: 'official', note: 'Polish citizens, 6.0% of residents and about a third of all foreign citizens. By country of birth, 23,055 immigrants (29.9%) come from Poland.', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Poland', detail: '23,268 residents (Eurostat, 2025)' },
      { name: 'Lithuania', detail: '4,805 residents (Eurostat, 2025)' },
      { name: 'Ukraine', detail: '4,086 residents (Eurostat, 2025)' },
      { name: 'Romania', detail: '3,721 residents (Eurostat, 2025)' },
      { name: 'Latvia', detail: '2,438 residents (Eurostat, 2025)' },
    ],
  },
];
