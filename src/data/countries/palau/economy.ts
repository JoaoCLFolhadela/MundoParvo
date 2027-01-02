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
          name: 'World Factbook · Palau',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ps.json',
        },
      },
    ],
  },
  { title: 'Spending', stats: [shared['Military spending'], shared['Education spending'], shared['Health spending']] },
  {
    title: 'Industry & trade',
    stats: [],
    intro: 'Major goods exports include ships, refined petroleum (2023).',
    bars: [
      {
        title: 'What it makes',
        source: {
          name: 'World Bank · What it makes',
          url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=pw',
        },
        year: '2025',
        note: 'Shares of reported sector output, excluding unallocated taxes and subsidies.',
        confidence: 'computed',
        pie: true,
        segments: [
          { label: 'Services', value: 81.2, color: '#ab9f78' },
          { label: 'Industry', value: 15.8, color: '#904c3d' },
          { label: 'Agriculture', value: 3.0, color: '#6c805f' },
        ],
      },
      {
        title: 'What it exports',
        source: {
          name: 'World Bank · What it exports',
          url: 'https://data.worldbank.org/indicator/TX.VAL.MANF.ZS.UN?locations=pw',
        },
        year: '2017',
        note: 'Merchandise exports only.',
        confidence: 'computed',
        pie: true,
        segments: [
          { label: 'Manufactures', value: 74.1, color: '#904c3d' },
          { label: 'Food', value: 21.8, color: '#6c805f' },
          { label: 'Ores & metals', value: 3.4, color: '#ab7638' },
          { label: 'Fuels', value: 0.5, color: '#517b8c' },
          { label: 'Farm raw materials', value: 0.2, color: '#ab9f78' },
        ],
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
          name: 'World Factbook · Palau',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ps.json',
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
          name: 'World Factbook · Palau',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ps.json',
        },
        segments: [],
        pie: true,
        confidence: 'estimate',
      },
    ],
  },
];
