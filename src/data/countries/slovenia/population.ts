import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const EUROSTAT_BALANCE_2025: Source = {
  name: 'Eurostat, demographic balance 2025 (demo_gind)',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_gind/default/table',
};
const EUROSTAT_AGE_2025: Source = {
  name: 'Eurostat, population structure indicators (demo_pjanind), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_pjanind/default/table',
};
const EUROSTAT_POVERTY_2025: Source = {
  name: 'Eurostat, at-risk-of-poverty rate (tessi010), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/tessi010/default/table',
};
const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, residents by citizenship and birthplace (migr_pop1ctz, migr_pop3ctb)',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const EUROSTAT_MW: Source = {
  name: 'Eurostat, minimum wages (earn_mw_cur)',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/earn_mw_cur/default/table',
};
const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/si.json',
};
const SURS_WAGES: Source = {
  name: 'Statistical Office of Slovenia (SURS) annual earnings 2025, via Finorum',
  url: 'https://finorum.com/average-salary-in-slovenia/',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', christian: '#a8a27a', muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'] },
      {
        label: 'Births minus deaths', value: '−4,262', year: '2025', confidence: 'official',
        note: '16,961 births minus 21,223 deaths. Deaths have outnumbered births for years; the population grows only through migration.',
        source: EUROSTAT_BALANCE_2025,
      },
      {
        label: 'Net migration', value: '+8,519', year: '2025', confidence: 'official',
        note: 'Net migration including statistical adjustment. It was +11,532 in 2024. Most newcomers come from Bosnia and Herzegovina and other Balkan states.',
        source: EUROSTAT_BALANCE_2025,
      },
      {
        label: 'Median age', value: '45.5 years', year: '2025', confidence: 'official',
        note: 'Half the people are older; one of the older populations in the EU.',
        source: EUROSTAT_AGE_2025,
      },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE_2025,
        note: '15–64 is 100% − 14.5% (under 15) − 22.1% (65+).',
        segments: [
          { label: 'Under 15', value: 14.5, color: '#7da64a' },
          { label: '15–64', value: 63.4, color: '#c98b3a' },
          { label: '65+', value: 22.1, color: '#8c3b2e' },
        ],
      },
    ],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      { ...shared['Human Development Index'], note: 'Very high.' },
      { ...shared['Life expectancy'], note: 'Women live about five years longer than men.' },
      {
        label: 'Minimum wage', value: '€1,482 a month', year: '2026', confidence: 'official',
        note: 'Gross monthly national minimum, from January 2026, up from €1,278 in 2025. Full-time worker.',
        source: EUROSTAT_MW,
      },
      {
        label: 'Monthly pay', value: '€2,536', year: '2025', confidence: 'estimate',
        note: 'Average (not median) gross monthly earnings of employees of legal persons, about €1,602 net. The figure comes from a secondary summary of the statistical office release, and no median was found, so it is flagged as an estimate.',
        source: SURS_WAGES,
      },
      {
        label: 'At risk of poverty', value: '14.3%', year: '2025', confidence: 'official',
        note: 'After social transfers, below 60% of median income (EU definition). Provisional; it was 13.2% in 2024.',
        source: EUROSTAT_POVERTY_2025,
      },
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
      {
        label: 'Born abroad', value: '330,000 (15.5%)', year: '2025', confidence: 'official',
        note: '329,515 of 2,130,850 residents on 1 January 2025, Slovenian citizens born abroad included. Many were born in other Yugoslav republics.',
        source: EUROSTAT_CITIZENSHIP_2025,
      },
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
