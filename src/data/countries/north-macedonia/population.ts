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
  name: 'Eurostat, minimum wages (earn_mw_cur), second half of 2026',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/earn_mw_cur/default/table',
};
const EUROSTAT_POVERTY_2024: Source = {
  name: 'Eurostat, at-risk-of-poverty rate by threshold (ilc_li02), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/ilc_li02/default/table',
};
const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): North Macedonia',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/mk.json',
};
const PERMITS: Source = {
  name: 'Skopje.IN, citing the Ministry of Interior: temporary residence permits 2024',
  url: 'https://www.skopje.in/post/turkish-citizens-lead-in-study-and-employment-how-many-temporary-residence-permits-were-issued-to-f',
};
const UN_MIGRANTS: Source = {
  name: 'UN DESA International Migrant Stock 2024, via PopulationPyramid',
  url: 'https://www.populationpyramid.net/immigration-statistics/en/tfyr-macedonia/2024/',
};

const RELIGION_COLORS = {
  orthodox: '#7a2e3a', christian: '#a8a27a', muslim: '#2f6b5a', other: '#c98b3a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'World Bank mid-year figure. Eurostat counts 1,822,612 on 1 January 2025 and 1,819,074 on 1 January 2026; the 2021 census found 1,836,713 residents, 200,000 fewer than in 2002, and emigration continues.' },
      { label: 'Births minus deaths', value: '−4,437', year: '2025', confidence: 'official', note: '15,850 births and 20,287 deaths: a natural decrease every year since 2017, with fertility far below replacement.', source: EUROSTAT_DEMO_2025 },
      { label: 'Net migration', value: '+899', year: '2025', confidence: 'official', note: 'Eurostat net migration including statistical adjustment (+505 in 2024). Official migration records capture few emigrants; the diaspora of about a million is much larger than the registered flow.', source: EUROSTAT_DEMO_2025 },
      { label: 'Median age', value: '42.1 years', year: '2025', confidence: 'official', note: 'Half the people are older. Women 43.3, men 40.9. Factbook estimate is 40.9.', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE_2025,
        note: 'On 1 January 2025. Ages 15–64 are what is left after under-15s (16.4%) and 65+ (18.6%).',
        segments: [
          { label: 'Under 15', value: 16.4, color: '#7da64a' },
          { label: '15–64', value: 65.0, color: '#c98b3a' },
          { label: '65+', value: 18.6, color: '#8c3b2e' },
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
      { label: 'Minimum wage', value: '€624 / month', year: '2026', confidence: 'official', note: 'Gross national minimum for a full-time worker: 38,507 denars in the second half of 2026 (Eurostat). The net minimum rose to 26,046 denars (about €420) on 1 March 2026; it is raised twice a year by indexation.', source: EUROSTAT_MIN_WAGE },
      { label: 'Monthly pay', value: '€1,197', year: '2026', confidence: 'computed', note: 'Average gross wage per employee in September 2026, 73,940 denars, converted at 61.759 per euro (2025 average, World Bank). A single month, as no 2025 full-year figure was verified.', source: { name: 'State Statistical Office of North Macedonia, average gross wage, September 2026', url: 'https://www.stat.mk/en/stat/population-and-living-conditions/labour-market/average-monthly-gross-wage-paid-per-employee/average-monthly-gross-wage-paid-per-employee-september-2026/' } },
      { label: 'At risk of poverty', value: '21.9%', year: '2024', confidence: 'official', note: 'People below 60% of national median equivalised income (Eurostat). One of the highest rates in Europe; the national poverty-line share was 21.8% in 2019 (Factbook).', source: EUROSTAT_POVERTY_2024 },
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
      'North Macedonia counts ethnicity, not citizenship, in its census, and almost every resident is a citizen. The bar below therefore shows the 2021 census ethnic groups: Macedonians, a large Albanian minority in the west and north-west, Turks, Roma, Serbs and others. Foreigners are few and arrive mostly to study or work.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2021',
        confidence: 'official',
        source: FACTBOOK,
        note: 'No citizenship split is published, so this shows ethnic groups in the 2021 census (resident population). The 7.2% with no ethnic data come from administrative sources. Roma are usually undercounted and may be 6.5–13% of the population.',
        segments: [
          { label: 'Macedonian', value: 58.4, color: '#2f6b5a' },
          { label: 'Albanian', value: 24.3, color: '#7a2e3a' },
          { label: 'Turkish', value: 3.9, color: '#d9b23d' },
          { label: 'Romani', value: 2.5, color: '#a8a27a' },
          { label: 'Serb', value: 1.3, color: '#4f6b7a' },
          { label: 'Other', value: 2.3, color: '#c98b3a' },
          { label: 'No data', value: 7.2, color: '#c9b99a' },
        ],
      },
      {
        title: 'Religion',
        year: '2021',
        confidence: 'official',
        pie: true,
        source: FACTBOOK,
        note: '2021 census as given by the Factbook: Orthodox 46.1%, Islam 32.2%, other Christian 13.2%, other 7.2%; groups under 1% each (atheist, Catholic, Protestant, unspecified) are folded into "Other & not stated".',
        segments: [
          { label: 'Orthodox', value: 46.1, color: RELIGION_COLORS.orthodox, icon: 'christian' },
          { label: 'Muslim', value: 32.2, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other Christian', value: 13.2, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Other & not stated', value: 8.5, color: RELIGION_COLORS.other, icon: 'other' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '14,151 new permits', year: '2024', confidence: 'estimate', note: 'Temporary residence permits issued in 2024 to citizens of 125 countries (Ministry of Interior). No count of the foreign-citizen stock was found, so this flow stands in for it; it is under 1% of residents.', source: PERMITS },
      { label: 'Born abroad', value: '149,350 (8.2%)', year: '2024', confidence: 'estimate', note: 'UN DESA modelled migrant stock. Mostly people born in the former Yugoslavia and Albania who hold local citizenship. The top five birthplaces: Albania 68,356, Turkey 20,082, Ukraine 19,187, Serbia 18,073, Montenegro 9,302; the modelled figures look high for Ukraine.', source: UN_MIGRANTS },
      { label: 'Largest foreign group', value: 'Turkey, 5,644 permits', year: '2024', confidence: 'official', note: 'Turkish citizens received 5,644 of 14,151 permits in 2024, mainly to study (2,408) and work (2,247).', source: PERMITS },
    ],
    items: [
      { name: 'Turkey', detail: '5,644 residence permits issued (2024)' },
      { name: 'Kosovo', detail: '1,426 residence permits issued (2024)' },
      { name: 'Serbia', detail: '948 residence permits issued (2024)' },
      { name: 'Albania', detail: '934 residence permits issued (2024)' },
      { name: 'Nepal', detail: '425 employment permits issued (2024); other permits not reported' },
    ],
  },
];
