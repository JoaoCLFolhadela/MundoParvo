import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const SSB_POP: Source = {
  name: 'Statistics Norway (SSB), population 1 January 2026 and population change in 2025',
  url: 'https://www.ssb.no/en/befolkning/folketall/statistikk/befolkning',
};
const SSB_IMM: Source = {
  name: 'Statistics Norway (SSB), immigrants and Norwegian-born to immigrant parents, 1 January 2026',
  url: 'https://www.ssb.no/en/innvandring-og-innvandrere/faktaside/innvandring',
};
const WB_AGE: Source = {
  name: 'World Bank (SP.POP.65UP.TO.ZS, SP.POP.0014.TO.ZS), 2025',
  url: 'https://data.worldbank.org/indicator/SP.POP.65UP.TO.ZS',
};
const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Norway',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/no.json',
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
      { label: 'Median age', value: '41 years', year: '2025', confidence: 'estimate', note: 'Half the people are older. Men 40.1, women 41.5. Estimate from the CIA Factbook; Statistics Norway’s own figure was not retrieved.', source: FACTBOOK },
      { label: '65+', value: '19.1%', year: '2025', confidence: 'official', note: 'About 1.07 million people (19.1% of 5.61 million).', source: WB_AGE },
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
      { label: 'At risk of poverty', value: '12.2%', year: '2021', confidence: 'official', note: 'Share of people with income below the national poverty line (CIA Factbook, 2021). The latest official EU-SILC reading was not retrieved, so this is older than the other rows.', source: FACTBOOK },
    ],
  },
  {
    title: 'Peoples',
    intro:
      'Norway counts immigration by country of birth and background, not by ethnicity. The Sámi, the Arctic Indigenous people of the north, number around 60,000 (Factbook), and Kvens and Roma are other recognised national minorities. The bar and the five groups below follow SSB’s background categories; a citizenship split was not available.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2026',
        confidence: 'computed',
        source: SSB_IMM,
        note: 'Not citizenship: SSB’s background split on 1 January 2026. Immigrants (born abroad to foreign-born parents): 987,120. Norwegian-born to immigrant parents: 238,507. The rest were born in Norway with at least one parent born in Norway. Many immigrants hold Norwegian citizenship; 35,021 were naturalised in 2025.',
        segments: [
          { label: 'No immigrant background', value: 78.3, color: '#2f6b5a' },
          { label: 'Immigrants', value: 17.5, color: '#d9b23d' },
          { label: 'Born in Norway to immigrants', value: 4.2, color: '#a8a27a' },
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
      { label: 'Foreign residents', value: '1.23 M (21.8%)', year: '2026', confidence: 'computed', note: 'Immigrants (987,120) plus Norwegian-born to immigrant parents (238,507). This is immigrant background, not foreign citizenship: the count of people without Norwegian citizenship was not retrieved, and many of these hold Norwegian passports.', source: SSB_IMM },
      { label: 'Born abroad', value: '987,120 (17.5%)', year: '2026', confidence: 'official', note: 'Immigrants on 1 January 2026, up 2.3% in a year. The rise since 2022 owes much to Ukrainians who fled the war.', source: SSB_IMM },
      { label: 'Largest foreign group', value: 'Poland, 129,772', year: '2026', confidence: 'official', note: 'Immigrants born in Poland, 2.3% of residents, ahead of Ukraine (88,235) and Lithuania (51,467). Many came after Poland joined the EU in 2004 to work in construction and farming.', source: WIKI_DEMO },
    ],
    items: [
      { name: 'Poland', detail: '129,772 immigrants (SSB, 2026)' },
      { name: 'Ukraine', detail: '88,235 immigrants (SSB, 2026)' },
      { name: 'Lithuania', detail: '51,467 immigrants (SSB, 2026)' },
      { name: 'Syria', detail: '50,668 immigrants (SSB, 2026)' },
      { name: 'Somalia', detail: '44,744 immigrants (SSB, 2026)' },
    ],
  },
];
