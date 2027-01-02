import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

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
        value: 'Australian dollar',
        confidence: 'official',
        source: {
          name: 'World Factbook · Kiribati',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/kr.json',
        },
      },
    ],
  },
  { title: 'Spending', stats: [shared['Military spending'], shared['Education spending'], shared['Health spending']] },
  {
    title: 'Industry & trade',
    stats: [],
    intro: 'Major goods exports include fish, coconut oil (2023).',
    bars: [
      {
        title: 'What it makes',
        source: {
          name: 'World Bank · What it makes',
          url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=ki',
        },
        year: '2025',
        note: 'Shares of reported sector output, excluding unallocated taxes and subsidies.',
        confidence: 'computed',
        pie: true,
        segments: [
          { label: 'Services', value: 63.7, color: '#ab9f78' },
          { label: 'Agriculture', value: 23.8, color: '#6c805f' },
          { label: 'Industry', value: 12.5, color: '#904c3d' },
        ],
      },
      {
        title: 'What it exports',
        source: {
          name: 'World Bank · What it exports',
          url: 'https://data.worldbank.org/indicator/TX.VAL.MANF.ZS.UN?locations=ki',
        },
        year: '2021',
        note: 'Merchandise exports only.',
        confidence: 'computed',
        pie: true,
        segments: [
          { label: 'Food', value: 97.2, color: '#6c805f' },
          { label: 'Manufactures', value: 2.1, color: '#904c3d' },
          { label: 'Ores & metals', value: 0.6, color: '#ab7638' },
          { label: 'Other goods', value: 0.1, color: '#9e8d92' },
        ],
      },
    ],
  },
  {
    title: 'Energy',
    stats: [
      shared['Power produced'],
      shared['Power per capita'],
      shared['Renewable electricity'],
      shared['Energy use per capita'],
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Oil, 75%',
        confidence: 'official',
        source: {
          name: 'Our World in Data energy dataset (Ember, Energy Institute), CC BY 4.0',
          url: 'https://github.com/owid/energy-data',
        },
        year: '2024',
      },
      {
        label: 'Nuclear reactors',
        value: 'None',
        confidence: 'official',
        source: {
          name: 'IAEA · Power Reactor Information System',
          url: 'https://pris.iaea.org/PRIS/WorldStatistics/OperationalReactorsByCountry.aspx',
        },
      },
      shared['Power imports'],
    ],
    bars: [sharedCharts['Where power comes from']],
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
          name: 'World Factbook · Kiribati',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/kr.json',
        },
        segments: [],
        pie: true,
        confidence: 'estimate',
      },
    ],
  },
];
