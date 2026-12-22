import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const BE_MIN_WAGE: Source = {
  name: 'FPS Employment (Belgium): guaranteed average minimum monthly income from 1 July 2026',
  url: 'https://employment.belgium.be/en/themes/international/posting/working-conditions-be-respected-case-posting-belgium/remuneration',
};
const EUROSTAT_DEMO_2025: Source = {
  name: 'Eurostat, population change (demo_gind), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_gind/default/table',
};
const EUROSTAT_AGE_2025: Source = {
  name: 'Eurostat, population structure indicators (demo_pjanind), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_pjanind/default/table',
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
const FACTBOOK_RELIGION: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Belgium, religions',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/be.json',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', protestant: '#4f6b7a', christian: '#a8a27a',
  muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'World Bank mid-year figure. Eurostat counts 11,883,495 on 1 January 2025 and 11,955,308 on 1 January 2026.' },
      { label: 'Births minus deaths', value: '−3,889', year: '2025', confidence: 'official', note: '109,095 births and 112,984 deaths: the first natural decrease in decades. Population growth comes from migration.', source: EUROSTAT_DEMO_2025 },
      { label: 'Net migration', value: '+75,702', year: '2025', confidence: 'official', note: 'Net migration including statistical adjustment (Eurostat). Total population rose by 71,813.', source: EUROSTAT_DEMO_2025 },
      { label: 'Median age', value: '42.1 years', year: '2025', confidence: 'official', note: 'Half the people are older. Women 43.1, men 41.0.', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE_2025,
        note: 'On 1 January 2025. Ages 15–64 are what is left after under-15s (16.1%) and 65+ (20.2%).',
        segments: [
          { label: 'Under 15', value: 16.1, color: '#7da64a' },
          { label: '15–64', value: 63.7, color: '#c98b3a' },
          { label: '65+', value: 20.2, color: '#8c3b2e' },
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
      { label: 'Minimum wage', value: '€2,234 / month', year: '2026', confidence: 'official', note: 'Gross national minimum income for a full-time adult worker from 1 July 2026 (€2,233.61), set by collective agreement.', source: BE_MIN_WAGE },
      { label: 'Monthly pay', value: '€4,140', year: '2022', confidence: 'official', note: 'Mean gross monthly earnings of full-time employees (Eurostat structure of earnings survey; the 2022 edition is the latest). A private Jobat survey puts 2026 pay at €4,471, but it is not an official count.', source: EUROSTAT_PAY_2022 },
      { label: 'At risk of poverty', value: '10.9%', year: '2025', confidence: 'official', note: 'About 1.27 million people below 60% of median income. Counting social exclusion and material deprivation too, 16.5% are at risk (AROPE).', source: EUROSTAT_POVERTY_2025 },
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
      'Belgium does not record ethnicity or mother tongue. The bar and counts use citizenship and country of birth (Eurostat), which every EU country reports the same way. The main divide is linguistic: Dutch-speaking Flanders in the north, French-speaking Wallonia in the south, bilingual Brussels, and a small German-speaking community in the east.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 10,193,392 Belgian, 1,006,037 other EU, 662,127 non-EU, the rest stateless or unknown.',
        segments: [
          { label: 'Belgian', value: 85.8, color: '#2f6b5a' },
          { label: 'Other EU', value: 8.5, color: '#d9b23d' },
          { label: 'Non-EU', value: 5.6, color: '#a8a27a' },
          { label: 'Stateless & unknown', value: 0.1, color: '#c9b99a' },
        ],
      },
      {
        title: 'Religion',
        year: '2018',
        confidence: 'estimate',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: 'CIA Factbook estimate for 2018: Protestant 2.3% and other Christian 2.8% are shown together. Belgium does not ask about religion in the census. Pew Research (2020) gives Christian 51%, Muslim 6.8%, unaffiliated 39%, so the Catholic share is probably lower than shown.',
        segments: [
          { label: 'Catholic', value: 57.1, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Other Christian', value: 5.1, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Muslim', value: 6.8, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other religions', value: 1.7, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 29.3, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '1.67 M (14.0%)', year: '2025', confidence: 'official', note: '1,668,807 citizens of other countries and stateless people on 1 January 2025. Naturalised Belgians and 21,296 of unknown nationality are not counted.', source: EUROSTAT_CITIZENSHIP_2025 },
      { label: 'Born abroad', value: '2.40 M (20.2%)', year: '2025', confidence: 'official', note: '2,399,622 people were born outside Belgium: 959,986 in another EU country, 1,439,636 elsewhere. Many hold Belgian citizenship.', source: EUROSTAT_BIRTH_2025 },
      { label: 'Largest foreign group', value: 'French, 182,417', year: '2025', confidence: 'official', note: 'French citizens, 1.5% of residents, ahead of Dutch and Italians. Moroccans (81,646) rank sixth among foreign citizens but are the largest group by birth outside the EU (248,950 born in Morocco).', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'France', detail: '182,417 residents (Eurostat, 2025)' },
      { name: 'Netherlands', detail: '169,458 residents (Eurostat, 2025)' },
      { name: 'Italy', detail: '150,930 residents (Eurostat, 2025)' },
      { name: 'Romania', detail: '130,007 residents (Eurostat, 2025)' },
      { name: 'Spain', detail: '83,184 residents (Eurostat, 2025)' },
    ],
  },
];
