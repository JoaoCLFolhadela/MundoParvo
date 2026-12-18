import type { StatSection, Source } from '../../types';

const EUROSTAT_DEMO: Source = {
  name: 'Eurostat, population change (demo_gind), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_gind/default/table',
};
const STAT_AT_POP_2026: Source = {
  name: 'Statistics Austria, population on 1 January 2026 (Feb 2026)',
  url: 'https://www.statistik.at/fileadmin/announcement/2026/02/20260209Bevoelkerung1.1.2026EN.pdf',
};
const EUROSTAT_AGE_2025: Source = {
  name: 'Eurostat, population structure indicators (demo_pjanind), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_pjanind/default/table',
};
const EUROSTAT_LIFE: Source = {
  name: 'Eurostat, life expectancy by age and sex (demo_mlexpec), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_mlexpec/default/table',
};
const OWID_HDI: Source = {
  name: 'Our World in Data, Human Development Index (UNDP)',
  url: 'https://ourworldindata.org/grapher/human-development-index',
};
const EUROSTAT_POVERTY: Source = {
  name: 'Eurostat, at-risk-of-poverty rate (ilc_li02), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/ilc_li02/default/table',
};
const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, residents by citizenship and birthplace (migr_pop1ctz, migr_pop3ctb), 1 Jan 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const CIA_RELIGION: Source = {
  name: 'CIA World Factbook, Austria (final edition, Jan 2026)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/au.json',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', protestant: '#4f6b7a', christian: '#a8a27a', orthodox: '#6a4c93',
  muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { label: 'Population', indicator: 'population', value: '9,219,113', year: '2026', confidence: 'official', note: 'On 1 January 2026 (preliminary); up 21,900 (+0.2%) in 2025, after +38,463 in 2024.', source: STAT_AT_POP_2026 },
      { label: 'Births minus deaths', value: '−11,800', year: '2025', confidence: 'official', note: 'Provisional: 76,067 births and 87,902 deaths, so deaths exceeded births (−11,835). Natural decrease since 2022.', source: EUROSTAT_DEMO },
      { label: 'Net migration', value: '+30,600', year: '2025', confidence: 'official', note: 'Provisional net inflow of 30,578 (including statistical adjustments); it is what keeps the population growing.', source: EUROSTAT_DEMO },
      { label: 'Median age', value: '43.8 years', year: '2025', confidence: 'official', note: 'Half the people are older. On 1 January 2025.', source: EUROSTAT_AGE_2025 },
      { label: 'Aged 65 and over', value: '20.2%', year: '2025', confidence: 'official', note: 'On 1 January 2025, about 1.86 million people.', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'official',
        source: EUROSTAT_AGE_2025,
        note: 'On 1 January 2025. The 15–64 share is what remains after the other two (65.5%).',
        segments: [
          { label: 'Under 15', value: 14.3, color: '#7da64a' },
          { label: '15–64', value: 65.5, color: '#c98b3a' },
          { label: '65+', value: 20.2, color: '#8c3b2e' },
        ],
      },
    ],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      { label: 'Human Development Index', indicator: 'hdi', value: '0.926', year: '2025', confidence: 'official', note: 'Very high (UNDP HDR 2026, as published by Our World in Data).', source: OWID_HDI },
      { label: 'Life expectancy at birth', indicator: 'lifeExpectancy', value: '82.1 years', year: '2024', confidence: 'official', note: 'Both sexes combined (Eurostat).', source: EUROSTAT_LIFE },
      { label: 'Minimum wage', value: 'None by law', year: '2026', confidence: 'official', note: 'Austria has no statutory minimum wage. Collective agreements between unions and employers, covering nearly all employees, set the floor sector by sector.', source: { name: 'Eurostat, minimum wage statistics', url: 'https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Minimum_wage_statistics' } },
      { label: 'Avg. monthly pay', value: '€3,603', year: '2022', confidence: 'official', note: 'Mean gross monthly earnings of full-time employees (Structure of Earnings Survey, run every four years; firms with 10 or more staff). Pay has risen since.', source: { name: 'Eurostat, earnings (earn_ses_monthly)', url: 'https://ec.europa.eu/eurostat/databrowser/view/earn_ses_monthly/default/table' } },
      { label: 'At risk of poverty', value: '15.9%', year: '2025', confidence: 'official', note: 'Below 60% of median income after transfers, about 1.44 million people (EU-SILC).', source: EUROSTAT_POVERTY },
    ],
  },
  {
    title: 'Peoples',
    intro:
      "Austria does not record ethnicity. Statistics Austria counts citizenship and country of birth. Six recognised autochthonous groups have minority rights: Croats, Slovenes, Hungarians, Czechs, Slovaks and Roma. The bar and the born-abroad count use Eurostat's citizenship and birthplace data, which every EU country reports the same way.",
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 7,341,794 Austrians, 923,854 other EU, 909,689 non-EU citizens.',
        segments: [
          { label: 'Austrian', value: 79.8, color: '#2f6b5a' },
          { label: 'Other EU', value: 10.0, color: '#d9b23d' },
          { label: 'Non-EU', value: 10.2, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2021',
        confidence: 'estimate',
        pie: true,
        source: CIA_RELIGION,
        note: 'Factbook shares for 2021, mixing the 2021 census-style estimate with older surveys (Muslims: 2016). Evangelical Christian 3.8% and Jewish 0.1% are folded into "Other Christian & other"; the national census no longer asks about religion.',
        segments: [
          { label: 'Catholic', value: 55.2, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Orthodox', value: 4.9, color: RELIGION_COLORS.orthodox, icon: 'christian' },
          { label: 'Muslim', value: 8.3, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other Christian & other', value: 9.2, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 22.4, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '1.89 M (20.5%)', year: '2026', confidence: 'official', note: '1,890,740 people without Austrian citizenship on 1 January 2026 (20.2% a year earlier).', source: STAT_AT_POP_2026 },
      { label: 'Born abroad', value: '2.07 M (22.5%)', year: '2025', confidence: 'official', note: '2,069,404 of 9,197,213 residents were born outside Austria on 1 January 2025 (Eurostat), counting citizens born abroad too.', source: EUROSTAT_CITIZENSHIP_2025 },
      { label: 'Largest foreign group', value: 'German, 239,000', year: '2025', confidence: 'official', note: '239,452 German citizens on 1 January 2025, 12.9% of the foreign population. Romanians (155,715) and Turks (124,788) follow; Serbia and Hungary make up the rest of the top five.', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Germany', detail: '239,452 residents (Eurostat, 1 Jan 2025)' },
      { name: 'Romania', detail: '155,715 residents (Eurostat, 1 Jan 2025)' },
      { name: 'Turkey', detail: '124,788 residents (Eurostat, 1 Jan 2025)' },
      { name: 'Serbia', detail: '122,459 residents (Eurostat, 1 Jan 2025)' },
      { name: 'Hungary', detail: '112,376 residents (Eurostat, 1 Jan 2025)' },
    ],
  },
];
