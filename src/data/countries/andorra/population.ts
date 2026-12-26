import type { StatSection, Source } from '../../types';
import { shared, sharedCharts } from './shared';

const AEX: Source = {
  name: 'Government of Andorra, Andorra in Figures 2025',
  url: 'https://www.ccis.ad/wp-content/uploads/2026/12/AeX_2025_202601216_ENG.pdf',
};
const RESIDENTS_2026: Source = {
  name: 'Diari d’Andorra: residents by nationality, 31 October 2026 (Department of Statistics)',
  url: 'https://www.diariandorra.ad/nacional/261112/andorra-registra-90-271-habitants-amb-increment-poblacio-colombiana-i-peruana_208612.html',
};
const POVERTY: Source = {
  name: 'Diari d’Andorra: living conditions survey 2025',
  url: 'https://www.diariandorra.ad/nacional/261222/risc-pobresa-baixa-fins-13-3-andorra-augmenta-privacio-material-severa_211608.html',
};
const FACTBOOK: Source = {
  name: 'CIA World Factbook, Andorra',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/an.json',
};

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      { ...shared['Population'], note: 'The national register counted 89,058 at the end of 2025 and 90,271 in October 2026.' },
      shared['Births minus deaths'],
      shared['Net migration'],
      shared['Median age'],
    ],
    bars: [
      sharedCharts['Age structure'],
    ],
  },
  {
    title: 'Standard of living',
    livingTier: true,
    stats: [
      shared['Human Development Index'],
      shared['Life expectancy'],
      { label: 'Minimum wage', value: '€1,569 / mo', year: '2026', confidence: 'official', note: 'Gross, from 1 July 2026 (€1,525 before).', source: { name: 'Fein Andorra, wages in 2026', url: 'https://feinandorra.com/guies/sous-a-andorra/' } },
      { label: 'Monthly pay', value: '€2,685', year: '2025', confidence: 'official', note: 'Average gross wage. Banking pulls it up; the middle wage is lower.', source: AEX },
      { label: 'At risk of poverty', value: '13.3%', year: '2025', confidence: 'official', note: 'After benefits. It was 16.4% a year earlier.', source: POVERTY },
    ],
  },
  {
    title: 'Safety & fairness',
    stats: [
      { ...shared['Murder rate'], note: 'With so few people, a single case moves the rate sharply.' },
      { ...shared['Rich–poor gap'], note: 'No income-inequality figure in the world series. Andorra’s own survey uses its own basis.' },
      { ...shared['House price rise'], note: 'Estate agents report an average of €4,373 per m² in 2025, up about 13% in a year. Housing is the main political issue.' },
      { ...shared['Corruption'], note: 'Andorra is not scored by Transparency International’s index.' },
    ],
  },
  {
    title: 'Peoples',
    intro: 'Andorrans are a minority in their own country. Residents are counted by passport, and most newcomers come to work in shops, hotels, building and banking.',
    bars: [
      {
        title: 'Residents by citizenship', year: '2026', confidence: 'computed', source: RESIDENTS_2026,
        note: 'Share of 90,271 residents on 31 October 2026.',
        segments: [
          { label: 'Andorran', value: 44.6, color: '#2f6b5a' },
          { label: 'Spanish', value: 23.5, color: '#d9b23d' },
          { label: 'Portuguese', value: 9.1, color: '#c2557a' },
          { label: 'French', value: 4.8, color: '#4f6b7a' },
          { label: 'Other', value: 18.0, color: '#a8a27a' },
        ],
      },
      {
        title: 'Religion', year: '2020', confidence: 'estimate', pie: true, source: FACTBOOK,
        note: 'No official count of faiths exists. Christians are overwhelmingly Roman Catholic.',
        segments: [
          { label: 'Christian', value: 89.5, color: '#a8a27a', icon: 'christian' },
          { label: 'Other religions', value: 8.8, color: '#c98b3a', icon: 'other' },
          { label: 'No religion', value: 1.7, color: '#c9b99a', icon: 'none' },
        ],
      },
    ],
    stats: [
      { label: 'Foreign residents', value: '50,033 (55.4%)', year: '2026', confidence: 'computed', note: '90,271 residents minus 40,238 Andorran citizens (31 October 2026).', source: RESIDENTS_2026 },
      { label: 'Born abroad', value: 'About 68%', year: '2024', confidence: 'estimate', note: 'Only about a third of residents were born in Andorra, including many who now hold its passport.', source: FACTBOOK },
      { label: 'Largest foreign group', value: 'Spanish, 21,219', year: '2026', confidence: 'official', note: '23.5% of all residents.', source: RESIDENTS_2026 },
    ],
    items: [
      { name: 'Spain', detail: '21,219 residents (31 Oct 2026)' },
      { name: 'Portugal', detail: '8,250 residents, the only large group that shrank' },
      { name: 'France', detail: '4,296 residents' },
      { name: 'Argentina', detail: '3,362 residents' },
      { name: 'Colombia', detail: '1,875 residents' },
    ],
  },
];
