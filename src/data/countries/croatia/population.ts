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
      { ...shared['Population'], note: 'World Bank mid-year figure. Eurostat counts 3,874,350 on 1 January 2025. The Factbook’s 4.07 million is a modelled estimate; the 2021 census found 3.87 million.' },
      { label: 'Births minus deaths', value: '−17,528', year: '2025', confidence: 'official', note: '32,479 births and 50,007 deaths: deaths have outnumbered births every year since 1991.', source: EUROSTAT_DEMO_2025 },
      { label: 'Net migration', value: '+19,180', year: '2025', confidence: 'official', note: 'Net migration including statistical adjustment (Eurostat). Foreign workers, mostly from Asia and the Balkans, now outweigh emigration to Germany and Ireland, so the population grew by 1,652.', source: EUROSTAT_DEMO_2025 },
      { label: 'Median age', value: '45.5 years', year: '2025', confidence: 'official', note: 'Half the people are older: one of the oldest populations in the EU.', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE_2025,
        note: 'On 1 January 2025. Ages 15–64 are what is left after under-15s (13.8%) and 65+ (23.3%).',
        segments: [
          { label: 'Under 15', value: 13.8, color: '#7da64a' },
          { label: '15–64', value: 62.9, color: '#c98b3a' },
          { label: '65+', value: 23.3, color: '#8c3b2e' },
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
      { label: 'Minimum wage', value: '€1,050 / month', year: '2026', confidence: 'official', note: 'Gross national minimum for a full-time worker, paid in 12 months (Eurostat).', source: EUROSTAT_MIN_WAGE },
      { label: 'Monthly pay', value: '€1,400', year: '2022', confidence: 'official', note: 'Mean gross monthly earnings of full-time employees (Eurostat structure of earnings survey; 2022 is the latest edition and is out of date: wages have risen fast since, so current pay is clearly higher).', source: EUROSTAT_PAY_2022 },
      { label: 'At risk of poverty', value: '19.5%', year: '2025', confidence: 'official', note: 'People below 60% of median income. Counting social exclusion and material deprivation too, 20.7% are at risk (AROPE).', source: EUROSTAT_POVERTY_2025 },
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
      { label: 'Born abroad', value: '546,622 (14.1%)', year: '2025', confidence: 'official', note: '66,952 were born in another EU country and 479,670 elsewhere, many of them ethnic Croats born in Bosnia and Herzegovina or Serbia, and returnees. Most hold Croatian citizenship.', source: EUROSTAT_BIRTH_2025 },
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
