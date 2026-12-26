import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const FACTBOOK_RELIGION: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Romania, religions (2021 census)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/ro.json',
};

const RELIGION_COLORS = {
  orthodox: '#a8a27a', catholic: '#7a2e3a', protestant: '#4f6b7a',
  other: '#c98b3a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'The population has been falling since 1990, mostly through emigration.' },
      { ...shared['Births minus deaths'], note: 'Deaths now outnumber births almost two to one.' },
      { ...shared['Net migration'], note: 'Returning Romanians and workers from Asia outweigh those who leave. Total population still fell by 1,829.' },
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
      { ...shared['Minimum wage'], note: 'Gross national minimum for a full-time worker, from 1 July 2026. Among the lowest in the EU.' },
      { label: 'Monthly pay', value: '€1,735', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €20,818 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      { ...shared['At risk of poverty'], note: 'About 3.5 million people below 60% of median income. Counting social exclusion and material deprivation too, 27.4% are at risk (AROPE), among the highest shares in the EU.' },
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
      'Romania is overwhelmingly Romanian-speaking and Orthodox, with a Hungarian minority in Transylvania (6% of those who declared an ethnicity in 2021) and a Romani community officially counted at 3.4% but probably larger. The bar and counts below use citizenship and country of birth (Eurostat), which every EU country reports the same way.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 18,674,247 Romanian, 68,774 other EU, 299,603 non-EU, the rest stateless or unknown (527).',
        segments: [
          { label: 'Romanian', value: 98.1, color: '#2f6b5a' },
          { label: 'Other EU', value: 0.4, color: '#d9b23d' },
          { label: 'Non-EU', value: 1.6, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2021',
        confidence: 'official',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: 'Census 2021 as reported by the CIA Factbook: Orthodox 85.3%, Roman Catholic 4.5%, Reformed 3.0% and Pentecostal 2.5% (shown together as Protestant), other 4.7%. Shares are of the 86.1% who answered; 13.9% did not.',
        segments: [
          { label: 'Orthodox', value: 85.3, color: RELIGION_COLORS.orthodox, icon: 'christian' },
          { label: 'Catholic', value: 4.5, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Protestant', value: 5.5, color: RELIGION_COLORS.protestant, icon: 'protestant' },
          { label: 'Other', value: 4.7, color: RELIGION_COLORS.other, icon: 'other' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '369,000 (1.9%)', year: '2025', confidence: 'official', note: '368,670 foreign or stateless residents on 1 January 2025 (Eurostat). Few: Romania is mostly a country of emigration, with several million citizens abroad.', source: EUROSTAT_CITIZENSHIP_2025 },
      { ...shared['Born abroad'], note: '1,171,823 people were born outside Romania: 321,821 in another EU country, 850,002 elsewhere. Many are ethnic Romanians from Moldova or Ukraine, or returning emigrants, and hold Romanian citizenship.' },
      { label: 'Largest foreign group', value: 'Ukrainians, 133,208', year: '2025', confidence: 'official', note: 'Ukrainian citizens, 0.7% of residents, most arrived after the 2022 invasion, many under temporary protection. Nepalis (30,874) and Sri Lankans (19,686) follow, working in hotels, construction and delivery.', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Ukraine', detail: '133,208 residents (Eurostat, 2025)' },
      { name: 'Nepal', detail: '30,874 residents (Eurostat, 2025)' },
      { name: 'Sri Lanka', detail: '19,686 residents (Eurostat, 2025)' },
      { name: 'Türkiye', detail: '15,258 residents (Eurostat, 2025)' },
      { name: 'Italy', detail: '14,461 residents (Eurostat, 2025)' },
    ],
  },
];
