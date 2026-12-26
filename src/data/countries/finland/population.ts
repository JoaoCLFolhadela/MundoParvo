import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const WIKI_IMMIGRATION: Source = {
  name: 'Wikipedia: Immigration to Finland (Statistics Finland, 2025)',
  url: 'https://en.wikipedia.org/wiki/Immigration_to_Finland',
};
const WIKI_DEMOGRAPHICS: Source = {
  name: 'Wikipedia: Demographics of Finland (Statistics Finland, 2025)',
  url: 'https://en.wikipedia.org/wiki/Demographics_of_Finland',
};
const OWN_WAGE_LAW: Source = {
  name: 'Ministry of Economic Affairs and Employment: minimum pay (no statutory minimum wage)',
  url: 'https://tem.fi/en/minimum-pay',
};

const RELIGION_COLORS = {
  lutheran: '#4f6b7a', orthodox: '#6a4c93', other: '#c98b3a', none: '#c9b99a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      shared['Population'],
      { ...shared['Births minus deaths'], note: 'The total fertility rate was 1.30, among the lowest in Europe.' },
      { ...shared['Net migration'], note: 'Migration alone keeps the population growing.' },
      { ...shared['Median age'], note: 'Half the people are older. Finland is among the oldest populations in the EU.' },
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
      { ...shared['Human Development Index'], note: 'Very high, in the top dozen worldwide.' },
      { ...shared['Life expectancy'], note: 'Women live about five years longer than men.' },
      {
        label: 'Minimum wage', value: 'None by law', year: '2026', confidence: 'official',
        note: 'Finland has no statutory minimum wage. Pay floors are set by sector-wide collective agreements, which by law bind nearly all employers in a sector once most have signed (about 90% of workers are covered).',
        source: OWN_WAGE_LAW,
      },
      { label: 'Monthly pay', value: '€4,247', year: '2025', confidence: 'computed', note: 'Average gross salary per full-time worker, €50,960 a year ÷ 12 (Eurostat). A mean, so most people earn less. The same measure for every EU country.', source: { name: 'Eurostat, average full-time adjusted salary (nama_10_fte)', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table' } },
      { ...shared['At risk of poverty'], note: 'After social transfers, below 60% of median income (EU definition).' },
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
      'Finland records language and citizenship, not ethnicity. Finnish speakers are about 86%, Swedish speakers 5%, and the Sámi, the Indigenous people of Lapland, number around 10,000. Foreign-language speakers have grown to about one in ten.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: WIKI_IMMIGRATION,
        note: 'Share of the 5,652,881 residents. 432,654 (7.7%) hold only a foreign citizenship; Finnish citizens (92.3%) include 197,944 who also hold another one. Groups are by sole foreign citizenship: Ukraine 49,369, Estonia 48,894, Russia 33,848.',
        segments: [
          { label: 'Finnish', value: 92.3, color: '#2f6b5a' },
          { label: 'Ukrainian', value: 0.9, color: '#d9b23d' },
          { label: 'Estonian', value: 0.9, color: '#4f6b7a' },
          { label: 'Russian', value: 0.6, color: '#8c3b2e' },
          { label: 'Other', value: 5.3, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion',
        year: '2025',
        confidence: 'computed',
        pie: true,
        source: WIKI_DEMOGRAPHICS,
        note: 'Registered members of churches, per Statistics Finland. Other religions are the remainder (1.9%), mostly Muslims, Catholics and free churches. A large share of those registered as Lutheran are not practising.',
        segments: [
          { label: 'Lutheran', value: 61.2, color: RELIGION_COLORS.lutheran, icon: 'protestant' },
          { label: 'Orthodox', value: 1.0, color: RELIGION_COLORS.orthodox, icon: 'christian' },
          { label: 'Other religions', value: 1.9, color: RELIGION_COLORS.other, icon: 'other' },
          { label: 'No religion', value: 35.9, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      {
        label: 'Foreign residents', value: '433,000 (7.7%)', year: '2025', confidence: 'official',
        note: '432,654 people hold only a foreign citizenship; another 197,944 Finnish citizens hold a second one.',
        source: WIKI_IMMIGRATION,
      },
      shared['Born abroad'],
      {
        label: 'Largest foreign group', value: 'Ukrainian, 49,369', year: '2025', confidence: 'official',
        note: 'By sole citizenship. Ukrainians have overtaken Estonians (48,894) since 2022 because of refugees under EU temporary protection. By birthplace, the former Soviet Union (84,504) is largest.',
        source: WIKI_IMMIGRATION,
      },
    ],
    items: [
      { name: 'Ukraine', detail: '49,369 residents (2025)' },
      { name: 'Estonia', detail: '48,894 residents (2025)' },
      { name: 'Russia', detail: '33,848 residents (2025)' },
      { name: 'Philippines', detail: '17,663 residents (2025)' },
      { name: 'India', detail: '16,842 residents (2025)' },
    ],
  },
];
