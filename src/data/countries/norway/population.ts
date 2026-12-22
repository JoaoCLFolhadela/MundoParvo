import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const SSB_POP: Source = {
  name: 'Statistics Norway (SSB), population 1 January 2026 and population change in 2025',
  url: 'https://www.ssb.no/en/befolkning/folketall/statistikk/befolkning',
};
const EUROSTAT_AGE_2025: Source = {
  name: 'Eurostat, population structure indicators (demo_pjanind), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_pjanind/default/table',
};
const EUROSTAT_POVERTY_2025: Source = {
  name: 'Eurostat, at-risk-of-poverty rate (ilc_li02), 2025',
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
const WB_AGE: Source = {
  name: 'World Bank (SP.POP.65UP.TO.ZS, SP.POP.0014.TO.ZS), 2025',
  url: 'https://data.worldbank.org/indicator/SP.POP.65UP.TO.ZS',
};
const SSB_PAY: Source = {
  name: 'Statistics Norway (SSB), earnings of employees: average monthly earnings, 2025',
  url: 'https://ssb.no/en/arbeid-og-lonn/statistikker/lonnansatt',
};
const WIKI_DEMO: Source = {
  name: 'Wikipedia: Demographics of Norway (SSB figures for 1 January 2026)',
  url: 'https://en.wikipedia.org/wiki/Demographics_of_Norway',
};

const RELIGION_COLORS = {
  protestant: '#4f6b7a', christian: '#a8a27a', muslim: '#2f6b5a',
  other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'World Bank mid-year figure. Statistics Norway counts 5,627,400 on 1 January 2026.' },
      { label: 'Births minus deaths', value: '+10,361', year: '2025', confidence: 'official', note: '55,401 births and 45,040 deaths. Norway still has a natural increase, but fertility is low (1.45 children a woman in 2024, World Bank).', source: SSB_POP },
      { label: 'Net migration', value: '+22,324', year: '2025', confidence: 'official', note: '55,243 people arrived and 32,919 left. Population rose by 33,060 in 2025, two thirds of it from migration.', source: SSB_POP },
      { label: 'Median age', value: '40.8 years', year: '2025', confidence: 'official', note: 'Half the people are older. Men 40.2, women 41.5.', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: WB_AGE,
        note: 'World Bank estimates: under 15 are 15.9%, 65+ are 19.1%, and ages 15–64 make up the rest.',
        segments: [
          { label: 'Under 15', value: 15.9, color: '#7da64a' },
          { label: '15–64', value: 65.0, color: '#c98b3a' },
          { label: '65+', value: 19.1, color: '#8c3b2e' },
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
      {
        label: 'Minimum wage', value: 'None by law', year: '2026', confidence: 'official',
        note: 'Norway has no statutory minimum wage. Pay floors are set by collective agreements, and the state declares some of them binding for whole sectors (construction, cleaning, fishing industry, shipyards, transport and others). Most workers are covered by union agreements.',
        source: { name: 'Wikipedia: List of countries by minimum wage', url: 'https://en.wikipedia.org/wiki/List_of_countries_by_minimum_wage' },
      },
      { label: 'Monthly pay', value: '€5,284', year: '2025', confidence: 'official', note: 'Average gross monthly earnings, full-time equivalent, all sectors: NOK 62,070 at 11.747 kroner per euro, up 4.5% on 2024 (NOK 59,370). Before tax.', source: SSB_PAY },
      { label: 'At risk of poverty', value: '11.3%', year: '2025', confidence: 'official', note: 'People below 60% of median income after transfers (Eurostat). 11.6% in 2024.', source: EUROSTAT_POVERTY_2025 },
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
      'Norway counts immigration by country of birth and background, not by ethnicity. The Sámi, the Arctic Indigenous people of the north, number around 60,000 (Factbook), and Kvens and Roma are other recognised national minorities. SSB counted 987,120 immigrants and 238,507 people born in Norway to immigrant parents on 1 January 2026. The bar and the five groups below use Eurostat’s citizenship figures.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 4,948,711 Norwegian citizens, 360,805 from other EU countries, and 284,824 from outside the EU (including stateless people).',
        segments: [
          { label: 'Norwegian', value: 88.5, color: '#2f6b5a' },
          { label: 'Other EU', value: 6.4, color: '#d9b23d' },
          { label: 'Non-EU', value: 5.1, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2026',
        confidence: 'estimate',
        pie: true,
        source: WIKI_DEMO,
        note: 'Membership of registered faith and life-stance communities (Wikipedia, from SSB figures, 2026): Church of Norway 60.9%, other Christian 7.0%, Muslim 3.6%, humanist 2.8%, Buddhist 0.4%, Hindu 0.3%. People outside any community or unknown are 24.9%. Membership is not belief; many members rarely attend. Rounded shares sum to under 100% because of small groups.',
        segments: [
          { label: 'Church of Norway', value: 60.9, color: RELIGION_COLORS.protestant, icon: 'protestant' },
          { label: 'Other Christian', value: 7.0, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Muslim', value: 3.6, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other religions & humanist', value: 3.6, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No community / unknown', value: 24.9, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '646,000 (11.5%)', year: '2025', confidence: 'official', note: '645,575 people without Norwegian citizenship on 1 January 2025.', source: EUROSTAT_CITIZENSHIP_2025 },
      { label: 'Born abroad', value: '1.05 M (18.7%)', year: '2025', confidence: 'official', note: '1,045,785 people born outside Norway on 1 January 2025, 382,310 of them in EU countries.', source: EUROSTAT_BIRTH_2025 },
      { label: 'Largest foreign group', value: 'Polish, 111,063', year: '2025', confidence: 'official', note: 'Polish citizens on 1 January 2025, ahead of Ukrainians (80,336) and Lithuanians (48,895).', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Poland', detail: '111,063 citizens (Eurostat, 2025)' },
      { name: 'Ukraine', detail: '80,336 citizens (Eurostat, 2025)' },
      { name: 'Lithuania', detail: '48,895 citizens (Eurostat, 2025)' },
      { name: 'Sweden', detail: '34,574 citizens (Eurostat, 2025)' },
      { name: 'Germany', detail: '26,442 citizens (Eurostat, 2025)' },
    ],
  },
];
