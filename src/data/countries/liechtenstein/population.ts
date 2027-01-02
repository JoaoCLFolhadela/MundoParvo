import type { StatSection, Source } from '../../types';
import { shared } from './shared';

const POP_2025: Source = { name: 'Amt für Statistik, population 31 December 2025 (provisional)', url: 'https://www.statistikportal.li/de/publikation/bevoelkerungsstand-vorlaeufige-ergebnisse-31-dezember-2025/2025/02/v-1/p42384/pdf' };
const FIGURES: Source = { name: 'Amt für Statistik, Liechtenstein in Figures 2026', url: 'https://www.statistikportal.li/statistikportal/publications/103-liechtenstein-in-figures/2026/01/1/102.2026.01.1_02_liechtenstein-in-figures-2026.pdf' };
const CENSUS: Source = { name: 'Amt für Statistik, population census 2020', url: 'https://www.statistikportal.li/de/publikation/bevoelkerungsstruktur-2020/2020/01/v-1/p11876/pdf' };
const WAGES: Source = { name: 'Amt für Statistik, wage statistics 2024', url: 'https://www.statistikportal.li/de/publikation/loehne-2024/2024/01/v-1/p46907/pdf' };
const GOV_DATA: Source = { name: 'Government of Liechtenstein, economic and financial data 2025', url: 'https://medienportal.regierung.li/files/attachments/wirtschafts-und-finanzdaten-2025-final.pdf' };

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'The national count on 31 December 2025 was 41,237.' },
      shared['Births minus deaths'],
      shared['Net migration'],
      shared['Median age'],
    ],
    bars: [
      {
        title: 'Age structure', year: '2024', confidence: 'computed', source: FIGURES,
        note: '5,800 under 15, 26,631 aged 15 to 64 and 8,455 aged 65 or over.',
        segments: [
          { label: 'Under 15', value: 14.2, color: '#7da64a' },
          { label: '15–64', value: 65.1, color: '#c98b3a' },
          { label: '65+', value: 20.7, color: '#8c3b2e' },
        ],
      },
    ],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      shared['Human Development Index'],
      shared['Life expectancy'],
      { label: 'Minimum wage', value: 'No comparable figure', note: 'There is no national minimum wage; some trades agree their own.', confidence: 'unavailable', source: GOV_DATA },
      { label: 'Monthly pay', value: '€7,878', year: '2024', confidence: 'computed', note: 'Median gross pay of 7,401 francs a month: half earn more. Counts commuters too.', source: WAGES },
      { label: 'At risk of poverty', value: 'No comparable figure', note: 'Liechtenstein does not publish the European measure.', confidence: 'unavailable' },
    ],
  },
  {
    title: 'Safety & fairness',
    stats: [
      { ...shared['Murder rate'], note: 'With so few people, two cases make this jump. Most years have none or one.' },
      shared['Rich–poor gap'],
      shared['House price rise'],
      shared['Corruption'],
    ],
  },
  {
    title: 'Peoples',
    intro: 'A third of residents are foreigners, and most who work here cross the border each day.',
    bars: [
      {
        title: 'Residents by citizenship', year: '2025', confidence: 'computed', source: POP_2025,
        note: 'Share of 41,237 residents.',
        segments: [
          { label: 'Liechtensteiners', value: 64.7, color: '#2f6b5a' },
          { label: 'Swiss', value: 9.5, color: '#8c3b2e' },
          { label: 'Austrian', value: 5.8, color: '#d9b23d' },
          { label: 'German', value: 4.9, color: '#4f6b7a' },
          { label: 'Other', value: 15.1, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion', year: '2020', confidence: 'official', pie: true, source: CENSUS,
        note: 'Census answers. The Catholic Church is the state church.',
        segments: [
          { label: 'Catholic', value: 69.6, color: '#a8a27a', icon: 'catholic' },
          { label: 'Protestant', value: 8.1, color: '#4f6b7a', icon: 'protestant' },
          { label: 'Other Christian', value: 1.8, color: '#8a7f5a', icon: 'christian' },
          { label: 'Muslim', value: 6.0, color: '#2f6b5a', icon: 'muslim' },
          { label: 'Other or not stated', value: 4.9, color: '#c98b3a', icon: 'other' },
          { label: 'No religion', value: 9.6, color: '#c9b99a', icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '14,561 (35.3%)', year: '2025', confidence: 'official', source: POP_2025 },
      shared['Born abroad'],
      { label: 'Largest foreign group', value: 'Swiss, 3,876', year: '2024', confidence: 'official', note: '27% of foreign residents.', source: FIGURES },
    ],
    items: [
      { name: 'Switzerland', detail: '3,876 residents (end of 2024)' },
      { name: 'Austria', detail: '2,380 residents (end of 2024)' },
      { name: 'Germany', detail: '1,944 residents (end of 2024)' },
      { name: 'Italy', detail: '1,206 residents (end of 2024)' },
      { name: 'Portugal', detail: '4.6% of foreign residents (end of 2024)' },
    ],
  },
];
