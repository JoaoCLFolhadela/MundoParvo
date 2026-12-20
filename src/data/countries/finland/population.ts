import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const STATFI_2025: Source = {
  name: 'Statistics Finland, preliminary population statistics 2025, December',
  url: 'https://stat.fi/en/publication/cmetoz3xilibu07uefnhma1vn',
};
const EUROSTAT_AGE_2025: Source = {
  name: 'Eurostat, population structure indicators (demo_pjanind), 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_pjanind/default/table',
};
const EUROSTAT_POVERTY_2024: Source = {
  name: 'Eurostat, at-risk-of-poverty rate (tessi010), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/tessi010/default/table',
};
const WIKI_IMMIGRATION: Source = {
  name: 'Wikipedia: Immigration to Finland (Statistics Finland, 2025)',
  url: 'https://en.wikipedia.org/wiki/Immigration_to_Finland',
};
const WIKI_DEMOGRAPHICS: Source = {
  name: 'Wikipedia: Demographics of Finland (Statistics Finland, 2025)',
  url: 'https://en.wikipedia.org/wiki/Demographics_of_Finland',
};
const STATFI_WAGES: Source = {
  name: 'Statistics Finland, structure of earnings (not re-checked this session)',
  url: 'https://stat.fi/en/statistics/pra',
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
      { ...shared['Population'], note: 'Statistics Finland counted 5,656,900 people at the end of 2025 (preliminary).' },
      {
        label: 'Births minus deaths', value: '−13,195', year: '2025', confidence: 'official',
        note: 'Deaths exceeded births by 13,195 in 2025 (preliminary). The total fertility rate was 1.30, among the lowest in Europe.',
        source: STATFI_2025,
      },
      {
        label: 'Net migration', value: '+34,852', year: '2025', confidence: 'official',
        note: 'Immigration of 50,060 minus emigration of about 15,200; the third-highest immigration since 1990, but 13,905 fewer than in 2024. Migration alone keeps the population growing.',
        source: STATFI_2025,
      },
      {
        label: 'Median age', value: '43.5 years', year: '2025', confidence: 'official',
        note: 'Half the people are older. Finland is among the oldest populations in the EU.',
        source: EUROSTAT_AGE_2025,
      },
      {
        label: '65+', value: '23.6%', year: '2025', confidence: 'official',
        note: 'Nearly one in four residents is 65 or older.',
        source: EUROSTAT_AGE_2025,
      },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE_2025,
        note: '15–64 is 100% − 14.6% (under 15) − 23.6% (65+).',
        segments: [
          { label: 'Under 15', value: 14.6, color: '#7da64a' },
          { label: '15–64', value: 61.8, color: '#c98b3a' },
          { label: '65+', value: 23.6, color: '#8c3b2e' },
        ],
      },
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
      {
        label: 'Monthly pay', value: '€3,900', year: '2024', confidence: 'estimate',
        note: 'Median gross monthly earnings of full-time employees, in round figures. The exact latest value could not be checked this session, so treat it as indicative; the mean is higher, near €4,200.',
        source: STATFI_WAGES,
      },
      {
        label: 'At risk of poverty', value: '12.6%', year: '2024', confidence: 'official',
        note: 'After social transfers, below 60% of median income (EU definition).',
        source: EUROSTAT_POVERTY_2024,
      },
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
        note: 'Share of the 5,656,900 residents. 432,654 (7.7%) hold only a foreign citizenship; Finnish citizens (92.3%) include 197,944 who also hold another one. Groups are by sole foreign citizenship: Ukraine 49,369, Estonia 48,894, Russia 33,848.',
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
      {
        label: 'Born abroad', value: '614,000 (10.9%)', year: '2025', confidence: 'official',
        note: '614,401 people were born abroad. Including those with a foreign background (both parents born abroad), the count is about 660,800 (11.7%).',
        source: WIKI_DEMOGRAPHICS,
      },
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
