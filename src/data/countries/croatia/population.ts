import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const EUROSTAT_PERMITS_2025: Source = {
  name: 'Eurostat, valid residence permits by citizenship (migr_resvalid), 31 December 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_resvalid/default/table',
};
const FACTBOOK_RELIGION: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Croatia, religions (2021 census)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/hr.json',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', protestant: '#4f6b7a', christian: '#a8a27a',
  muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      shared['Population'],
      { ...shared['Births minus deaths'], note: '32,479 births and 50,007 deaths: deaths have outnumbered births every year since 1991.' },
      { ...shared['Net migration'], note: 'Foreign workers, mostly from Asia and the Balkans, now outweigh emigration to Germany and Ireland, so the population grew by 1,652.' },
      { ...shared['Median age'], note: 'Half the people are older: one of the oldest populations in the EU.' },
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
      { ...shared['Minimum wage'], note: 'Gross national minimum for a full-time worker, paid in 12 months (Eurostat).' },
      { label: 'Monthly pay', value: '€2,244', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €26,933 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      { ...shared['At risk of poverty'], note: 'People below 60% of median income. Counting social exclusion and material deprivation too, 20.7% are at risk (AROPE).' },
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
      'Croatia is overwhelmingly Croat: the 2021 census counted 91.6% Croats and 3.2% Serbs, the largest minority. The bar and counts use citizenship and country of birth (Eurostat), which every EU country reports the same way. Foreign workers for tourism, building and care have swelled the foreign population in recent years.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 3,720,379 Croatian, 23,448 other EU, 129,750 non-EU, the rest stateless or unknown.',
        segments: [
          { label: 'Croatian', value: 96.0, color: '#2f6b5a' },
          { label: 'Other EU', value: 0.6, color: '#d9b23d' },
          { label: 'Non-EU', value: 3.3, color: '#a8a27a' },
          { label: 'Stateless & unknown', value: 0.1, color: '#c9b99a' },
        ],
      },
      {
        title: 'Religion',
        year: '2021',
        confidence: 'official',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: 'Census of 2021 as given in the CIA Factbook: Orthodox 3.3%, Protestant 0.3% and other Christian 4.8% are shown together. Agnostic 1.7% and none 4.7% are combined; 3.9% did not state a religion and sit under other.',
        segments: [
          { label: 'Catholic', value: 79.0, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Orthodox & other Christian', value: 8.4, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Muslim', value: 1.3, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other & unstated', value: 5.0, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 6.4, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '153,756 (4.0%)', year: '2025', confidence: 'official', note: 'People without Croatian citizenship on 1 January 2025, including 558 stateless. Naturalised citizens are not counted.', source: EUROSTAT_CITIZENSHIP_2025 },
      { ...shared['Born abroad'], note: '66,952 were born in another EU country and 479,670 elsewhere, many of them ethnic Croats born in Bosnia and Herzegovina or Serbia, and returnees. Most hold Croatian citizenship.' },
      { label: 'Largest foreign group', value: 'Bosnia & Herzegovina, 31,740', year: '2025', confidence: 'official', note: 'Valid residence permits held by citizens of Bosnia and Herzegovina, 31 December 2025. Eurostat’s population tables give no country breakdown for Croatia, so the five groups are non-EU permit holders (total 135,075, which counts permits not residents); EU citizens, 23,448 in all, are too few to rank.', source: EUROSTAT_PERMITS_2025 },
    ],
    items: [
      { name: 'Bosnia and Herzegovina', detail: '31,740 residence permits (Eurostat, end 2025)' },
      { name: 'Nepal', detail: '22,156 residence permits (Eurostat, end 2025)' },
      { name: 'Serbia', detail: '13,569 residence permits (Eurostat, end 2025)' },
      { name: 'Philippines', detail: '13,235 residence permits (Eurostat, end 2025)' },
      { name: 'India', detail: '10,804 residence permits (Eurostat, end 2025)' },
    ],
  },
];
