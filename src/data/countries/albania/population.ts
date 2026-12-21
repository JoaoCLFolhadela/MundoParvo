import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const INSTAT_DEMO: Source = {
  name: 'INSTAT, Demographic indicators, 2025',
  url: 'https://www.instat.gov.al/media/oyynv1qf/demographic-indicators-year-2025-and-q1.pdf',
};
const ACQJ: Source = {
  name: 'ACQJ, Albania continues to shrink (INSTAT 2025 migration figures)',
  url: 'https://acqj.al/en/shqiperia-vazhdon-te-tkurret-humbi-mbi-28-mije-banore-ne-2025/',
};
const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/al.json',
};
const INSTAT_WAGES: Source = {
  name: 'INSTAT, Wage statistics Q1 2026',
  url: 'https://www.instat.gov.al/en/themes/labour-market-and-education/wages/publications/2026/wage-statistics-q1-2026/',
};
const WAGEINDICATOR: Source = {
  name: 'WageIndicator, minimum wage updated in Albania from 1 January 2026',
  url: 'https://wageindicator.org/work/minimum-wage/updates/2026/minimum-wage-updated-in-albania-from-01-january-2026-january-01-2026/',
};
const INSTAT_SILC: Source = {
  name: 'INSTAT, Income and living conditions (SILC) 2024',
  url: 'https://www.instat.gov.al/media/gsfl5zlg/silc-2024.pdf',
};
const INSTAT_FOREIGN: Source = {
  name: 'INSTAT, Foreigners in Albania 2025',
  url: 'https://www.instat.gov.al/media/dk2bqjcm/foreigners-in-albania-2025.pdf',
};
const INSTAT_CENSUS: Source = {
  name: 'INSTAT, Population and Housing Census 2023',
  url: 'https://www.instat.gov.al/en/themes/demography-and-social-indicators/population/',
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
        label: 'Median age', value: '37.9 years', year: '2025', confidence: 'estimate',
        note: 'Half the people are older. A Factbook estimate.',
        source: FACTBOOK,
      },
    ],
    bars: [
      {
        title: 'Age structure',
        year: '2024',
        confidence: 'estimate',
        source: FACTBOOK,
        note: 'Factbook shares: under 15 18.0%, 15–64 66.9%, 65 and over 15.1% (2024 estimate).',
        segments: [
          { label: 'Under 15', value: 18.0, color: '#7da64a' },
          { label: '15–64', value: 66.9, color: '#c98b3a' },
          { label: '65+', value: 15.1, color: '#8c3b2e' },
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
        label: 'At risk of poverty', value: '19.2%', year: '2024', confidence: 'official',
        note: 'Below 60% of median income (EU definition), threshold ALL 324,336 a year for one adult. It was 19.8% in 2023.',
        source: INSTAT_SILC,
      },
    ],
  },
  {
    title: 'Peoples',
    intro:
      'Albania is among the most homogeneous countries in Europe: the 2011 census found 82.6% Albanian, with 15.5% not stating an ethnicity. The foreign-resident count is small but growing fast. Religion data are from 2011; the 2023 census results were not checked.',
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
        year: '2011',
        confidence: 'estimate',
        pie: true,
        source: FACTBOOK,
        note: 'Census 2011 via the Factbook, scaled to 100% after dropping "unspecified" 16.2%: Muslim 56.7, Catholic 10, Orthodox 6.8, Bektashi 2.1, atheist 2.5, other 5.7. All religion was banned in 1967–1990. Rounded.',
        segments: [
          { label: 'Muslim', value: 67.7, color: RELIGION_COLORS.muslim, icon: 'muslim' },
          { label: 'Catholic', value: 11.9, color: RELIGION_COLORS.catholic, icon: 'catholic' },
          { label: 'Orthodox', value: 8.1, color: RELIGION_COLORS.orthodox, icon: 'christian' },
          { label: 'Bektashi & other', value: 9.3, color: RELIGION_COLORS.bektashi, icon: 'other' },
          { label: 'No religion', value: 3.0, color: RELIGION_COLORS.none, icon: 'none' },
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
        label: 'Born abroad', value: 'Not checked', year: '2023', confidence: 'estimate',
        note: 'The foreign-born count from the 2023 census was not found in time. Many residents are returning Albanians born in Greece or Italy, so it is not the same as the foreign-citizen count.',
        source: INSTAT_CENSUS,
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
