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
        value: '+360',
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
        value: '€480',
        year: '2024',
        confidence: 'computed',
        note: 'December 2024 national floor. ILOSTAT multiplies the hourly rate by 48 hours and 4.33 weeks. Converted using the World Bank annual average of €0.92389 per US dollar.',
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
        value: '68,706',
        confidence: 'estimate',
        source: {
          name: 'UN DESA · International Migrant Stock 2024 via Our World in Data',
          url: 'https://ourworldindata.org/grapher/migrant-stock-total',
        },
        year: '2024',
      },
      {
        label: 'Largest foreign group',
        value: 'Guatemala',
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
      { name: 'Guatemala', detail: '29,643 residents by reported origin, 2024' },
      { name: 'El Salvador', detail: '11,092 residents by reported origin, 2024' },
      { name: 'Honduras', detail: '10,835 residents by reported origin, 2024' },
      { name: 'United States', detail: '5,146 residents by reported origin, 2024' },
      { name: 'Mexico', detail: '4,426 residents by reported origin, 2024' },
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
          { label: 'Christian', value: 74.4, color: '#9c5039' },
          { label: 'Unaffiliated', value: 15.4, color: '#4e7390' },
          { label: 'Other', value: 10.3, color: '#847868' },
        ],
        pie: true,
        confidence: 'estimate',
        year: '2020',
      },
    ],
  },
];
