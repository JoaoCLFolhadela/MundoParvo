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
  name: 'CIA World Factbook (final edition, Jan 2026): Spain, religions',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/sp.json',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', christian: '#a8a27a',
  muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'World Bank mid-year figure. Eurostat counts 49,128,297 on 1 January 2025.' },
      { label: 'Births minus deaths', value: '−121,094', year: '2025', confidence: 'official', note: '321,442 births and 442,536 deaths: deaths have exceeded births in most years since 2015. Population growth comes entirely from immigration.', source: EUROSTAT_DEMO_2025 },
      { label: 'Net migration', value: '+582,896', year: '2025', confidence: 'official', note: 'Net migration including statistical adjustment (Eurostat), among the highest in the EU in absolute terms. Total population rose by 461,802.', source: EUROSTAT_DEMO_2025 },
      { label: 'Median age', value: '45.8 years', year: '2025', confidence: 'official', note: 'Half the people are older. Women 47.0, men 44.6. The Factbook estimates 47.2.', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE_2025,
        note: 'On 1 January 2025. Ages 15–64 are what is left after under-15s (12.9%) and 65+ (20.7%).',
        segments: [
          { label: 'Under 15', value: 12.9, color: '#7da64a' },
          { label: '15–64', value: 66.4, color: '#c98b3a' },
          { label: '65+', value: 20.7, color: '#8c3b2e' },
        ],
      },
    ],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      { ...shared['Human Development Index'] },
      { ...shared['Life expectancy'], note: 'Among the longest in the world, with the Mediterranean diet and a strong public health system often credited.' },
      { label: 'Minimum wage', value: '€1,425 / month', year: '2026', confidence: 'official', note: 'Eurostat converts the statutory minimum (SMI) of €1,221 paid in 14 instalments into 12 months. Gross, full-time adult.', source: EUROSTAT_MIN_WAGE },
      { label: 'Monthly pay', value: '€2,371', year: '2022', confidence: 'official', note: 'Mean gross monthly earnings of full-time employees in industry, construction and market services (Eurostat structure of earnings survey; the 2022 edition is the latest).', source: EUROSTAT_PAY_2022 },
      { label: 'At risk of poverty', value: '19.5%', year: '2025', confidence: 'official', note: 'Share of people below 60% of median income, among the highest in the EU. Counting social exclusion and material deprivation too, 25.7% are at risk (AROPE).', source: EUROSTAT_POVERTY_2025 },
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
      'Spain does not record ethnicity. The bar and counts use citizenship and country of birth (Eurostat), which every EU country reports the same way. The main divide is regional and linguistic: Castilian Spanish is spoken everywhere, while Catalan, Galician and Basque are co-official in their regions. The largest immigrant groups come from Morocco and Latin America.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 42,216,326 Spanish, 1,757,955 other EU, 5,149,235 non-EU, 4,781 stateless.',
        segments: [
          { label: 'Spanish', value: 85.9, color: '#2f6b5a' },
          { label: 'Other EU', value: 3.6, color: '#d9b23d' },
          { label: 'Non-EU', value: 10.5, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2021',
        confidence: 'estimate',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: 'CIA Factbook estimate for 2021: Roman Catholic 58.2%, atheist 16.2%, agnostic 10.8%, non-believer 10.5%, other 2.7%, unspecified 1.7%. Atheist, agnostic and non-believer are shown together as no religion. Muslims are about 2.7% by independent counts but are not listed separately by the Factbook.',
        segments: [
          { label: 'Catholic', value: 58.2, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Other religions', value: 2.7, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 37.5, color: RELIGION_COLORS.none, icon: 'none' },
          { label: 'Unspecified', value: 1.7, color: RELIGION_COLORS.christian, icon: 'christian' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '6.91 M (14.1%)', year: '2025', confidence: 'official', note: '6,911,971 people without Spanish citizenship on 1 January 2025 (49,128,297 minus 42,216,326), including 4,781 stateless. Naturalised Spaniards are not counted, and the country has a large Latin American community with fast-track naturalisation.', source: EUROSTAT_CITIZENSHIP_2025 },
      { label: 'Born abroad', value: '9.46 M (19.3%)', year: '2025', confidence: 'official', note: '9,464,210 people were born outside Spain: 1,601,863 in another EU country, 7,862,347 elsewhere. Many hold Spanish citizenship. Colombia (978,041), Morocco (1,165,955) and Venezuela (692,316) are the largest non-EU birthplaces among those listed.', source: EUROSTAT_BIRTH_2025 },
      { label: 'Largest foreign group', value: 'Moroccans, 968,999', year: '2025', confidence: 'official', note: 'Moroccan citizens, 2.0% of residents, ahead of Colombians and Romanians. Many other Latin Americans hold Spanish citizenship, so by birth Morocco (1.17 M) and Colombia (0.98 M) lead.', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Morocco', detail: '968,999 residents (Eurostat, 2025)' },
      { name: 'Colombia', detail: '676,534 residents (Eurostat, 2025)' },
      { name: 'Romania', detail: '609,270 residents (Eurostat, 2025)' },
      { name: 'Venezuela', detail: '377,809 residents (Eurostat, 2025)' },
      { name: 'Italy', detail: '345,777 residents (Eurostat, 2025)' },
    ],
  },
];
