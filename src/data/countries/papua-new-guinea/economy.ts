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
      shared['Public debt'],
      shared['Budget balance'],
      {
        label: 'Credit rating',
        value: 'B+',
        confidence: 'estimate',
        source: { name: 'Countryeconomy · Sovereign Ratings List', url: 'https://countryeconomy.com/ratings' },
        year: '2026',
        note: 'Fitch sovereign rating in the December 2026 snapshot.',
      },
      {
        label: 'Currency',
        value: 'Kina',
        confidence: 'official',
        source: {
          name: 'World Factbook · Papua New Guinea',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/pp.json',
        },
      },
    ],
  },
  { title: 'Spending', stats: [shared['Military spending'], shared['Education spending'], shared['Health spending']] },
  {
    title: 'Industry & trade',
    stats: [],
    intro: 'Major goods exports include natural gas, gold, copper ore, palm oil, nickel (2023).',
    bars: [
      {
        title: 'What it makes',
        source: {
          name: 'World Bank · What it makes',
          url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=pg',
        },
        year: '2025',
        note: 'Shares of reported sector output, excluding unallocated taxes and subsidies.',
        confidence: 'computed',
        pie: true,
        segments: [
          { label: 'Services', value: 40.9, color: '#ab9f78' },
          { label: 'Industry', value: 40.8, color: '#904c3d' },
          { label: 'Agriculture', value: 18.3, color: '#6c805f' },
        ],
      },
      {
        title: 'What it exports',
        source: {
          name: 'World Bank · What it exports',
          url: 'https://data.worldbank.org/indicator/TX.VAL.MANF.ZS.UN?locations=pg',
        },
        year: '2024',
        note: 'Merchandise exports only.',
        confidence: 'computed',
        pie: true,
        segments: [
          { label: 'Fuels', value: 45.9, color: '#517b8c' },
          { label: 'Ores & metals', value: 32.2, color: '#ab7638' },
          { label: 'Food', value: 15.7, color: '#6c805f' },
          { label: 'Other goods', value: 2.7, color: '#9e8d92' },
          { label: 'Manufactures', value: 1.8, color: '#904c3d' },
          { label: 'Farm raw materials', value: 1.7, color: '#ab9f78' },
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
        value: 'Oil, 57.1%',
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
          name: 'World Factbook · Papua New Guinea',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/pp.json',
        },
        segments: [],
        pie: true,
        confidence: 'estimate',
      },
    ],
  },
];
