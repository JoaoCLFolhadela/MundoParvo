import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const ISTAT_DEMO: Source = {
  name: 'Istat, demographic indicators, year 2025',
  url: 'https://www.istat.it/en/press-release/demographic-indicators-year-2025/',
};
const EUROSTAT_PAY: Source = {
  name: 'Il Sole 24 Ore, citing Eurostat: average gross annual full-time-equivalent salary in the EU (2025)',
  url: 'https://en.ilsole24ore.com/art/wages-italia-slips-down-the-eu-rankings-were-in-13th-place-were-better-off-than-spain-and-slovenia-AJUsfBDC',
};
const EUROFOUND_WAGE: Source = {
  name: 'Eurofound: minimum wage country profile, Italy',
  url: 'https://www.eurofound.europa.eu/en/countries/italy/minimum-wage',
};
const ISTAT_POVERTY: Source = {
  name: 'Istat, living conditions and household income, year 2025',
  url: 'https://www.istat.it/en/press-release/living-conditions-and-household-income-year-2025/',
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
      { ...shared['Population'], note: 'World Bank mid-year figure. Istat counts 58.94 million residents on 1 January 2026, a small fall from the year before. The CIA Factbook estimate of 60.9 million is higher because it adds undocumented residents.' },
      { label: 'Births minus deaths', value: '−296,000', year: '2025', confidence: 'official', note: '355,000 births and 652,000 deaths, the lowest number of births since unification (about 1.14 children per woman). Italy has lost people through natural decline every year since 2015.', source: ISTAT_DEMO },
      { label: 'Net migration', value: '+296,000', year: '2025', confidence: 'official', note: 'Net international migration (Istat). Without it the population would be falling by about 0.5% a year; the total was steady at 58.9 million.', source: ISTAT_DEMO },
      { label: 'Median age', value: '49.1 years', year: '2025', confidence: 'official', note: 'Half the people are older. Italy has the oldest population in the EU together with Bulgaria and Portugal. The mean age is 47.1 (1 January 2026), and 25.1% of residents are aged 65 or over (14.8 million).', source: ISTAT_DEMO },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2026',
        confidence: 'official',
        source: ISTAT_DEMO,
        note: 'On 1 January 2026: 6.85 million under 15, 37.27 million aged 15\u201364 and 14.82 million aged 65 and over.',
        segments: [
          { label: 'Under 15', value: 11.6, color: '#7da64a' },
          { label: '15\u201364', value: 63.2, color: '#c98b3a' },
          { label: '65+', value: 25.1, color: '#8c3b2e' },
        ],
      },
    ],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      { ...shared['Human Development Index'] },
      { ...shared['Life expectancy'], note: 'World Bank figure. Istat\u2019s own estimate for 2025 is 81.7 years for men and 85.7 for women, among the highest in Europe.' },
      { label: 'Minimum wage', value: 'None by law', year: '2026', confidence: 'official', note: 'Italy has no statutory minimum wage. Pay floors are set by sector collective agreements, which cover most employees; a bill to set a legal floor has stalled for years.', source: EUROFOUND_WAGE },
      { label: 'Monthly pay', value: '€2,851', year: '2025', confidence: 'computed', note: 'Average gross annual pay of €34,213 for a full-time equivalent employee (Eurostat, as reported by Il Sole 24 Ore), divided by 12. Italy ranks 13th in the EU, and real wages are below their 2008 level.', source: EUROSTAT_PAY },
      { label: 'At risk of poverty', value: '18.6%', year: '2025', confidence: 'official', note: 'About 10.9 million people below 60% of median income (Istat). Counting material deprivation and low work intensity too, 22.6% (13.3 million) are at risk of poverty or social exclusion. The south is far worse off than the north.', source: ISTAT_POVERTY },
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
      { label: 'Born abroad', value: '6.93 M (11.8%)', year: '2025', confidence: 'official', note: '6,928,045 residents born outside Italy on 1 January 2025: 1.59 million in another EU country and 5.34 million elsewhere. Many hold Italian citizenship.', source: { name: 'Eurostat, population by country of birth (migr_pop3ctb), 1 January 2025', url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop3ctb/default/table' } },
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
