import type { StatSection, Source } from '../../types';

const CBS_NATIONALITY_2026: Source = {
  name: 'Statistics Netherlands (CBS), population by sex, age and nationality, 1 January 2026',
  url: 'https://www.cbs.nl/en-gb/figures/detail/85510eng',
};
const CBS_GROWTH_2025: Source = {
  name: 'Statistics Netherlands (CBS), population growth slows for third consecutive year (Feb 2026)',
  url: 'https://www.cbs.nl/en-gb/news/2026/06/population-growth-slows-for-third-consecutive-year',
};
const EUROSTAT_AGE_2025: Source = {
  name: 'Eurostat, population structure indicators (demo_pjanind), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_pjanind/default/table',
};
const UNDP_HDR_2026: Source = {
  name: 'UNDP Human Development Report 2026',
  url: 'https://hdr.undp.org/sites/default/files/2026_HDR/HDR26_Statistical_Annex_HDI_Table.pdf',
};
const CBS_LIFE_2025: Source = {
  name: 'Statistics Netherlands (CBS), 173 thousand deaths in 2025',
  url: 'https://www.cbs.nl/en-gb/news/2026/11/173-thousand-deaths-in-2025',
};
const GOV_MIN_WAGE_2026: Source = {
  name: 'Government of the Netherlands, minimum wage amounts',
  url: 'https://www.government.nl/topics/minimum-wage/minimum-wage-amounts',
};
const CBS_PAY_2025: Source = {
  name: 'Statistics Netherlands (CBS), employment: jobs, wages, working hours',
  url: 'https://www.cbs.nl/nl-nl/cijfers/detail/81431ENG',
};
const EUROSTAT_POVERTY_2025: Source = {
  name: 'Eurostat, at-risk-of-poverty rate (ilc_li02), EU-SILC 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/ilc_li02/default/table',
};
const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, residents by citizenship and birthplace (migr_pop1ctz, migr_pop3ctb), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const CBS_RELIGION: Source = {
  name: 'Statistics Netherlands (CBS), religion by province (Mar 2026), via DutchNews',
  url: 'https://www.dutchnews.nl/2026/03/fewer-people-in-nl-are-religious-catholics-are-biggest-group/',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', protestant: '#4f6b7a', muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { label: 'Population', indicator: 'population', value: '18,130,208', year: '2026', confidence: 'official', note: 'On 1 January 2026 in the European Netherlands, up 87,200 (+0.5%) in 2025. The Caribbean Netherlands (Bonaire, Sint Eustatius, Saba) adds about 33,000 more.', source: CBS_NATIONALITY_2026 },
      { label: 'Births minus deaths', value: '−7,500', year: '2025', confidence: 'official', note: '165,900 births against 173,300 deaths: the second year in a row with more deaths than births.', source: CBS_GROWTH_2025 },
      { label: 'Net migration', value: '+94,600', year: '2025', confidence: 'official', note: '306,500 arrivals minus 211,900 departures, down from about +110,000 in 2024. Migration is the only source of growth; Syria, Ukraine and Türkiye led the net inflow.', source: CBS_GROWTH_2025 },
      { label: 'Median age', value: '42.6 years', year: '2025', confidence: 'official', note: 'Half the people are older. The CIA Factbook gives 42.2 for 2025.', source: EUROSTAT_AGE_2025 },
      { label: 'Aged 65 and over', value: '20.8%', year: '2025', confidence: 'official', note: 'Under-15s are 15.0%; the rest, 64.2%, are of working age.', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'official',
        source: EUROSTAT_AGE_2025,
        note: 'On 1 January 2025.',
        segments: [
          { label: 'Under 15', value: 15.0, color: '#7da64a' },
          { label: '15–64', value: 64.2, color: '#c98b3a' },
          { label: '65+', value: 20.8, color: '#8c3b2e' },
        ],
      },
    ],
  },
  {
    title: 'Standard of living',
    // Overall tier medallion (HDI × 100) leads the section
    livingTier: true,
    stats: [
      { label: 'Human Development Index', indicator: 'hdi', value: '0.960', year: '2025', confidence: 'official', note: 'Very high; ninth in the world (UNDP HDR 2026).', source: UNDP_HDR_2026 },
      { label: 'Life expectancy at birth', indicator: 'lifeExpectancy', value: '82.1 years', year: '2025', confidence: 'computed', note: '(80.7 men + 83.5 women) ÷ 2; CBS gives the two sexes separately.', source: CBS_LIFE_2025 },
      { label: 'Minimum wage', value: '€14.99 / hour', year: '2026', confidence: 'official', note: 'Statutory minimum for adults 21 and over from 1 July 2026 (€14.71 from 1 January). About €2,598 a month for 40 hours a week (×40 h ×52 ÷ 12, computed from the hourly rate).', source: GOV_MIN_WAGE_2026 },
      { label: 'Avg. monthly pay', value: '€3,407', year: '2025', confidence: 'official', note: 'Gross wage per job including paid overtime (€3,375 without), all jobs including part-time ones; 2024 was €3,249. Part-time work is common, so this is lower than a full-time wage.', source: CBS_PAY_2025 },
      { label: 'At risk of poverty', value: '13.4%', year: '2025', confidence: 'official', note: 'Below 60% of median income; the line is €20,680 a year (about €1,723 a month) for one adult. 12.1% in 2024.', source: EUROSTAT_POVERTY_2025 },
    ],
  },
  {
    title: 'Peoples',
    intro:
      "The Netherlands does not record ethnicity. CBS groups people by country of origin (the person's own or parents' birth country): 12.86 million have a Dutch origin, and the largest other origins on 1 January 2026 were Türkiye 480,000, Morocco 437,000, Suriname 370,000 and Indonesia 348,000. The bar and the born-abroad count use Eurostat's citizenship and country-of-birth figures, which every EU country reports the same way.",
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 16.43 million Dutch citizens, 771,000 from other EU countries, and 845,000 from outside the EU (including stateless people).',
        segments: [
          { label: 'Dutch', value: 91.0, color: '#2f6b5a' },
          { label: 'Other EU', value: 4.3, color: '#d9b23d' },
          { label: 'Non-EU', value: 4.7, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2025',
        confidence: 'estimate',
        pie: true,
        source: CBS_RELIGION,
        note: 'CBS survey, reported March 2026: about 42% say they belong to a faith. Shares are rounded, and "no religion" is the remainder. Catholics are still the largest single group, ahead of Protestants (Dutch Reformed, Calvinist), whose combined share has halved in about 15 years.',
        segments: [
          { label: 'Catholic', value: 16, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Protestant', value: 12, color: RELIGION_COLORS.protestant, icon: 'protestant' },
          { label: 'Muslim', value: 6, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other religions', value: 7, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 59, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '1.68 M (9.3%)', year: '2026', confidence: 'official', note: '1,681,718 people without Dutch citizenship on 1 January 2026, of whom 1,011,971 are European and 647,306 from outside Europe.', source: CBS_NATIONALITY_2026 },
      { label: 'Born abroad', value: '3.03 M (16.8%)', year: '2025', confidence: 'official', note: '3,025,656 people born outside the Netherlands on 1 January 2025: 796,000 in other EU countries and 2.23 million elsewhere.', source: EUROSTAT_CITIZENSHIP_2025 },
      { label: 'Largest foreign group', value: 'Polish, 197,000', year: '2025', confidence: 'official', note: '197,251 Polish citizens on 1 January 2025. Many people of Turkish, Moroccan and Surinamese origin hold Dutch passports, so they do not appear in citizenship counts. Top-5 counts below are from the same release.', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Poland', detail: '197,251 residents (Eurostat, 2025)' },
      { name: 'Ukraine', detail: '124,723 residents (Eurostat, 2025)' },
      { name: 'Türkiye', detail: '93,755 residents (Eurostat, 2025)' },
      { name: 'Syria', detail: '86,411 residents (Eurostat, 2025)' },
      { name: 'Germany', detail: '84,542 residents (Eurostat, 2025)' },
    ],
  },
];
