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
        value: '-2,127',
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
        value: '€112 / month',
        year: '2024',
        confidence: 'computed',
        note: 'Singular national minimum wage. ILOSTAT monthly equivalent converted at the World Bank annual average of €0.92389 per US dollar.',
        source: {
          name: 'ILOSTAT · Monthly minimum wage by currency',
          url: 'https://rplumber.ilo.org/data/indicator/?id=EAR_INEE_CUR_NB_A&type=label&format=.csv',
        },
      },
      { label: 'Monthly pay', value: 'No comparable figure', confidence: 'unavailable' },
      {
        label: 'At risk of poverty',
        value: '46.1% at the national poverty line',
        confidence: 'estimate',
        source: { name: 'World Bank · At risk of poverty', url: 'https://data.worldbank.org/indicator/SI.POV.NAHC' },
        year: '2024',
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
        value: '12,449',
        confidence: 'estimate',
        source: {
          name: 'UN DESA · International Migrant Stock 2024 via Our World in Data',
          url: 'https://ourworldindata.org/grapher/migrant-stock-total',
        },
        year: '2024',
      },
      {
        label: 'Largest foreign group',
        value: 'Madagascar',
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
      { name: 'Madagascar', detail: '9,569 residents by origin' },
      { name: 'Reunion', detail: '842 residents by origin' },
      { name: 'France', detail: '477 residents by origin' },
      { name: 'Tanzania', detail: '142 residents by origin' },
      { name: 'Kenya', detail: '74 residents by origin' },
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
        segments: [{ label: 'Muslim', value: 98.8, color: '#904c3d' }],
        pie: true,
        confidence: 'estimate',
        year: '2020',
      },
    ],
  },
];
