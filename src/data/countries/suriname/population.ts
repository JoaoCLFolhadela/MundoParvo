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
        value: '−967',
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
      {
        label: 'Minimum wage',
        value: '€116',
        year: '2024',
        confidence: 'computed',
        note: 'ILOSTAT monthly equivalent converted at the World Bank annual average of €0.92389 per US dollar.',
        source: {
          name: 'ILOSTAT · Monthly minimum wage by currency',
          url: 'https://rplumber.ilo.org/data/indicator/?id=EAR_INEE_CUR_NB_A&type=label&format=.csv',
        },
      },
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
        value: '51,902',
        confidence: 'estimate',
        source: {
          name: 'UN DESA · International Migrant Stock 2024 via Our World in Data',
          url: 'https://ourworldindata.org/grapher/migrant-stock-total',
        },
        year: '2024',
      },
      {
        label: 'Largest foreign group',
        value: 'Guyana',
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
      'Four named origins and the remaining origins combined in the UN migrant stock estimates for 2024. The UN uses citizenship where birthplace is unavailable.',
    items: [
      { name: 'Guyana', detail: '14,720 residents by reported origin, 2024' },
      { name: 'Brazil', detail: '6,044 residents by reported origin, 2024' },
      { name: 'China', detail: '5,913 residents by reported origin, 2024' },
      { name: 'Netherlands', detail: '3,774 residents by reported origin, 2024' },
      { name: 'Other countries', detail: '21,451 residents across all other origins' },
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
          { label: 'Christian', value: 52.5, color: '#9c5039' },
          { label: 'Muslim', value: 13.1, color: '#6c805f' },
          { label: 'Unaffiliated', value: 8.2, color: '#4e7390' },
          { label: 'Hindu', value: 23, color: '#c49445' },
          { label: 'Other', value: 3.3, color: '#847868' },
        ],
        pie: true,
        confidence: 'estimate',
        year: '2020',
      },
    ],
  },
];
