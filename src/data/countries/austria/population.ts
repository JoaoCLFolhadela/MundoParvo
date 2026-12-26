import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const STAT_AT_POP_2026: Source = {
  name: 'Statistics Austria, population on 1 January 2026 (Feb 2026)',
  url: 'https://www.statistik.at/fileadmin/announcement/2026/02/20260209Bevoelkerung1.1.2026EN.pdf',
};
const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, residents by citizenship and birthplace (migr_pop1ctz, migr_pop3ctb), 1 Jan 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};
const CIA_RELIGION: Source = {
  name: 'CIA World Factbook, Austria (final edition, Jan 2026)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/au.json',
};

const RELIGION_COLORS = {
  catholic: '#7a2e3a', protestant: '#4f6b7a', christian: '#a8a27a', orthodox: '#6a4c93',
  muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      shared['Population'],
      { ...shared['Births minus deaths'], note: 'Deaths have exceeded births since 2022.' },
      { ...shared['Net migration'], note: 'It is what keeps the population growing.' },
      { ...shared['Median age'], note: 'Half the people are older.' },
    ],
    bars: [
      sharedCharts['Age structure'],
    ],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      { ...shared['Human Development Index'], note: 'Very high (UNDP HDR 2026, as published by Our World in Data).' },
      shared['Life expectancy'],
      { label: 'Minimum wage', value: 'None by law', year: '2026', confidence: 'official', note: 'Austria has no statutory minimum wage. Collective agreements between unions and employers, covering nearly all employees, set the floor sector by sector.', source: { name: 'Eurostat, minimum wage statistics', url: 'https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Minimum_wage_statistics' } },
      { label: 'Monthly pay', value: '€5,061', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €60,727 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      { ...shared['At risk of poverty'], note: 'Below 60% of median income after transfers, about 1.44 million people (EU-SILC).' },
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
      "Austria does not record ethnicity. Statistics Austria counts citizenship and country of birth. Six recognised autochthonous groups have minority rights: Croats, Slovenes, Hungarians, Czechs, Slovaks and Roma. The bar and the born-abroad count use Eurostat's citizenship and birthplace data, which every EU country reports the same way.",
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of residents on 1 January 2025: 7,341,794 Austrians, 923,854 other EU, 909,689 non-EU citizens.',
        segments: [
          { label: 'Austrian', value: 79.8, color: '#2f6b5a' },
          { label: 'Other EU', value: 10.0, color: '#d9b23d' },
          { label: 'Non-EU', value: 10.2, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2021',
        confidence: 'estimate',
        pie: true,
        source: CIA_RELIGION,
        note: 'Factbook shares for 2021, mixing the 2021 census-style estimate with older surveys (Muslims: 2016). Evangelical Christian 3.8% and Jewish 0.1% are folded into "Other Christian & other"; the national census no longer asks about religion.',
        segments: [
          { label: 'Catholic', value: 55.2, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Orthodox', value: 4.9, color: RELIGION_COLORS.orthodox, icon: 'christian' },
          { label: 'Muslim', value: 8.3, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other Christian & other', value: 9.2, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 22.4, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '1.89 M (20.5%)', year: '2026', confidence: 'official', note: '1,890,740 people without Austrian citizenship on 1 January 2026 (20.2% a year earlier).', source: STAT_AT_POP_2026 },
      { ...shared['Born abroad'], note: '2,069,404 of 9,197,213 residents were born outside Austria on 1 January 2025, counting citizens born abroad too.' },
      { label: 'Largest foreign group', value: 'German, 239,000', year: '2025', confidence: 'official', note: '239,452 German citizens on 1 January 2025, 12.9% of the foreign population. Romanians (155,715) and Turks (124,788) follow; Serbia and Hungary make up the rest of the top five.', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Germany', detail: '239,452 residents (Eurostat, 1 Jan 2025)' },
      { name: 'Romania', detail: '155,715 residents (Eurostat, 1 Jan 2025)' },
      { name: 'Turkey', detail: '124,788 residents (Eurostat, 1 Jan 2025)' },
      { name: 'Serbia', detail: '122,459 residents (Eurostat, 1 Jan 2025)' },
      { name: 'Hungary', detail: '112,376 residents (Eurostat, 1 Jan 2025)' },
    ],
  },
];
