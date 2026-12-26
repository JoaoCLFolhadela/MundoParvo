import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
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
      shared['Population'],
      { ...shared['Births minus deaths'], note: 'More deaths than births every year since the 1990s.' },
      { ...shared['Net migration'], note: 'More people left than arrived.' },
      { ...shared['Median age'], note: 'Half the people are older.' },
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
      { ...shared['Minimum wage'], note: 'Gross national minimum wage for a full-time worker, in force since 1 April 2026.' },
      { label: 'Monthly pay', value: '€2,318', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €27,821 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      { ...shared['At risk of poverty'], note: 'About 263,000 people (Eurostat) live below 60% of median income. Among the highest rates in the EU, especially for older people living alone.' },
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
      { ...shared['Born abroad'], note: '243,255 people were born outside Estonia: 26,036 in another EU country, 217,219 elsewhere, mostly in the former USSR. Many hold Estonian citizenship.' },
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
