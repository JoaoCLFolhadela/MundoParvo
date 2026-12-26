import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, population by citizenship (migr_pop1ctz), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const FACTBOOK_RELIGION: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Lithuania, religions (2021 census)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/lh.json',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', christian: '#a8a27a',
  other: '#c98b3a', none: '#c9b99a', unknown: '#8f8a7c',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'The population has fallen since 1990, mostly through emigration.' },
      { ...shared['Births minus deaths'], note: 'About two deaths for every birth. Migration only partly offsets the fall.' },
      { ...shared['Net migration'], note: 'Arrivals from Ukraine and Belarus have more than made up for continuing emigration. Total population still fell by 3,072.' },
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
      { ...shared['Minimum wage'], note: 'Gross monthly minimum for a full-time worker, set by the government after talks with unions and employers (Eurostat, first half of 2026).' },
      { label: 'Monthly pay', value: '€2,681', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €32,170 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      { ...shared['At risk of poverty'], note: 'About 650,000 people below 60% of median income, one of the highest rates in the EU. Counting social exclusion and material deprivation too, 26.3% are at risk (AROPE). Older people are hit hardest.' },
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
      'Lithuania is the most homogeneous of the Baltic states: 84.6% Lithuanian by ethnicity at the 2021 census, with Polish (6.5%) and Russian (5.0%) minorities. The bar and counts below use citizenship and country of birth (Eurostat), which every EU country reports the same way. Since 2022 war refugees and workers from Ukraine and Belarus have become the largest foreign groups.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 2,740,912 Lithuanian, 3,662 other EU, 144,294 non-EU, the rest stateless or unknown.',
        segments: [
          { label: 'Lithuanian', value: 94.8, color: '#2f6b5a' },
          { label: 'Other EU', value: 0.1, color: '#d9b23d' },
          { label: 'Non-EU', value: 5.0, color: '#a8a27a' },
          { label: 'Stateless & unknown', value: 0.1, color: '#c9b99a' },
        ],
      },
      {
        title: 'Religion',
        year: '2021',
        confidence: 'official',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: '2021 census, as reported by the CIA Factbook: Russian Orthodox 3.7%, Old Believer 0.6%, Evangelical Lutheran 0.6% and Evangelical Reformed 0.2% are shown together as other Christian. "Other" includes Sunni Muslim, Jewish, Greek Catholic and Karaite. 13.7% did not state a religion.',
        segments: [
          { label: 'Catholic', value: 74.2, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Other Christian', value: 5.1, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Other religions', value: 0.9, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 6.1, color: RELIGION_COLORS.none, icon: 'none' },
          { label: 'Not stated', value: 13.7, color: RELIGION_COLORS.unknown, icon: 'other' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '150,000 (5.2%)', year: '2025', confidence: 'official', note: '149,752 people without Lithuanian citizenship on 1 January 2025 (2,890,664 minus 2,740,912), including stateless people. Naturalised citizens are not counted.', source: EUROSTAT_CITIZENSHIP_2025 },
      { ...shared['Born abroad'], note: '280,950 people were born outside Lithuania: 20,764 in another EU country, 260,186 elsewhere (mostly former Soviet republics). Many hold Lithuanian citizenship.' },
      { label: 'Largest foreign group', value: 'Ukrainians, 54,741', year: '2025', confidence: 'official', note: 'Ukrainian citizens, 1.9% of residents, mostly arrivals since 2022. Belarusians follow with 37,286, many of them political exiles and workers.', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Ukraine', detail: '54,741 residents (Eurostat, 2025)' },
      { name: 'Belarus', detail: '37,286 residents (Eurostat, 2025)' },
      { name: 'Russia', detail: '10,508 residents (Eurostat, 2025)' },
      { name: 'Uzbekistan', detail: '7,200 residents (Eurostat, 2025)' },
      { name: 'Tajikistan', detail: '5,452 residents (Eurostat, 2025)' },
    ],
  },
];
