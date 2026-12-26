import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, residents by citizenship and birthplace (migr_pop1ctz, migr_pop3ctb)',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/si.json',
};
const RELIGION_COLORS = {
  catholic: '#7a2e3a', christian: '#a8a27a', muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'] },
      { ...shared['Births minus deaths'], note: 'Deaths have outnumbered births for years; the population grows only through migration.' },
      { ...shared['Net migration'], note: 'Most newcomers come from Bosnia and Herzegovina and other Balkan states.' },
      { ...shared['Median age'], note: 'Half the people are older; one of the older populations in the EU.' },
    ],
    bars: [
      sharedCharts['Age structure'],
    ],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      { ...shared['Human Development Index'], note: 'Very high.' },
      { ...shared['Life expectancy'], note: 'Women live about five years longer than men.' },
      { ...shared['Minimum wage'], note: 'Gross monthly national minimum for a full-time worker, from January 2026.' },
      { label: 'Monthly pay', value: '€3,132', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €37,586 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      shared['At risk of poverty'],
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
      'Slovenia is 83% ethnic Slovene in the last census that asked (2002). Italian and Hungarian minorities are autochthonous and each has a reserved seat in parliament; Roma are also recognised. The largest foreign groups are from the former Yugoslavia.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: Slovenian 1,915,919; EU citizens 21,433; non-EU 193,498. Naturalised citizens count as Slovenian.',
        segments: [
          { label: 'Slovenian', value: 89.9, color: '#2f6b5a' },
          { label: 'EU', value: 1.0, color: '#d9b23d' },
          { label: 'Non-EU', value: 9.1, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2019',
        confidence: 'estimate',
        pie: true,
        source: FACTBOOK,
        note: 'Factbook survey estimate: Catholic 69%, Orthodox 4%, other Christian 1%, Muslim 3%, other 3%, atheist 14%, non-believer 4%, refused 2%. Refusals are left out and the others scaled to 100%; atheist and non-believer are added.',
        segments: [
          { label: 'Catholic', value: 70.4, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Orthodox & other Christian', value: 5.1, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Muslim', value: 3.1, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other religions', value: 3.0, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 18.4, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      {
        label: 'Foreign residents', value: '215,000 (10.1%)', year: '2025', confidence: 'official',
        note: '214,931 people with a foreign passport on 1 January 2025; 90% are from outside the EU, mostly the western Balkans.',
        source: EUROSTAT_CITIZENSHIP_2025,
      },
      { ...shared['Born abroad'], note: '329,515 of 2,130,850 residents on 1 January 2025, Slovenian citizens born abroad included. Many were born in other Yugoslav republics.' },
      {
        label: 'Largest foreign group', value: 'Bosnian, 97,752', year: '2025', confidence: 'official',
        note: 'Citizens of Bosnia and Herzegovina, 45% of all foreign residents.',
        source: EUROSTAT_CITIZENSHIP_2025,
      },
    ],
    items: [
      { name: 'Bosnia and Herzegovina', detail: '97,752 residents (1 Jan 2025)' },
      { name: 'Kosovo', detail: '29,905 residents (1 Jan 2025)' },
      { name: 'Serbia', detail: '20,144 residents (1 Jan 2025)' },
      { name: 'North Macedonia', detail: '16,997 residents (1 Jan 2025)' },
      { name: 'Ukraine', detail: '10,149 residents (1 Jan 2025)' },
    ],
  },
];
