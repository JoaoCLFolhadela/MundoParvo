import type { StatSection, Source } from '../../types';

const INSEE_DEMO_2025: Source = {
  name: 'Insee, Bilan démographique 2025 (Jan 2026)',
  url: 'https://www.insee.fr/fr/statistiques/8721209',
};
const EUROSTAT_AGE_2025: Source = {
  name: 'Eurostat, population structure indicators (demo_pjanind), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_pjanind/default/table',
};
const UNDP_HDI: Source = {
  name: 'UNDP Human Development Index, via Our World in Data',
  url: 'https://ourworldindata.org/grapher/human-development-index',
};
const EUROSTAT_MIN_WAGE_2026: Source = {
  name: 'Eurostat, minimum wages (earn_mw_cur), 2026 first half',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/earn_mw_cur/default/table',
};
const WIKI_ECONOMY_FR: Source = {
  name: 'Wikipedia: Economy of France (citing Insee)',
  url: 'https://en.wikipedia.org/wiki/Economy_of_France',
};
const EUROSTAT_POVERTY_2025: Source = {
  name: 'Eurostat, at-risk-of-poverty rate (ilc_li02), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/ilc_li02/default/table',
};
const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, residents by citizenship and birthplace (migr_pop1ctz, migr_pop3ctb), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const INSEE_FOREIGNERS_2025: Source = {
  name: 'Insee, foreign residents by nationality group, 2006–2025',
  url: 'https://insee.fr/fr/statistiques/2381750',
};
const FACTBOOK_RELIGION: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026), France: Religions',
  url: 'https://www.cia.gov/the-world-factbook/countries/france/',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', protestant: '#4f6b7a', christian: '#a8a27a',
  muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a', unknown: '#e3dcc8',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { label: 'Population', indicator: 'population', value: '69,081,996', year: '2026', confidence: 'official', note: 'On 1 January 2026: 66.8 million in mainland France and 2.3 million overseas. Growth is now entirely from migration.', source: INSEE_DEMO_2025 },
      { label: 'Births minus deaths', value: '−6,000', year: '2025', confidence: 'official', note: 'About 645,000 births against 651,000 deaths: the first year with more deaths than births since 1945. The fertility rate fell to 1.56 children per woman.', source: INSEE_DEMO_2025 },
      { label: 'Net migration', value: '+176,000', year: '2025', confidence: 'official', note: 'Insee’s estimate; Eurostat’s method gives +233,000 for the same year.', source: INSEE_DEMO_2025 },
      { label: 'Median age', value: '42.8 years', year: '2025', confidence: 'official', note: 'Half the people are older. Men 41.3, women 44.2.', source: EUROSTAT_AGE_2025 },
      { label: 'Aged 65 and over', value: '21.9%', year: '2025', confidence: 'official', note: 'About 15 million people (share of 68.9 million on 1 January 2025).', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'official',
        source: EUROSTAT_AGE_2025,
        note: 'On 1 January 2025. Under 20: 22.8%.',
        segments: [
          { label: 'Under 15', value: 16.6, color: '#7da64a' },
          { label: '15–64', value: 61.5, color: '#c98b3a' },
          { label: '65+', value: 21.9, color: '#8c3b2e' },
        ],
      },
    ],
  },
  {
    title: 'Standard of living',
    // Overall tier medallion (HDI × 100) leads the section
    livingTier: true,
    stats: [
      { label: 'Human Development Index', indicator: 'hdi', value: '0.924', year: '2025', confidence: 'official', note: 'Very high (UNDP).', source: UNDP_HDI },
      { label: 'Life expectancy at birth', indicator: 'lifeExpectancy', value: '83.1 years', year: '2025', confidence: 'computed', note: '(80.3 men + 85.9 women) ÷ 2. Both are record highs.', source: INSEE_DEMO_2025 },
      { label: 'Minimum wage', value: '€12.02 / hour', year: '2026', confidence: 'official', note: 'The SMIC, gross: €1,823 a month full-time (151.67 hours), raised on 1 January 2026.', source: EUROSTAT_MIN_WAGE_2026 },
      { label: 'Avg. monthly pay', value: '€3,747', year: '2024', confidence: 'estimate', note: 'Gross, as quoted from Insee by a secondary source; about €2,696 net. Could not be checked against the Insee table.', source: WIKI_ECONOMY_FR },
      { label: 'At risk of poverty', value: '16.3%', year: '2025', confidence: 'official', note: 'Share living below 60% of the median income of the country.', source: EUROSTAT_POVERTY_2025 },
    ],
  },
  {
    title: 'Peoples',
    intro:
      'France does not collect data on ethnicity or religion: the republic recognises citizens, not communities. The bar and the born-abroad count use Eurostat’s citizenship and birthplace figures; the group counts are Insee’s.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 62.4 million French, 1.6 million other EU, 4.8 million non-EU (including stateless).',
        segments: [
          { label: 'French', value: 90.6, color: '#2f6b5a' },
          { label: 'Other EU', value: 2.4, color: '#d9b23d' },
          { label: 'Non-EU', value: 7.0, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2021',
        confidence: 'estimate',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: 'The state has not asked about religion since 1872, so these are survey estimates. Protestant 2% and Orthodox 1% are shown together as other Christian. Buddhist 2%, Jewish 1% and other 1% make up other religions. Other surveys put Muslims higher, at about 10% of adults aged 18–59 (Insee/Ined 2019–20).',
        segments: [
          { label: 'Catholic', value: 47, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Other Christian', value: 3, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Muslim', value: 4, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other religions', value: 4, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 33, color: RELIGION_COLORS.none, icon: 'none' },
          { label: 'Not stated', value: 9, color: RELIGION_COLORS.unknown },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '6.5 M (9.4%)', year: '2025', confidence: 'official', note: '6,468,206 people without French citizenship on 1 January 2025 (Eurostat); Insee’s provisional count is 6.3 million.', source: EUROSTAT_CITIZENSHIP_2025 },
      { label: 'Born abroad', value: '9.6 M (14.0%)', year: '2025', confidence: 'official', note: '9,633,730 people born outside France on 1 January 2025, including about 2.5 million who have since become French.', source: EUROSTAT_CITIZENSHIP_2025 },
      { label: 'Largest foreign group', value: 'Algerian, 681,000', year: '2025', confidence: 'official', note: 'Insee publishes Moroccans and Tunisians together (887,000), so a single-country ranking is only certain for Algeria and Portugal. The counts below are from the same Insee table.', source: INSEE_FOREIGNERS_2025 },
    ],
    items: [
      { name: 'Algeria', detail: '681,000 residents (Insee, 2025, provisional)' },
      { name: 'Morocco and Tunisia', detail: '887,000 residents together (Insee, 2025, provisional)' },
      { name: 'Portugal', detail: '571,000 residents (Insee, 2025, provisional)' },
      { name: 'Italy', detail: '253,000 residents (Eurostat, 2025)' },
      { name: 'Türkiye', detail: '233,000 residents (Insee, 2025, provisional)' },
    ],
  },
];
