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
        value: '-23,156',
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
      {
        label: 'At risk of poverty',
        value: '32.8% at the national poverty line',
        confidence: 'estimate',
        source: { name: 'World Bank · At risk of poverty', url: 'https://data.worldbank.org/indicator/SI.POV.NAHC' },
        year: '2023',
      },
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
        value: '272,481',
        confidence: 'estimate',
        source: {
          name: 'UN DESA · International Migrant Stock 2024 via Our World in Data',
          url: 'https://ourworldindata.org/grapher/migrant-stock-total',
        },
        year: '2024',
      },
      {
        label: 'Largest foreign group',
        value: 'Israel',
        confidence: 'estimate',
        source: {
          name: 'UN DESA · International Migrant Stock 2024 via Our World in Data',
          url: 'https://ourworldindata.org/grapher/migrant-stock-total',
        },
        year: '2024',
        note: 'By migrant origin, not citizenship. Only individually reported origins are ranked.',
      },
    ],
    intro:
      'The reported places of origin in the UN migrant stock estimates for 2024. The UN uses citizenship where birthplace is unavailable.',
    items: [
      { name: 'Israel', detail: '62,857 residents by origin' },
      { name: 'Jordan', detail: '59,477 residents by origin' },
      { name: 'Saudi Arabia', detail: '24,923 residents by origin' },
      { name: 'Egypt', detail: '21,564 residents by origin' },
      { name: 'Kuwait', detail: '19,583 residents by origin' },
    ],
    bars: [
      {
        title: 'Residents by citizenship',
        source: {
          name: 'UN DESA · International Migrant Stock 2024 via Our World in Data',
          url: 'https://ourworldindata.org/grapher/migrant-stock-total',
        },
        segments: [],
        pie: true,
        confidence: 'estimate',
      },
      {
        title: 'Religion',
        source: {
          name: 'Pew Research Center, Religious Composition by Country 2010–2020 (2025)',
          url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/',
        },
        segments: [
          { label: 'Christian', value: 1, color: '#6c805f' },
          { label: 'Muslim', value: 99, color: '#904c3d' },
        ],
        pie: true,
        confidence: 'estimate',
        year: '2020',
      },
    ],
  },
];
