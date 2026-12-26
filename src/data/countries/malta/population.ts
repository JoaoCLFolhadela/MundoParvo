import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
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
      { ...shared['Population'], note: 'The fastest-growing population in the EU.' },
      { ...shared['Births minus deaths'], note: 'Almost no natural increase. Population growth comes from migration.' },
      { ...shared['Net migration'], note: 'Non-EU citizens made up 78% of it. Total population rose by 14,004.' },
      { ...shared['Median age'], note: 'Half the people are older. Foreign workers, mostly of working age, hold the average down.' },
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
      { ...shared['Minimum wage'], note: 'Gross national minimum wage for a full-time adult worker, raised annually by a cost-of-living adjustment.' },
      { label: 'Monthly pay', value: '€2,917', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €35,003 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      { ...shared['At risk of poverty'], note: 'About 95,000 people below 60% of median income (Eurostat). Higher among older people and foreign-born workers on low pay.' },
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
      { ...shared['Born abroad'], note: '183,765 people were born outside Malta: 42,604 in another EU country, 141,161 elsewhere. Many hold Maltese citizenship.' },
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
