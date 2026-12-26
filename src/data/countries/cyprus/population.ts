import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const EUROSTAT_FOREIGN: Source = {
  name: 'Eurostat population by citizenship, as reported by Cyprus Mail (16 Feb 2026)',
  url: 'https://cyprus-mail.com/2026/02/16/one-in-four-cyprus-residents-are-foreign-nationals',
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
      { ...shared['Population'], note: 'Counts the whole island, including the north.' },
      { ...shared['Births minus deaths'], note: 'Cyprus is one of few EU states where births still exceed deaths, helped by many young foreign residents.' },
      { ...shared['Net migration'], note: 'Total population grew by 13,605.' },
      { ...shared['Median age'], note: 'Half the people are older. Below the EU average (about 44).' },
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
      { ...shared['Minimum wage'], note: 'Statutory gross national minimum wage for a full-time worker, introduced in December 2022. Eurostat lists it mid-table in the EU.' },
      { label: 'Monthly pay', value: '€2,462', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €29,547 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      { ...shared['At risk of poverty'], note: 'People below 60% of median income. Counting social exclusion and material deprivation, 17.1% are at risk (AROPE), under the EU average. Pensioners fare worst.' },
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
      { ...shared['Born abroad'], note: '89,587 were born in another EU country and 181,234 elsewhere. One of the highest shares in the EU.' },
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
