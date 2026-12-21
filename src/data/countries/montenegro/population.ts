import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Montenegro',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/mj.json',
};
const MONSTAT_SILC_2025: Source = {
  name: 'MONSTAT, Survey on Income and Living Conditions EU-SILC 2025 (preliminary)',
  url: 'https://monstat.org/uploads/files/SILC/2025/RELEASE_Survey_on_Income_and_Living_Conditions_EU-SILC_2025.pdf',
};
const MONSTAT_EARNINGS: Source = {
  name: 'MONSTAT, Average earnings, July 2026',
  url: 'https://monstat.org/uploads/files/zarade/2026/7/RAD_EN_Jul_2026.pdf',
};
const MIN_WAGE: Source = {
  name: 'Trading Economics (Eurostat data): Montenegro minimum wage',
  url: 'https://tradingeconomics.com/montenegro/minimum-wages',
};
const RESIDENCE: Source = {
  name: 'MINA news: Interior Minister Šaranović, 97,995 foreigners with granted residence (June 2026)',
  url: 'https://mina.news/en/article/saranovic-97.995-foreigners-with-granted-residence-in-montenegro',
};
const WIKI_DEMO: Source = {
  name: 'Wikipedia: Demographics of Montenegro and Montenegro (2023 census)',
  url: 'https://en.wikipedia.org/wiki/Demographics_of_Montenegro',
};

const RELIGION_COLORS = {
  orthodox: '#7a5a2e', catholic: '#7a2e3a', muslim: '#2f6b5a', christian: '#a8a27a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'World Bank mid-year figure. The 2023 census counted 623,633 people.' },
      { label: 'Births minus deaths', value: '+0.5 per 1,000', year: '2025', confidence: 'estimate', note: 'Birth rate 10.77 and death rate 10.29 per 1,000 (Factbook estimates): births and deaths are almost level, about 300 more births than deaths a year.', source: FACTBOOK },
      { label: 'Net migration', value: '−5.0 per 1,000', year: '2025', confidence: 'estimate', note: 'Factbook estimate: more people leave (mainly young Montenegrins for work abroad) than arrive. Foreigners with residence permits have grown fast, so official counts may differ.', source: FACTBOOK },
      { label: 'Median age', value: '41.5 years', year: '2025', confidence: 'estimate', note: 'Half the people are older. Men 39.5, women 42.5.', source: FACTBOOK },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2024',
        confidence: 'estimate',
        source: FACTBOOK,
        note: 'Factbook estimate: under 15 is 17.7%, 15–64 is 64.4%, 65 and over is 17.9%. The 2023 census gave 18.0%, 65.1% and 16.8%.',
        segments: [
          { label: 'Under 15', value: 17.7, color: '#7da64a' },
          { label: '15–64', value: 64.4, color: '#c98b3a' },
          { label: '65+', value: 17.9, color: '#8c3b2e' },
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
      { label: 'Minimum wage', value: '€670 / month', year: '2026', confidence: 'official', note: 'Eurostat figure reported for Montenegro, unchanged since mid-2025. Whether Eurostat counts this as gross or net was not checked; the government raised the net minimum in 2025.', source: MIN_WAGE },
      { label: 'Monthly pay', value: '€1,238', year: '2026', confidence: 'official', note: 'Average gross monthly earnings, July 2026; net pay (after tax and contributions) was €1,037, up 2.3% on a year earlier.', source: MONSTAT_EARNINGS },
      { label: 'At risk of poverty', value: '20.9%', year: '2025', confidence: 'official', note: 'Preliminary EU-SILC figure, up 0.9 points on 2024; the line is €4,868 a year for one person. Counting material deprivation and low work intensity too, 28.3% are at risk (AROPE).', source: MONSTAT_SILC_2025 },
    ],
  },
  {
    title: 'Peoples',
    intro:
      'Montenegro is a country of many identities: in the 2023 census 41.1% called themselves Montenegrin, 32.9% Serb, 9.5% Bosniak, 5.0% Albanian, 1.6% Muslim, 0.9% Roma and 0.8% Croat. Ethnicity, language and religion do not line up neatly. The bars and counts below use residence permits (foreigners) and the census (religion).',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2026',
        confidence: 'estimate',
        source: RESIDENCE,
        note: 'No census count of citizenship was found, so this uses 97,995 foreigners with temporary or permanent residence (June 2026) against the 623,633 counted in 2023, assuming they live inside that count. Citizens are the remainder. Treat as rough.',
        segments: [
          { label: 'Citizens', value: 84.3, color: '#2f6b5a' },
          { label: 'Serbian', value: 3.8, color: '#d9b23d' },
          { label: 'Russian', value: 3.3, color: '#a8a27a' },
          { label: 'Turkish', value: 2.2, color: '#c98b3a' },
          { label: 'Other foreign', value: 6.4, color: '#c9b99a' },
        ],
      },
      {
        title: 'Religion',
        year: '2023',
        confidence: 'official',
        pie: true,
        source: WIKI_DEMO,
        note: '2023 census as given on Wikipedia: Orthodox 71.1%, Muslim 19.9%, Catholic 3.2%, other Christian 0.6%, no religion 2.7%, other 0.3% and 2.2% not stated (shown together). Most Orthodox Montenegrins belong to the Serbian Orthodox Church; a rival Montenegrin Orthodox Church is unrecognised.',
        segments: [
          { label: 'Orthodox', value: 71.1, color: RELIGION_COLORS.orthodox, icon: 'christian' },
          { label: 'Muslim', value: 19.9, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Catholic', value: 3.2, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Other Christian', value: 0.6, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'No religion', value: 2.7, color: RELIGION_COLORS.none, icon: 'none' },
          { label: 'Other & not stated', value: 2.5, color: RELIGION_COLORS.other, icon: 'other' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '98,000 (15.7%)', year: '2026', confidence: 'estimate', note: '97,995 foreigners held temporary (26,539, plus 41,782 with a work permit) or permanent (29,664) residence in June 2026, against the 2023 census total of 623,633. Many are Russians and Ukrainians who arrived after 2022, and company directors.', source: RESIDENCE },
      { label: 'Born abroad', value: '14.4%', year: '2024', confidence: 'estimate', note: 'Immigrant share of the population as quoted by Wikipedia (Demographics of Montenegro); the primary source was not checked. It includes many born in the former Yugoslavia.', source: WIKI_DEMO },
      { label: 'Largest foreign group', value: 'Serbs, 23,980', year: '2026', confidence: 'official', note: 'Serbian citizens with residence, ahead of Russians (20,793) and Turks (13,506). Citizens of the neighbouring states of the former Yugoslavia need no visa.', source: RESIDENCE },
    ],
    items: [
      { name: 'Serbia', detail: '23,980 residents (Interior Ministry, 2026)' },
      { name: 'Russia', detail: '20,793 residents (Interior Ministry, 2026)' },
      { name: 'Turkey', detail: '13,506 residents (Interior Ministry, 2026)' },
      { name: 'Bosnia and Herzegovina', detail: '7,287 residents (Interior Ministry, 2026)' },
      { name: 'Kosovo', detail: '4,023 residents (Interior Ministry, 2026)' },
    ],
  },
];
