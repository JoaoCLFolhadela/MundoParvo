import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const CYSTAT: Source = {
  name: 'CYSTAT, Demographic statistics (government-controlled area), as reported by Cyprus Mail (22 May 2026)',
  url: 'https://cyprus-mail.com/2026/05/22/cyprus-population-nears-one-million-after-two-decades-of-growth',
};
const EUROSTAT_FOREIGN: Source = {
  name: 'Eurostat population by citizenship, as reported by Cyprus Mail (16 Feb 2026)',
  url: 'https://cyprus-mail.com/2026/02/16/one-in-four-cyprus-residents-are-foreign-nationals',
};
const EUROSTAT_MIN_WAGE: Source = {
  name: 'Eurostat minimum wages (earn_mw_cur), as reported by Cyprus Mail (30 Jan 2026)',
  url: 'https://cyprus-mail.com/2026/01/30/cyprus-minimum-wage-remains-below-eu-high-earners',
};
const CYSTAT_PAY: Source = {
  name: 'CYSTAT earnings index, Q1 2026, as reported by Greek Reporter (29 Jul 2026)',
  url: 'https://greekreporter.com/2026/07/29/cyprus-average-monthly-salary-2026-q1/',
};
const EUROSTAT_POVERTY: Source = {
  name: 'Eurostat at-risk-of-poverty rate (ilc_li02), as reported by CNA (2026)',
  url: 'https://www.cna.org.cy/en/article/10355943/risk-of-poverty-in-cyprus-at-14-9-in-2025-according-to-eurostat',
};
const PERMITS: Source = {
  name: 'Eurostat residence permits, as reported by Cyprus Mail (18 Dec 2026)',
  url: 'https://cyprus-mail.com/2026/12/18/russians-nepalese-and-brits-are-the-most-residency-permit-holders-on-the-island',
};
const FACTBOOK_RELIGION: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Cyprus, religions',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/cy.json',
};

const RELIGION_COLORS = {
  christian: '#a8a27a', muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

const EUROSTAT_DEMO: Source = {
  name: 'Eurostat, population change (demo_gind), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_gind/default/table',
};
const EUROSTAT_BIRTH: Source = {
  name: 'Eurostat, population by country of birth (migr_pop3ctb), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop3ctb/default/table',
};
const EUROSTAT_AGE: Source = {
  name: 'Eurostat, population structure indicators (demo_pjanind), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_pjanind/default/table',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    intro: 'The ledger describes the Republic of Cyprus. The north (Turkish-occupied, run by the Turkish Republic of Northern Cyprus, which only Turkey recognises) has roughly 400,000 residents by its own counts and is outside these Cystat figures.',
    stats: [
      { ...shared['Population'], note: 'World Bank figure, which counts the whole island, so it is higher than the 996,571 residents Eurostat counts in the government-controlled area on 1 January 2026 (982,966 a year earlier).' },
      { label: 'Births minus deaths', value: '+2,426', year: '2025', confidence: 'official', note: '9,230 births and 6,804 deaths, 2.5 per 1,000 people. Cyprus is one of few EU states where births still exceed deaths, helped by many young foreign residents.', source: EUROSTAT_DEMO },
      { label: 'Net migration', value: '+11,179', year: '2025', confidence: 'official', note: 'Net migration including statistical adjustment (Eurostat). Total population grew by 13,605.', source: EUROSTAT_DEMO },
      { label: 'Median age', value: '41 years', year: '2025', confidence: 'official', note: 'Half the people are older. Below the EU average (about 44).', source: CYSTAT },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE,
        note: 'On 1 January 2025. Ages 15–64 are what is left after under-15s (15.2%) and 65+ (18.3%).',
        segments: [
          { label: 'Under 15', value: 15.2, color: '#7da64a' },
          { label: '15–64', value: 66.5, color: '#c98b3a' },
          { label: '65+', value: 18.3, color: '#8c3b2e' },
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
      { label: 'Minimum wage', value: '€1,088 / month', year: '2026', confidence: 'official', note: 'Statutory gross national minimum wage for a full-time worker, introduced in December 2022. Eurostat lists it mid-table in the EU.', source: EUROSTAT_MIN_WAGE },
      { label: 'Monthly pay', value: '€2,601', year: '2026', confidence: 'official', note: 'Average gross monthly earnings in the first quarter of 2026 (provisional), up 3.7% on a year earlier. About a third of employees earn under €1,500 a month, and foreign workers are over-represented at both ends.', source: CYSTAT_PAY },
      { label: 'At risk of poverty', value: '14.9%', year: '2025', confidence: 'official', note: 'People below 60% of median income. Counting social exclusion and material deprivation, 17.1% are at risk (AROPE), under the EU average. Pensioners fare worst.', source: EUROSTAT_POVERTY },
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
      'Cyprus’s old split is between Greek Cypriots (about four fifths in the south) and Turkish Cypriots, most of whom now live in the north. Since 2004 the government-controlled area has changed: roughly a quarter of residents are foreign nationals, including Greeks, Britons, Romanians, Bulgarians, Russians, Filipinos and South Asians. The census does not record ethnicity in the same way as nationality, and the group figures below mix residence permits and the 2021 census.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_FOREIGN,
        note: 'Share of residents on 1 January 2025: 739,677 Cypriot, 99,030 other EU and 144,259 non-EU citizens (Eurostat).',
        segments: [
          { label: 'Cypriot', value: 75.2, color: '#2f6b5a' },
          { label: 'Other EU', value: 10.1, color: '#d9b23d' },
          { label: 'Non-EU', value: 14.7, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2011',
        confidence: 'estimate',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: 'CIA Factbook estimate (2011) for the government-controlled area: Orthodox 89.1%, Catholic 2.9%, Protestant 2%, Muslim 1.8%, Buddhist 1%, other 1.4% (including Maronites and Armenians), unknown 1.1%, none 0.6%. Most Turkish Cypriots in the north are Sunni Muslim.',
        segments: [
          { label: 'Orthodox & other Christian', value: 94.0, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Muslim', value: 1.8, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other religions', value: 3.5, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 0.6, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '243,289 (24.8%)', year: '2025', confidence: 'official', note: 'Share of residents who are foreign nationals (Eurostat, 1 January 2025), third highest in the EU. Naturalised Cypriots are not counted.', source: EUROSTAT_FOREIGN },
      { label: 'Born abroad', value: '270,821 (27.6%)', year: '2025', confidence: 'official', note: '89,587 were born in another EU country and 181,234 elsewhere. One of the highest shares in the EU.', source: EUROSTAT_BIRTH },
      { label: 'Largest foreign group', value: 'Greeks (EU), Russians (non-EU)', year: '2025', confidence: 'estimate', note: 'No clean ranking of all citizenships was found. Among third-country residence-permit holders (Eurostat), Russians lead with 44,794, followed by Nepalese (19,351) and Britons (18,198). In the 2021 census Greeks were 4.7% of residents, Romanians 2.2% and Bulgarians 1.8%.', source: PERMITS },
    ],
    items: [
      { name: 'Greece', detail: 'Largest EU group, 4.7% of residents (2021 census)' },
      { name: 'Russia', detail: '44,794 permit holders (Eurostat, 2025)' },
      { name: 'Nepal', detail: '19,351 permit holders (Eurostat, 2025)' },
      { name: 'United Kingdom', detail: '18,198 permit holders (Eurostat, 2025); many more as pre-Brexit EU residents' },
      { name: 'Romania', detail: '2.2% of residents (2021 census)' },
    ],
  },
];
