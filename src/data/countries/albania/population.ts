import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const CENSUS_2023_RELIGION: Source = {
  name: 'INSTAT Census 2023, religion table (via Wikipedia: Demographics of Albania)',
  url: 'https://en.wikipedia.org/wiki/Demographics_of_Albania',
};
const CENSUS_2023: Source = {
  name: 'INSTAT, Census of Population and Housing 2023, main results',
  url: 'https://www.instat.gov.al/media/14303/cens-2023.pdf',
};
const INSTAT_FOREIGN: Source = {
  name: 'INSTAT, Foreigners in Albania 2025',
  url: 'https://www.instat.gov.al/media/dk2bqjcm/foreigners-in-albania-2025.pdf',
};

const RELIGION_COLORS = {
  muslim: '#2f6b5a', catholic: '#7a2e3a', orthodox: '#4f6b7a', bektashi: '#c98b3a',
  none: '#c9b99a', other: '#a8a27a',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      shared['Population'],
      { ...shared['Births minus deaths'], note: 'Fertility is about 1.3 children per woman, well below replacement.' },
      { ...shared['Net migration'], note: 'More people left than arrived. Young Albanians go to Italy, Greece, Germany and the UK. Total population change was about −27,400.' },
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
      { ...shared['Human Development Index'], note: 'High, but among the lowest in Europe.' },
      { ...shared['Life expectancy'], note: 'About the same as the EU average of the early 2000s.' },
      { ...shared['Minimum wage'], note: 'Set at ALL 50,000 a month from 1 January 2026.' },
      { label: 'Monthly pay', value: '€857', year: '2025', confidence: 'computed', note: 'Average gross monthly wage in 2025, ALL 84,100 (mean of the four quarters), converted at ALL 98.09 per euro (2025 average, World Bank). Formal-sector employees only.', source: { name: 'INSTAT, wage statistics, Q1 2026 (with 2025 quarters)', url: 'https://www.instat.gov.al/media/nxshgser/statistikat-e-pagave-t1-2026.pdf' } },
      { ...shared['At risk of poverty'], note: 'Below 60% of median income (EU definition).' },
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
