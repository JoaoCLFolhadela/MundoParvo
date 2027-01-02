import type { StatSection } from '../../types';
import { shared, sharedCharts } from './shared';

export const economy: StatSection[] = [
  {
    title: 'Treasury',
    stats: [
      shared['GDP'],
      shared['GDP per capita'],
      shared['GDP growth'],
      shared['Unemployment'],
      shared['Inflation'],
      shared['Exports'],
      { label: 'Public debt', value: 'No comparable figure', confidence: 'unavailable' },
      { label: 'Budget balance', value: 'No comparable figure', confidence: 'unavailable' },
      { label: 'Credit rating', value: 'No comparable figure', confidence: 'unavailable' },
      {
        label: 'Currency',
        value: 'Israeli new shekel, Jordanian dinar and US dollar',
        confidence: 'official',
        source: {
          name: 'World Factbook · West Bank',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/we.json',
        },
      },
    ],
  },
  { title: 'Spending', stats: [shared['Military spending'], shared['Education spending'], shared['Health spending']] },
  {
    title: 'Industry & trade',
    stats: [],
    intro: '',
    bars: [
      {
        title: 'What it makes',
        source: {
          name: 'World Bank · What it makes',
          url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=ps',
        },
        year: '2024',
        note: 'Shares of reported sector output, excluding unallocated taxes and subsidies.',
        confidence: 'computed',
        pie: true,
        segments: [
          { label: 'Services', value: 73.5, color: '#ab9f78' },
          { label: 'Industry', value: 19.8, color: '#904c3d' },
          { label: 'Agriculture', value: 6.7, color: '#6c805f' },
        ],
      },
      {
        title: 'What it exports',
        source: {
          name: 'World Bank · What it exports',
          url: 'https://data.worldbank.org/indicator/TX.VAL.MANF.ZS.UN?locations=ps',
        },
        year: '2023',
        note: 'Merchandise exports only.',
        confidence: 'computed',
        pie: true,
        segments: [
          { label: 'Manufactures', value: 63.3, color: '#904c3d' },
          { label: 'Food', value: 21.4, color: '#6c805f' },
          { label: 'Ores & metals', value: 14.4, color: '#ab7638' },
          { label: 'Farm raw materials', value: 0.8, color: '#ab9f78' },
          { label: 'Fuels', value: 0.1, color: '#517b8c' },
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
        value: 'Oil, 60.6%',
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
          name: 'World Factbook · West Bank',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/we.json',
        },
        segments: [],
        pie: true,
        confidence: 'estimate',
      },
    ],
  },
];
