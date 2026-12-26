import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const EUROSTAT_CITIZENSHIP_2025: Source = {
  name: 'Eurostat, residents by citizenship and birthplace (migr_pop1ctz, migr_pop3ctb), 1 Jan 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop1ctz/default/table',
};

const RELIGION_COLORS = {
  christian: '#a8a27a', muslim: '#2f6b5a', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      shared['Population'],
      { ...shared['Births minus deaths'], note: 'Fertility is only 1.25 children per woman (2024), so the natural surplus is thin.' },
      { ...shared['Net migration'], note: 'About 41,200 people arrived in 2025. Immigration drives almost all growth.' },
      { ...shared['Median age'], note: 'Half the people are older. One of the youngest in the EU, kept low by incoming workers.' },
    ],
    bars: [
      sharedCharts['Age structure'],
    ],
  },
  {
    title: 'Standard of living',
    // Overall tier medallion (HDI × 100) leads the section
    livingTier: true,
    stats: [
      shared['Human Development Index'],
      shared['Life expectancy'],
      { ...shared['Minimum wage'], note: 'Gross, unskilled worker aged 18 or over, as of the second half of 2026 (indexed to prices). Skilled workers get 20% more. The highest in the EU.' },
      { label: 'Monthly pay', value: '€7,134', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €85,609 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      { ...shared['At risk of poverty'], note: 'After social transfers, 60% of median income.' },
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
      'Luxembourg has no ethnic census. Residents are counted by citizenship, and just over half were born abroad. Almost half the country’s residents are foreign nationals, the highest share in the EU.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_CITIZENSHIP_2025,
        note: 'Share of 681,973 residents on 1 January 2025: Luxembourgish 361,247; other EU 244,291; non-EU (the rest) 76,435. Naturalised citizens count as Luxembourgish.',
        segments: [
          { label: 'Luxembourgish', value: 53.0, color: '#2f6b5a' },
          { label: 'Other EU', value: 35.8, color: '#d9b23d' },
          { label: 'Non-EU', value: 11.2, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2020',
        confidence: 'estimate',
        pie: true,
        source: { name: 'Pew Research Center, religious composition 2020 (via Wikipedia, Religions by country)', url: 'https://en.wikipedia.org/wiki/Religions_by_country' },
        note: 'Survey-based estimate: the state has not been allowed to collect religion statistics since 1979. Other surveys differ: Catholics 46% and non-religious 38% (2021 poll cited on Wikipedia). "Other religions" bundles Buddhists, Jews, Hindus and others.',
        segments: [
          { label: 'Christian', value: 66.7, color: RELIGION_COLORS.christian, icon: 'christian' },
          { label: 'Muslim', value: 1.6, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Other religions', value: 6.3, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 25.4, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '0.32 M (47.0%)', year: '2025', confidence: 'computed', note: '320,726 people: 681,973 residents minus 361,247 Luxembourgish citizens (1 January 2025). 244,291 are from other EU countries.', source: EUROSTAT_CITIZENSHIP_2025 },
      { ...shared['Born abroad'], note: '351,387 people born outside Luxembourg on 1 January 2025, naturalised citizens included; 329,990 were born in the country.' },
      { label: 'Largest foreign group', value: 'Portuguese, 89,671', year: '2025', confidence: 'official', note: '13.1% of all residents and 28.0% of foreign residents. Portuguese-born residents number 71,676; many came as workers from the 1960s.', source: EUROSTAT_CITIZENSHIP_2025 },
    ],
    items: [
      { name: 'Portugal', detail: '89,671 residents (Eurostat, 1 Jan 2025)' },
      { name: 'France', detail: '49,185 residents (Eurostat, 1 Jan 2025)' },
      { name: 'Italy', detail: '25,374 residents (Eurostat, 1 Jan 2025)' },
      { name: 'Belgium', detail: '18,582 residents (Eurostat, 1 Jan 2025)' },
      { name: 'Germany', detail: '12,288 residents (Eurostat, 1 Jan 2025)' },
    ],
  },
];
