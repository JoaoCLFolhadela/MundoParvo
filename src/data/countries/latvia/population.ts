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
const CSB_WAGES_2025: Source = {
  name: 'Central Statistical Bureau of Latvia: wages and salaries in 2025',
  url: 'https://stat.gov.lv/en/statistics-themes/labour-market/wages-and-salaries/press-releases/26599-wages-and-salaries-4th',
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
  name: 'CIA World Factbook (final edition, Jan 2026): Latvia, religions (2017 estimate)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/lg.json',
};

const RELIGION_COLORS = {
  protestant: '#4f6b7a', catholic: '#7a2e3a', orthodox: '#a8a27a',
  other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'World Bank mid-year figure. Eurostat counts 1,860,565 on 1 January 2025. Latvia has lost about a fifth of its people since 1990.' },
      { label: 'Births minus deaths', value: '−14,178', year: '2025', confidence: 'official', note: '11,931 births and 26,109 deaths: more than two deaths for every birth, one of the widest gaps in the EU.', source: EUROSTAT_DEMO_2025 },
      { label: 'Net migration', value: '−1,291', year: '2025', confidence: 'official', note: 'Net migration including statistical adjustment (Eurostat). Total population fell by 15,469, almost all of it from deaths exceeding births.', source: EUROSTAT_DEMO_2025 },
      { label: 'Median age', value: '44.4 years', year: '2025', confidence: 'official', note: 'Half the people are older. Women 48.2, men 40.9.', source: EUROSTAT_AGE_2025 },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE_2025,
        note: 'On 1 January 2025. Ages 15–64 are what is left after under-15s (15.1%) and 65+ (21.9%).',
        segments: [
          { label: 'Under 15', value: 15.1, color: '#7da64a' },
          { label: '15–64', value: 63.0, color: '#c98b3a' },
          { label: '65+', value: 21.9, color: '#8c3b2e' },
        ],
      },
    ],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      { ...shared['Human Development Index'] },
      { ...shared['Life expectancy'], note: 'Among the lowest in the EU, mainly because of high deaths from heart disease, accidents and alcohol among men.' },
      { label: 'Minimum wage', value: '€780 / month', year: '2026', confidence: 'official', note: 'Gross national monthly minimum for a full-time worker (Eurostat, first half of 2026).', source: EUROSTAT_MIN_WAGE },
      { label: 'Monthly pay', value: '€1,815', year: '2025', confidence: 'official', note: 'Average gross monthly wage in full-time units, up 7.7% on 2024. The median is €1,462, so most people earn less than the average.', source: CSB_WAGES_2025 },
      { label: 'At risk of poverty', value: '22.0%', year: '2025', confidence: 'official', note: 'About 404,000 people below 60% of median income, among the highest in the EU. Counting social exclusion and material deprivation too, 24.7% are at risk (AROPE).', source: EUROSTAT_POVERTY_2025 },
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
      'Latvia counts citizens, and has a special group: about 166,000 "recognised non-citizens", mostly Russian speakers who settled in Soviet times and did not get citizenship in 1991. They can live and work in Latvia, but cannot vote. By ethnicity (2021), Latvians are 62.7%, Russians 24.5%, Belarusians 3.1%, Ukrainians 2.2% and Poles 2%.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 1,630,884 Latvian, 165,895 recognised non-citizens, 59,734 other non-EU, 3,937 other EU, 115 stateless.',
        segments: [
          { label: 'Latvian', value: 87.7, color: '#8c3b2e' },
          { label: 'Recognised non-citizens', value: 8.9, color: '#c98b3a' },
          { label: 'Other non-EU', value: 3.2, color: '#a8a27a' },
          { label: 'Other EU & stateless', value: 0.2, color: '#d9b23d' },
        ],
      },
      {
        title: 'Religion',
        year: '2017',
        confidence: 'estimate',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: 'CIA Factbook estimate for 2017: Lutheran 36.2%, Roman Catholic 19.5%, Orthodox 19.1%, other Christian 1.6%, other 0.1%, unspecified or none 23.5%. Lutherans are in the north and west, Catholics in Latgale, Orthodox mostly among Russian speakers. Latvia is one of Europe’s least religious countries in practice.',
        segments: [
          { label: 'Lutheran', value: 36.2, color: RELIGION_COLORS.protestant, icon: 'protestant' },
          { label: 'Catholic', value: 19.5, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Orthodox', value: 19.1, color: RELIGION_COLORS.orthodox, icon: 'christian' },
          { label: 'Other religions', value: 1.7, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'None or unspecified', value: 23.5, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '230 k (12.3%)', year: '2025', confidence: 'official', note: '229,681 people without Latvian citizenship on 1 January 2025 (1,860,565 minus 1,630,884). 165,895 of them are Latvia’s own recognised non-citizens; the rest are foreign nationals (63,786, or 3.4%).', source: EUROSTAT_CITIZENSHIP_2025 },
      { label: 'Born abroad', value: '216 k (11.6%)', year: '2025', confidence: 'official', note: '215,606 people were born outside Latvia: 21,182 in another EU country, 194,424 elsewhere (92,834 in Russia, 43,028 in Ukraine, 34,163 in Belarus). Many hold Latvian citizenship.', source: EUROSTAT_BIRTH_2025 },
      { label: 'Largest foreign group', value: 'Russians, 31,059', year: '2025', confidence: 'official', note: 'Russian citizens, 1.7% of residents, ahead of Ukrainians. Recognised non-citizens (165,895) are a larger group but are long-term residents rather than foreigners. 2026 laws restrict new residence permits for Russians and Belarusians.', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Recognised non-citizens', detail: '165,895 residents (Eurostat, 2025)' },
      { name: 'Russia', detail: '31,059 residents (Eurostat, 2025)' },
      { name: 'Ukraine', detail: '21,056 residents (Eurostat, 2025)' },
      { name: 'Lithuania', detail: '2,294 residents (Eurostat, 2025)' },
      { name: 'Belarus', detail: '1,803 residents (Eurostat, 2025)' },
    ],
  },
];
