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
  name: 'CIA World Factbook (final edition, Jan 2026): Estonia, religions (2021 census)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/en.json',
};

const RELIGION_COLORS = {
  orthodox: '#a8a27a', lutheran: '#4f6b7a', protestant: '#7a2e3a',
  other: '#c98b3a', none: '#c9b99a', unspecified: '#e3dccb',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'World Bank mid-year figure. Eurostat counts 1,369,995 on 1 January 2025.' },
      { label: 'Births minus deaths', value: '−6,448', year: '2025', confidence: 'official', note: 'More deaths than births every year since the 1990s. Eurostat natural change figure.', source: EUROSTAT_DEMO_2025 },
      { label: 'Net migration', value: '−2,802', year: '2025', confidence: 'official', note: 'Net migration including statistical adjustment (Eurostat): more people left than arrived in 2025, after a small gain of 1,374 in 2024.', source: EUROSTAT_DEMO_2025 },
      { label: 'Median age', value: '42.9 years', year: '2025', confidence: 'official', note: 'Half the people are older.', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE_2025,
        note: 'On 1 January 2025. Ages 15–64 are what is left after under-15s (15.6%) and 65+ (20.9%: 15.1% aged 65–79 and 5.8% aged 80 or more).',
        segments: [
          { label: 'Under 15', value: 15.6, color: '#7da64a' },
          { label: '15–64', value: 63.5, color: '#c98b3a' },
          { label: '65+', value: 20.9, color: '#8c3b2e' },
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
      { label: 'Minimum wage', value: '€946 / month', year: '2026', confidence: 'official', note: 'Gross national minimum wage for a full-time worker, raised from €886 on 1 April 2026.', source: EUROSTAT_MIN_WAGE },
      { label: 'Monthly pay', value: '€1,824', year: '2022', confidence: 'official', note: 'Mean gross monthly earnings of full-time employees (Eurostat structure of earnings survey; the 2022 edition is the latest). Wages have risen strongly since 2022.', source: EUROSTAT_PAY_2022 },
      { label: 'At risk of poverty', value: '19.5%', year: '2025', confidence: 'official', note: 'About 263,000 people (Eurostat) live below 60% of median income. Among the highest rates in the EU, especially for older people living alone.', source: EUROSTAT_POVERTY_2025 },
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
      'The bar and counts use citizenship and country of birth (Eurostat). About a quarter of residents have a Russian-speaking background, a legacy of Soviet-era settlement: 28.5% name Russian as their first language (2021 census). Many people in Estonia hold "undetermined citizenship" (grey passports) and are neither Estonian nor Russian citizens.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 1,123,385 Estonian, 77,001 Russian, 63,792 Ukrainian, 60,166 recognised non-citizens (undetermined citizenship), 22,176 other non-EU, and 23,475 EU or unknown.',
        segments: [
          { label: 'Estonian', value: 82.0, color: '#2f6b5a' },
          { label: 'Russian', value: 5.6, color: '#a8a27a' },
          { label: 'Ukrainian', value: 4.7, color: '#d9b23d' },
          { label: 'Undetermined (non-citizens)', value: 4.4, color: '#9a7f6a' },
          { label: 'Other non-EU', value: 1.6, color: '#c98b3a' },
          { label: 'EU & unknown', value: 1.7, color: '#c9b99a' },
        ],
      },
      {
        title: 'Religion',
        year: '2021',
        confidence: 'estimate',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: '2021 census as given by the CIA Factbook. Estonia is among the least religious countries in the world: 58.4% say they have no religion. Lutheran is the historic church of Estonians, Orthodox that of the Russian-speaking minority and the Setos. Other Protestant 1.5% is shown with Lutheran.',
        segments: [
          { label: 'Orthodox', value: 16.5, color: RELIGION_COLORS.orthodox, icon: 'christian' },
          { label: 'Protestant (mostly Lutheran)', value: 9.2, color: RELIGION_COLORS.lutheran, icon: 'protestant' },
          { label: 'Other religions', value: 3.0, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 58.4, color: RELIGION_COLORS.none, icon: 'none' },
          { label: 'Unspecified', value: 12.9, color: RELIGION_COLORS.unspecified, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '246 k (17.9%)', year: '2025', confidence: 'official', note: '245,825 people without Estonian citizenship on 1 January 2025, of whom 60,166 are Estonia-born or long-settled people of undetermined citizenship. Naturalised Estonians are not counted.', source: EUROSTAT_CITIZENSHIP_2025 },
      { label: 'Born abroad', value: '243 k (17.8%)', year: '2025', confidence: 'official', note: '243,255 people were born outside Estonia: 26,036 in another EU country, 217,219 elsewhere, mostly in the former USSR. Many hold Estonian citizenship.', source: EUROSTAT_BIRTH_2025 },
      { label: 'Largest foreign group', value: 'Russians, 77,001', year: '2025', confidence: 'official', note: 'Russian citizens, 5.6% of residents, ahead of Ukrainians (63,792), most of whom arrived after 2022.', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Russia', detail: '77,001 residents (Eurostat, 2025)' },
      { name: 'Ukraine', detail: '63,792 residents (Eurostat, 2025)' },
      { name: 'Undetermined citizenship', detail: '60,166 recognised non-citizens (Eurostat, 2025)' },
      { name: 'Latvia', detail: '5,442 residents (Eurostat, 2025)' },
      { name: 'Finland', detail: '4,350 residents (Eurostat, 2025)' },
    ],
  },
];
