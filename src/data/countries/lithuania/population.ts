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
  name: 'Eurostat, minimum wages (earn_mw_cur), first half of 2026',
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
      { ...shared['Population'], note: 'World Bank mid-year figure. Eurostat counts 2,890,664 on 1 January 2025. The population has fallen from 3.5 million in 1990, mostly through emigration.' },
      { label: 'Births minus deaths', value: '−19,849', year: '2025', confidence: 'official', note: '17,642 births and 37,491 deaths: about two deaths for every birth. Migration only partly offsets the fall.', source: EUROSTAT_DEMO_2025 },
      { label: 'Net migration', value: '+16,777', year: '2025', confidence: 'official', note: 'Net migration including statistical adjustment (Eurostat). Total population fell by 3,072. Arrivals from Ukraine and Belarus have more than made up for continuing emigration.', source: EUROSTAT_DEMO_2025 },
      { label: 'Median age', value: '44.3 years', year: '2025', confidence: 'official', note: 'Half the people are older.', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE_2025,
        note: 'On 1 January 2025. Ages 15–64 are what is left after under-15s (14.1%) and 65+ (20.9%).',
        segments: [
          { label: 'Under 15', value: 14.1, color: '#7da64a' },
          { label: '15–64', value: 65.0, color: '#c98b3a' },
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
      { label: 'Minimum wage', value: '€1,153 / month', year: '2026', confidence: 'official', note: 'Gross monthly minimum for a full-time worker, set by the government after talks with unions and employers (Eurostat, first half of 2026).', source: EUROSTAT_MIN_WAGE },
      { label: 'Monthly pay', value: '€1,676', year: '2022', confidence: 'official', note: 'Mean gross monthly earnings of employees in firms with 10+ staff (Eurostat structure of earnings survey; the 2022 edition is the latest). Pay has risen strongly since; the median in 2022 was €1,393.', source: EUROSTAT_PAY_2022 },
      { label: 'At risk of poverty', value: '22.6%', year: '2025', confidence: 'official', note: 'About 650,000 people below 60% of median income, one of the highest rates in the EU. Counting social exclusion and material deprivation too, 26.3% are at risk (AROPE). Older people are hit hardest.', source: EUROSTAT_POVERTY_2025 },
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
      { label: 'Born abroad', value: '281,000 (9.7%)', year: '2025', confidence: 'official', note: '280,950 people were born outside Lithuania: 20,764 in another EU country, 260,186 elsewhere (mostly former Soviet republics). Many hold Lithuanian citizenship.', source: EUROSTAT_BIRTH_2025 },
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
