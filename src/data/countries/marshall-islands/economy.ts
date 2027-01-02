import type { StatSection } from '../../types';
import { shared } from './shared';

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      shared['GDP'],
      shared['GDP per capita'],
      shared['GDP growth'],
      { label: 'Unemployment', value: 'No comparable figure', confidence: 'unavailable' },
      shared['Inflation'],
      shared['Exports'],
      shared['Public debt'],
      shared['Budget balance'],
      { label: 'Credit rating', value: 'No comparable figure', confidence: 'unavailable' },
      {
        label: 'Currency',
        value: 'US dollar',
        confidence: 'official',
        source: {
          name: 'World Factbook · Marshall Islands',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/rm.json',
        },
      },
    ],
  },
  { title: 'Spending', stats: [shared['Military spending'], shared['Education spending'], shared['Health spending']] },
  {
    title: 'Industry & trade',
    stats: [],
    intro: 'Major goods exports include ships, refined petroleum, fish, natural gas, stone processing machines (2023).',
    bars: [
      {
        title: 'What it makes',
        source: {
          name: 'World Bank · What it makes',
          url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=mh',
        },
        year: '2025',
        note: 'Shares of reported sector output, excluding unallocated taxes and subsidies.',
        confidence: 'computed',
        pie: true,
        segments: [
          { label: 'Services', value: 65.1, color: '#ab9f78' },
          { label: 'Agriculture', value: 18.1, color: '#6c805f' },
          { label: 'Industry', value: 16.8, color: '#904c3d' },
        ],
      },
      {
        title: 'What it exports',
        source: {
          name: 'World Factbook · Marshall Islands',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/rm.json',
        },
        segments: [],
        pie: true,
        confidence: 'estimate',
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      { label: 'Power produced', value: 'No comparable figure', confidence: 'unavailable' },
      { label: 'Power per capita', value: 'No comparable figure', confidence: 'unavailable' },
      { label: 'Renewable electricity', value: 'No comparable figure', confidence: 'unavailable' },
      { label: 'Energy use per capita', value: 'No comparable figure', confidence: 'unavailable' },
      shared['CO2 per capita'],
      { label: 'Top power source', value: 'No comparable figure', confidence: 'unavailable' },
      {
        label: 'Nuclear reactors',
        value: 'None',
        confidence: 'official',
        source: {
          name: 'IAEA · Power Reactor Information System',
          url: 'https://pris.iaea.org/PRIS/WorldStatistics/OperationalReactorsByCountry.aspx',
        },
      },
      { label: 'Power imports', value: 'No comparable figure', confidence: 'unavailable' },
    ],
    bars: [
      {
        title: 'Where power comes from',
        source: {
          name: 'World Factbook · Marshall Islands',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/rm.json',
        },
        segments: [],
        pie: true,
        confidence: 'estimate',
      },
    ],
  },
  {
    title: 'Great companies',
    stats: [
      { label: 'Top 5 firms', value: 'No comparable figure', confidence: 'unavailable' },
      { label: 'Large firms', value: 'No comparable figure', confidence: 'unavailable' },
    ],
    bars: [
      {
        title: 'Who makes the business economy',
        source: {
          name: 'World Factbook · Marshall Islands',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/rm.json',
        },
        segments: [],
        pie: true,
        confidence: 'estimate',
      },
    ],
  },
];
