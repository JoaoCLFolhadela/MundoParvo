import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const ISTAT_DEMO: Source = {
  name: 'Istat, demographic indicators, year 2025',
  url: 'https://www.istat.it/en/press-release/demographic-indicators-year-2025/',
};
const EUROFOUND_WAGE: Source = {
  name: 'Eurofound: minimum wage country profile, Italy',
  url: 'https://www.eurofound.europa.eu/en/countries/italy/minimum-wage',
};
const ISTAT_FOREIGN: Source = {
  name: 'Wikipedia: Immigration to Italy (Istat figures, foreign citizens, 2025)',
  url: 'https://en.wikipedia.org/wiki/Immigration_to_Italy',
};
const FACTBOOK_RELIGION: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Italy, religions (Pew 2020)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/it.json',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      shared['Population'],
      { ...shared['Births minus deaths'], note: 'Births are the lowest since unification (about 1.14 children per woman). Italy has lost people through natural decline every year since 2015.' },
      { ...shared['Net migration'], note: 'Without it the population would be falling by about 0.5% a year. The total was steady at 58.9 million.' },
      { ...shared['Median age'], note: 'Half the people are older. One of the oldest populations in the EU: 25.1% of residents are aged 65 or over (14.8 million).' },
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
      shared['Life expectancy'],
      { label: 'Minimum wage', value: 'None by law', year: '2026', confidence: 'official', note: 'Italy has no statutory minimum wage. Pay floors are set by sector collective agreements, which cover most employees; a bill to set a legal floor has stalled for years.', source: EUROFOUND_WAGE },
      { label: 'Monthly pay', value: '€2,851', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €34,213 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      { ...shared['At risk of poverty'], note: 'About 10.9 million people below 60% of median income (Istat). Counting material deprivation and low work intensity too, 22.6% (13.3 million) are at risk of poverty or social exclusion. The south is far worse off than the north.' },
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
      'Italy does not record ethnicity. The bar and counts use citizenship (Istat), and most people share one national identity, with historic minorities in the border regions: German speakers in South Tyrol, French speakers in Aosta Valley, Slovenes near Trieste, Ladin, Friulian and Sardinian speakers, and old Albanian (Arb\u00ebresh) and Greek villages in the south.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2026',
        confidence: 'computed',
        source: ISTAT_DEMO,
        note: 'Foreign citizens were 5.56 million (9.4%) of 58.94 million residents on 1 January 2026; the remaining 90.6% are Italian citizens, including many born abroad. Istat does not split EU from non-EU in the headline release.',
        segments: [
          { label: 'Italian', value: 90.6, color: '#2f6b5a' },
          { label: 'Foreign citizens', value: 9.4, color: '#d9b23d' },
        ],
      },
      {
        title: 'Religion',
        year: '2020',
        confidence: 'estimate',
        pie: true,
        source: FACTBOOK_RELIGION,
        note: 'Pew Research estimate for 2020, quoted by the CIA Factbook: Christian 80.8% (overwhelmingly Roman Catholic, with small groups of Jehovah\u2019s Witnesses and Protestants), Muslim 4.9%, unaffiliated 13.4%, other 0.9%. Italy does not ask about religion in the census, and regular church attendance is far lower than the label suggests.',
        segments: [
          { label: 'Christian (mostly Catholic)', value: 80.8, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Muslim', value: 4.9, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other religions', value: 0.9, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 13.4, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '5.56 M (9.4%)', year: '2026', confidence: 'official', note: '5.56 million people without Italian citizenship on 1 January 2026, up 188,000 in a year. Around 200,000 people a year acquire citizenship, so many more residents are foreign-born.', source: ISTAT_DEMO },
      { ...shared['Born abroad'], note: '6,928,045 residents born outside Italy on 1 January 2025: 1.59 million in another EU country and 5.34 million elsewhere. Many hold Italian citizenship.' },
      { label: 'Largest foreign group', value: 'Romanians, 1.05 M', year: '2025', confidence: 'official', note: 'Romanian citizens, about one in five foreign residents. Albanians (415,000) and Moroccans (412,000) follow; Chinese (311,000) and Ukrainians (287,000) complete the top five.', source: ISTAT_FOREIGN },
    ],
    items: [
      { name: 'Romania', detail: '1,053,042 residents (Istat, 2025)' },
      { name: 'Albania', detail: '414,622 residents (Istat, 2025)' },
      { name: 'Morocco', detail: '412,457 residents (Istat, 2025)' },
      { name: 'China', detail: '311,250 residents (Istat, 2025)' },
      { name: 'Ukraine', detail: '287,187 residents (Istat, 2025)' },
    ],
  },
];
