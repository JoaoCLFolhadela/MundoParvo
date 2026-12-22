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
const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const EUROSTAT_BIRTH_2025: Source = {
  name: 'Eurostat, population by country of birth (migr_pop3ctb), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop3ctb/default/table',
};
const NSO_CENSUS_2021: Source = {
  name: 'NSO Malta, Census of Population and Housing 2021, final report: population, migration and other social characteristics',
  url: 'https://nso.gov.mt/census-of-population-and-housing-2021-final-report-population-migration-and-other-social-characteristics-volume-1/',
};

const EUROSTAT_CENSUS_2021: Source = {
  name: 'Eurostat, 2021 census: population by citizenship (cens_21ctz_r3)',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/cens_21ctz_r3/default/table',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', protestant: '#4f6b7a', christian: '#a8a27a',
  muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'World Bank mid-year figure. Eurostat counts 574,250 on 1 January 2025 and 588,254 on 1 January 2026, growth of 2.4% in a year, the fastest in the EU.' },
      { label: 'Births minus deaths', value: '+98', year: '2025', confidence: 'official', note: '4,338 births and 4,240 deaths: almost no natural increase, down from +193 in 2024. Population growth comes from migration.', source: EUROSTAT_DEMO_2025 },
      { label: 'Net migration', value: '+13,906', year: '2025', confidence: 'official', note: 'Net migration including statistical adjustment (Eurostat); 78% were non-EU citizens (NSO). Total population rose by 14,004.', source: EUROSTAT_DEMO_2025 },
      { label: 'Median age', value: '40.0 years', year: '2025', confidence: 'official', note: 'Half the people are older. Foreign workers, mostly of working age, hold the average down.', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE_2025,
        note: 'On 1 January 2025. Ages 15–64 are what is left after under-15s (12.1%) and 65+ (18.4%).',
        segments: [
          { label: 'Under 15', value: 12.1, color: '#7da64a' },
          { label: '15–64', value: 69.5, color: '#c98b3a' },
          { label: '65+', value: 18.4, color: '#8c3b2e' },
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
      { label: 'Minimum wage', value: '€994 / month', year: '2026', confidence: 'official', note: 'Gross national minimum wage for a full-time adult worker, raised annually by a cost-of-living adjustment.', source: EUROSTAT_MIN_WAGE },
      { label: 'Monthly pay', value: '€2,092', year: '2022', confidence: 'official', note: 'Mean gross monthly earnings of full-time employees (Eurostat structure of earnings survey; the 2022 edition is the latest).', source: EUROSTAT_PAY_2022 },
      { label: 'At risk of poverty', value: '16.9%', year: '2025', confidence: 'official', note: 'About 95,000 people below 60% of median income (Eurostat). Higher among older people and foreign-born workers on low pay.', source: EUROSTAT_POVERTY_2025 },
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
      'Malta’s population is Maltese in language and Catholic in tradition, but nearly a third of residents are now foreign nationals who came to work since the 2000s. Eurostat does not itemise nationalities for so small a country, so the five-name list uses the 2021 census.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 405,312 Maltese, 45,771 other EU, 123,167 non-EU.',
        segments: [
          { label: 'Maltese', value: 70.6, color: '#2f6b5a' },
          { label: 'Other EU', value: 8.0, color: '#d9b23d' },
          { label: 'Non-EU', value: 21.4, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2021',
        confidence: 'computed',
        pie: true,
        source: NSO_CENSUS_2021,
        note: 'Census 2021, residents aged 15 and over: Roman Catholic 82.6%, no affiliation 5.1%, Muslim 3.9%, Orthodox 3.6%, Hindu 1.4%, Anglican 1.3%, other Protestant 1.0%, Buddhist 0.6%, Jewish 0.3%. Orthodox, Anglican and Protestant are shown together as other Christian; Hindu, Buddhist, Jewish and others together as other religions.',
        segments: [
          { label: 'Catholic', value: 82.6, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Other Christian', value: 5.9, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Muslim', value: 3.9, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other religions', value: 2.4, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 5.1, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '169 k (29.4%)', year: '2025', confidence: 'official', note: '168,938 people without Maltese citizenship on 1 January 2025: 45,771 from other EU countries and 123,167 from outside the EU. The NSO counts 31.1% foreign at end 2025.', source: EUROSTAT_CITIZENSHIP_2025 },
      { label: 'Born abroad', value: '184 k (32.0%)', year: '2025', confidence: 'official', note: '183,765 people were born outside Malta: 42,604 in another EU country, 141,161 elsewhere. Many hold Maltese citizenship.', source: EUROSTAT_BIRTH_2025 },
      { label: 'Largest foreign group', value: 'Italian, 12.0%', year: '2021', confidence: 'computed', note: '13,837 of the 115,276 foreign citizens in the 2021 census tables, ahead of the UK (9.2%), India (6.7%) and the Philippines (6.6%). The mix has since shifted with many new arrivals.', source: EUROSTAT_CENSUS_2021 },
    ],
    items: [
      { name: 'Italy', detail: '13,837 residents, 12.0% of foreigners (census 2021)' },
      { name: 'United Kingdom', detail: '10,614 residents, 9.2% of foreigners (census 2021)' },
      { name: 'India', detail: '7,763 residents, 6.7% of foreigners (census 2021)' },
      { name: 'Philippines', detail: '7,569 residents, 6.6% of foreigners (census 2021)' },
      { name: 'Serbia', detail: '5,532 residents, 4.8% of foreigners (census 2021)' },
    ],
  },
];
