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

export const population: StatSection[] = [
  {
    title: 'Census',
    intro: 'The ledger describes the Republic of Cyprus. The north (Turkish-occupied, run by the Turkish Republic of Northern Cyprus, which only Turkey recognises) has roughly 400,000 residents by its own counts and is outside these Cystat figures.',
    stats: [
      { ...shared['Population'], note: 'World Bank figure, which counts the whole island, so it is higher than CYSTAT’s 982,966 residents of the government-controlled area at the end of 2025 (966,365 a year earlier).' },
      { label: 'Births minus deaths', value: '+3.1 per 1,000', year: '2025', confidence: 'estimate', note: 'CYSTAT reports a positive natural change of 3.1 per 1,000 people, about 3,000 in all. Cyprus is one of few EU states where births still exceed deaths, helped by many young foreign residents. The absolute count was not read from the source.', source: CYSTAT },
      { label: 'Net migration', value: '+13,600', year: '2025', confidence: 'computed', note: 'Population growth of 16,601 (982,966 minus 966,365) less about 3,000 from natural change. Arrivals were 40,471 in the year. Rounded.', source: CYSTAT },
      { label: 'Median age', value: '41 years', year: '2025', confidence: 'official', note: 'Half the people are older. Below the EU average (about 44).', source: CYSTAT },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'estimate',
        source: CYSTAT,
        note: 'Under-15s are 15.2% (CYSTAT). The 65+ share of 16.5% is a rounded recollection of the series, not re-checked; ages 15–64 are what is left.',
        segments: [
          { label: 'Under 15', value: 15.2, color: '#7da64a' },
          { label: '15–64', value: 68.3, color: '#c98b3a' },
          { label: '65+', value: 16.5, color: '#8c3b2e' },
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
    title: 'Peoples',
    intro:
      'Cyprus’s old split is between Greek Cypriots (about four fifths in the south) and Turkish Cypriots, most of whom now live in the north. Since 2004 the government-controlled area has changed: roughly a quarter of residents are foreign nationals, including Greeks, Britons, Romanians, Bulgarians, Russians, Filipinos and South Asians. The census does not record ethnicity in the same way as nationality, and exact group counts below are from memory-level rounding, flagged.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'estimate',
        source: EUROSTAT_FOREIGN,
        note: 'Foreign nationals are 24.8% of residents (Eurostat, third in the EU after Luxembourg and Malta). The split between other-EU and non-EU citizens was not read from the source: other EU is about two thirds of foreigners, rounded here.',
        segments: [
          { label: 'Cypriot', value: 75.2, color: '#2f6b5a' },
          { label: 'Other EU', value: 14.5, color: '#d9b23d' },
          { label: 'Non-EU', value: 10.3, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2023',
        confidence: 'estimate',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: 'CIA Factbook estimate for the government-controlled area, which is mostly Greek Orthodox, with small Maronite, Armenian, Catholic and Muslim minorities. Most Turkish Cypriots in the north are Sunni Muslim. Shares here are rounded and the “no religion” share is uncertain.',
        segments: [
          { label: 'Orthodox & other Christian', value: 89.1, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Muslim', value: 1.8, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other religions', value: 4.0, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 5.1, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '24.8%', year: '2026', confidence: 'official', note: 'Share of residents who are foreign nationals (Eurostat, 1 January 2026), third highest in the EU. Naturalised Cypriots are not counted.', source: EUROSTAT_FOREIGN },
      { label: 'Born abroad', value: '24%', year: '2025', confidence: 'estimate', note: 'Cyprus ranks among the top EU countries for foreign-born share. The exact figure was not read from the source; the share is likely near the foreign-citizen figure.', source: EUROSTAT_FOREIGN },
      { label: 'Largest foreign group', value: 'Greeks (EU), Russians (non-EU)', year: '2025', confidence: 'estimate', note: 'No clean ranking of all citizenships was found. Among third-country residence-permit holders (Eurostat), Russians lead with 44,794, followed by Nepalese (19,351) and Britons (18,198). Greeks, Romanians and Bulgarians are the largest EU groups.', source: PERMITS },
    ],
    items: [
      { name: 'Greece', detail: 'Largest EU group, tens of thousands of residents (rounded; not verified)' },
      { name: 'Russia', detail: '44,794 permit holders (Eurostat, 2025)' },
      { name: 'Nepal', detail: '19,351 permit holders (Eurostat, 2025)' },
      { name: 'United Kingdom', detail: '18,198 permit holders (Eurostat, 2025); many more as pre-Brexit EU residents' },
      { name: 'Romania', detail: 'Large EU community (not counted here)' },
    ],
  },
];
