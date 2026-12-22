import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const CENSUS_2023_RELIGION: Source = {
  name: 'INSTAT Census 2023, religion table (via Wikipedia: Demographics of Albania)',
  url: 'https://en.wikipedia.org/wiki/Demographics_of_Albania',
};
const CENSUS_2023: Source = {
  name: 'INSTAT, Census of Population and Housing 2023, main results',
  url: 'https://www.instat.gov.al/media/14303/cens-2023.pdf',
};
const EUROSTAT_POVERTY: Source = {
  name: 'Eurostat (ilc_li02), at-risk-of-poverty rate, 2025',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/ilc_li02/default/table',
};
const INSTAT_POP_2026: Source = {
  name: 'INSTAT, Population on 1 January 2026',
  url: 'https://www.instat.gov.al/media/eixp0cg0/population-on-1-st-january-2026.pdf',
};
const INSTAT_DEMO: Source = {
  name: 'INSTAT, Demographic indicators, 2025',
  url: 'https://www.instat.gov.al/media/oyynv1qf/demographic-indicators-year-2025-and-q1.pdf',
};
const ACQJ: Source = {
  name: 'ACQJ, Albania continues to shrink (INSTAT 2025 migration figures)',
  url: 'https://acqj.al/en/shqiperia-vazhdon-te-tkurret-humbi-mbi-28-mije-banore-ne-2025/',
};
const INSTAT_WAGES: Source = {
  name: 'INSTAT, Wage statistics Q1 2026',
  url: 'https://www.instat.gov.al/en/themes/labour-market-and-education/wages/publications/2026/wage-statistics-q1-2026/',
};
const WAGEINDICATOR: Source = {
  name: 'WageIndicator, minimum wage updated in Albania from 1 January 2026',
  url: 'https://wageindicator.org/work/minimum-wage/updates/2026/minimum-wage-updated-in-albania-from-01-january-2026-january-01-2026/',
};
const INSTAT_FOREIGN: Source = {
  name: 'INSTAT, Foreigners in Albania 2025',
  url: 'https://www.instat.gov.al/media/dk2bqjcm/foreigners-in-albania-2025.pdf',
};

const FX = 'Converted at the 2025 average of 98.086 lek per euro.';

const RELIGION_COLORS = {
  muslim: '#2f6b5a', catholic: '#7a2e3a', orthodox: '#4f6b7a', bektashi: '#c98b3a',
  none: '#c9b99a', other: '#a8a27a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'The population was about 2.33 million on 1 January 2026 (−1.16% in a year).' },
      {
        label: 'Births minus deaths', value: '+1,147', year: '2025', confidence: 'official',
        note: '22,541 births minus 21,394 deaths, the smallest surplus on record. Fertility is about 1.3 children per woman, well below replacement.',
        source: INSTAT_DEMO,
      },
      {
        label: 'Net migration', value: '−28,531', year: '2025', confidence: 'official',
        note: 'More people left than arrived. Young Albanians go to Italy, Greece, Germany and the UK. Total population change was about −27,400.',
        source: ACQJ,
      },
      {
        label: 'Median age', value: '45.0 years', year: '2026', confidence: 'official',
        note: 'Half the people are older. On 1 January 2026, up from 44.3 a year earlier.',
        source: INSTAT_POP_2026,
      },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2026',
        confidence: 'computed',
        source: INSTAT_POP_2026,
        note: 'On 1 January 2026. Worked out from INSTAT\'s dependency ratios (23.7% young, 35.7% old).',
        segments: [
          { label: 'Under 15', value: 14.9, color: '#7da64a' },
          { label: '15–64', value: 62.7, color: '#c98b3a' },
          { label: '65+', value: 22.4, color: '#8c3b2e' },
        ],
      },
    ],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      { ...shared['Human Development Index'], note: 'High, but among the lowest in Europe.' },
      { ...shared['Life expectancy'], note: 'About the same as the EU average of the early 2000s.' },
      {
        label: 'Minimum wage', value: '€510 a month', year: '2026', confidence: 'computed',
        note: `ALL 50,000 a month from 1 January 2026, up from ALL 40,000. ${FX}`,
        source: WAGEINDICATOR,
      },
      {
        label: 'Monthly pay', value: '€919', year: '2026', confidence: 'computed',
        note: `Average gross pay of ALL 90,119 a month in Q1 2026 (+9.6% on a year earlier), employees in the formal sector. Mean, not median, and gross; net pay is lower. ${FX}`,
        source: INSTAT_WAGES,
      },
      {
        label: 'At risk of poverty', value: '19.0%', year: '2025', confidence: 'official',
        note: 'Below 60% of median income (EU definition). INSTAT reported 19.2% for 2024.',
        source: EUROSTAT_POVERTY,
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
      'Albania is among the most homogeneous countries in Europe: the 2023 census found 91.0% Albanian, with 2.8% another ethnicity and the rest not stating one. The foreign-resident count is small but growing fast.',
    bars: [
      {
        title: 'Residents by citizenship',
        year: '2025',
        confidence: 'computed',
        source: INSTAT_FOREIGN,
        note: 'Residence-permit holders (32,163) are about 1.4% of 2.33 million people; the rest are Albanian citizens. Permit holders do not include short-stay visitors.',
        segments: [
          { label: 'Albanian', value: 98.6, color: '#2f6b5a' },
          { label: 'Foreign', value: 1.4, color: '#d9b23d' },
        ],
      },
      {
        title: 'Religion',
        year: '2023',
        confidence: 'computed',
        pie: true,
        source: CENSUS_2023_RELIGION,
        note: 'Census 2023, with the 15.8% who gave no answer or had no data left out and the rest scaled to 100%. All residents: Sunni Muslim 45.9, Bektashi 4.8, Catholic 8.4, Orthodox 7.2, Evangelical 0.4, atheist 3.6, believers without a denomination 13.8. All religion was banned in 1967–1990.',
        segments: [
          { label: 'Muslim', value: 54.4, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Catholic', value: 10.0, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Orthodox', value: 8.6, color: RELIGION_COLORS.orthodox, icon: 'christian' },
          { label: 'Bektashi & other', value: 6.4, color: RELIGION_COLORS.bektashi, icon: 'other' },
          { label: 'Believer, no church', value: 16.4, color: '#b59a6a', icon: 'other' },
          { label: 'No religion', value: 4.2, color: RELIGION_COLORS.none, icon: 'none' },
        ],
      },
    ],
    stats: [
      {
        label: 'Foreign residents', value: '32,163 (1.4%)', year: '2025', confidence: 'official',
        note: 'Foreigners with a valid residence permit at the end of 2025, up 46.6% in a year. 52.9% are from Europe.',
        source: INSTAT_FOREIGN,
      },
      {
        label: 'Born abroad', value: '1.7%', year: '2023', confidence: 'official',
        note: 'Share of residents born outside Albania in the 2023 census. About 46% of them were born in Greece and 17% in Italy.',
        source: CENSUS_2023,
      },
      {
        label: 'Largest foreign group', value: 'Kosovo, 6,284', year: '2025', confidence: 'official',
        note: '19.5% of permit holders. Italy follows with 4,065, then India 2,886 and the Philippines 2,401 (workers in call centres and services).',
        source: INSTAT_FOREIGN,
      },
    ],
    items: [
      { name: 'Kosovo', detail: '6,284 permit holders (end 2025)' },
      { name: 'Italy', detail: '4,065 permit holders (end 2025)' },
      { name: 'India', detail: '2,886 permit holders (end 2025)' },
      { name: 'Philippines', detail: '2,401 permit holders (end 2025)' },
      { name: 'All others', detail: '16,527 permit holders (51.4%); fifth place not itemised in the source checked' },
    ],
  },
];
