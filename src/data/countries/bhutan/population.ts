import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const population: StatSection[] = [
  {
    title: 'Census',
    stats: [
      shared['Population'],
      shared['Births minus deaths'],
      {
        label: 'Net migration',
        value: '+455',
        confidence: 'estimate',
        source: { name: 'World Bank · Net migration', url: 'https://data.worldbank.org/indicator/SM.POP.NETM' },
        year: '2025',
      },
      shared['Median age'],
    ],
    bars: [sharedCharts['Age structure']],
  },
  {
    title: 'Standard of living',
    stats: [
      shared['Human Development Index'],
      shared['Life expectancy'],
      { label: 'Minimum wage', value: 'No comparable figure', confidence: 'unavailable' },
      { label: 'Monthly pay', value: 'No comparable figure', confidence: 'unavailable' },
      { label: 'At risk of poverty', value: 'No comparable figure', confidence: 'unavailable' },
    ],
  },
  {
    title: 'Safety & fairness',
    stats: [shared['Murder rate'], shared['Rich–poor gap'], shared['House price rise'], shared['Corruption']],
  },
  {
    title: 'Peoples',
    stats: [
      { label: 'Foreign residents', value: 'No comparable figure', confidence: 'unavailable' },
      {
        label: 'Born abroad',
        value: '55,705',
        confidence: 'estimate',
        source: {
          name: 'UN DESA · International Migrant Stock 2024 via Our World in Data',
          url: 'https://ourworldindata.org/grapher/migrant-stock-total',
        },
        year: '2024',
      },
      {
        label: 'Largest foreign group',
        value: 'India',
        confidence: 'estimate',
        source: {
          name: 'UN DESA · International Migrant Stock 2024 via Our World in Data',
          url: 'https://ourworldindata.org/grapher/migrant-stock-total',
        },
        year: '2024',
        note: 'The 2024 UN figures rank places of origin. Birthplace is used where available, with citizenship as a fallback.',
      },
    ],
    intro:
      'The five largest reported places of origin in the UN migrant stock estimates for 2024. The UN uses citizenship where birthplace is unavailable.',
    items: [
      { name: 'India', detail: '48,810 residents by reported origin, 2024' },
      { name: 'China', detail: '986 residents by reported origin, 2024' },
      { name: 'Nepal', detail: '780 residents by reported origin, 2024' },
      { name: 'United States', detail: '147 residents by reported origin, 2024' },
      { name: 'Japan', detail: '137 residents by reported origin, 2024' },
    ],
    bars: [
      { title: 'Residents by citizenship', segments: [], pie: true, confidence: 'estimate' },
      {
        title: 'Religion',
        source: {
          name: 'Pew Research Center, Religious Composition by Country 2010–2020 (2025)',
          url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/',
        },
        segments: [
          { label: 'Hindu', value: 22.1, color: '#c49445' },
          { label: 'Buddhist', value: 75.3, color: '#7f6685' },
          { label: 'Other', value: 1.3, color: '#847868' },
        ],
        pie: true,
        confidence: 'estimate',
        year: '2020',
      },
    ],
  },
];
