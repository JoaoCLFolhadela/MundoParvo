import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const NBS_POP_2026: Source = {
  name: 'National Bureau of Statistics (Moldova): demographic situation in 2025; Logos Press',
  url: 'https://logos-pres.md/en/news/statistics-noticed-a-slowdown-in-depopulation/',
};
const WIKI_DEMO: Source = {
  name: 'Wikipedia: Demographics of Moldova (National Bureau of Statistics data)',
  url: 'https://en.wikipedia.org/wiki/Demographics_of_Moldova',
};
const EUROSTAT_AGE: Source = {
  name: 'Eurostat, population structure indicators (demo_pjanind), 1 January 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/demo_pjanind/default/table',
};
const CENSUS_2024: Source = {
  name: 'National Bureau of Statistics (Moldova): 2024 Population and Housing Census, final results (via MoldPres)',
  url: 'https://www.moldpres.md/eng/society/final-findings-of-2024-census-in-moldova-national-statistics-bureau-presents-data-on-ethnic-cultural-ristics-of-the-population',
};
const MIN_WAGE: Source = {
  name: 'MoldPres: Government approves minimum wage of 6,300 lei from 1 January 2026',
  url: 'https://www.moldpres.md/eng/economy/approved-by-government-minimum-wage-to-increase-to-6-300-lei-as-of-1-january',
};
const NBS_PAY: Source = {
  name: 'National Bureau of Statistics (Moldova): average gross monthly earnings, Q4 2025',
  url: 'https://statistica.gov.md/en/print/the-average-gross-monthly-earnings-and-average-number-of-employees-index-in-the---9436_62338.html',
};
const NBS_POVERTY: Source = {
  name: 'Logos Press, reporting National Bureau of Statistics: absolute poverty rate 2025',
  url: 'https://logos-pres.md/en/news/nbs-poverty-in-moldova-retreated/',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'World Bank mid-year figure. The 2024 census counted 2.40 million usual residents; the statistics office put the resident population at 2,365,600 on 1 January 2026, down 22,900 in a year. Both exclude the Transnistrian region, which holds about 0.4 million more people in its own count.' },
      { label: 'Births minus deaths', value: '−9,966', year: '2025', confidence: 'official', note: '22,108 births, the fewest on record, and 32,074 deaths on the right bank. Transnistria recorded 1,837 births and 5,850 deaths in 2025 by its own count.', source: NBS_POP_2026 },
      { label: 'Net migration', value: '−12,900', year: '2025', confidence: 'computed', note: 'Population change of about −22,900 minus the natural decrease of 9,966: more people leave than arrive, mostly working-age people going to Romania, Italy, Russia and Germany. A residual, not a survey count.', source: NBS_POP_2026 },
      { label: 'Median age', value: '41.3 years', year: '2025', confidence: 'official', note: 'Half the people are older. A fast-ageing country, with many young adults living abroad. Excludes the Transnistrian region.', source: EUROSTAT_AGE },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2025',
        confidence: 'computed',
        source: EUROSTAT_AGE,
        note: 'On 1 January 2025. Ages 15–64 are what is left after under-15s (19.3%) and 65+ (18.2%). Excludes the Transnistrian region.',
        segments: [
          { label: 'Under 15', value: 19.3, color: '#7da64a' },
          { label: '15–64', value: 62.5, color: '#c98b3a' },
          { label: '65+', value: 18.2, color: '#8c3b2e' },
        ],
      },
    ],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      { ...shared['Human Development Index'] },
      { ...shared['Life expectancy'], note: 'World Bank figure. The statistics office gives 72.8 years for 2025 on the right bank: 68.4 for men and 77.2 for women, a nine-year gap.' },
      { label: 'Minimum wage', value: '€313 / month', year: '2026', confidence: 'official', note: '6,300 lei a month for a full schedule of 169 hours, up 15% from 5,500 lei in 2025 (set by the Government on 17 December 2025). Converted at 20.12 lei per euro.', source: MIN_WAGE },
      { label: 'Monthly pay', value: '€813', year: '2025', confidence: 'official', note: 'Average gross monthly earnings of 16,355 lei in the fourth quarter of 2025, up 8.9% on a year earlier; converted at 20.12 lei per euro. It is a late-year quarter, so the full-year average is lower. Excludes the Transnistrian region.', source: NBS_PAY },
      { label: 'At risk of poverty', value: '31.1%', year: '2025', confidence: 'official', note: 'This is the national absolute poverty rate (consumption below 3,764 lei per person a month), not the EU’s relative measure, which Moldova does not publish in final form. A new method lowered the figure by about 3 points, so earlier years are not comparable; 15.1% fall below the extreme-poverty line.', source: NBS_POVERTY },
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
      'The 2024 census counted 76.7% Moldovans, 8.0% Romanians, 5.1% Ukrainians, 4.0% Gagauz, 3.4% Russians and 1.6% Bulgarians; whether to call oneself Moldovan or Romanian is itself a political choice. Foreign citizens are few. The bar and counts follow citizenship and birth abroad; the census covers the right bank, while the Transnistrian region (about 0.4 million people, with large Russian, Ukrainian and Moldovan communities) counts its own.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2024',
        confidence: 'computed',
        source: WIKI_DEMO,
        note: '24,437 foreign citizens out of about 2.4 million residents in 2024; the rest hold Moldovan citizenship, many of them also another passport (Romanian citizenship is held by a large part of the population and is not separated here).',
        segments: [
          { label: 'Moldovan', value: 99.0, color: '#2f6b5a' },
          { label: 'Foreign', value: 1.0, color: '#d9b23d' },
        ],
      },
      {
        title: 'Religion',
        year: '2024',
        confidence: 'official',
        pie: true,
        source: CENSUS_2024,
        note: '2024 census: Orthodox 94.3%; Baptists 1.1%, Jehovah’s Witnesses 0.7%, Old Believers 0.2% and Catholics 0.1% are combined as other Christian; Muslims 0.1%; no religion 1.5%. Other and unstated is what remains (2.0%).',
        segments: [
          { label: 'Orthodox', value: 94.3, color: '#a8a27a', icon: 'christian' },
          { label: 'Other Christian', value: 2.1, color: '#4f6b7a', icon: 'protestant' },
          { label: 'Muslim', value: 0.1, color: '#2f6b5a', icon: 'muslim' },
          { label: 'Other & unstated', value: 2.0, color: '#c98b3a', icon: 'other' },
          { label: 'No religion', value: 1.5, color: '#c9b99a', icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '24,437 (1.0%)', year: '2024', confidence: 'estimate', note: 'Foreign citizens registered by the Office for Migration and Asylum, including Transnistria, as listed by Wikipedia; the original table was not read. Refugees from Ukraine, who passed 100,000 in 2022, are mostly temporary and not all counted here.', source: WIKI_DEMO },
      { label: 'Born abroad', value: '6.2%', year: '2024', confidence: 'estimate', note: 'Share of residents born outside Moldova (UN migrant stock, via Wikipedia); many were born in other Soviet republics (Ukraine, Russia) before 1991 and hold Moldovan citizenship.', source: WIKI_DEMO },
      { label: 'Largest foreign group', value: 'Ukraine, 6,749', year: '2024', confidence: 'estimate', note: 'Foreign citizens by nationality in 2024 (Office for Migration and Asylum, via Wikipedia): Ukraine, Russia, Turkey, India, Romania.', source: WIKI_DEMO },
    ],
    items: [
      { name: 'Ukraine', detail: '6,749 foreign citizens (2024)' },
      { name: 'Russia', detail: '6,210 foreign citizens (2024)' },
      { name: 'Turkey', detail: '1,379 foreign citizens (2024)' },
      { name: 'India', detail: '1,377 foreign citizens (2024)' },
      { name: 'Romania', detail: '1,265 foreign citizens (2024)' },
    ],
  },
];
