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
      { label: 'Credit rating', value: 'No comparable figure', confidence: 'unavailable' },
      {
        label: 'Currency',
        value: 'West African CFA franc',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Togo',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/to.json',
        },
      },
    ],
  },
  { title: 'Spending', stats: [shared['Military spending'], shared['Education spending'], shared['Health spending']] },
  {
    title: 'Industry & trade',
    stats: [],
    intro: 'Major goods exports include gold, refined petroleum, soybeans, phosphates, coconuts/brazil nuts/cashews (2023).',
    bars: [
      {
        title: 'What it makes',
        source: {
          name: 'World Bank · What it makes',
          url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=TG',
        },
        year: '2024',
        note: 'Shares of reported gross value added. Other industry includes mining, utilities and construction.',
        confidence: 'computed',
        pie: true,
        segments: [
          { label: 'Services', value: 54.1, color: '#517b8c' },
          { label: 'Agriculture, forestry & fishing', value: 23.5, color: '#6c805f' },
          { label: 'Manufacturing', value: 12.5, color: '#904c3d' },
          { label: 'Other industry', value: 9.9, color: '#ab9f78' },
        ],
      },
      {
        title: 'What it exports',
        source: {
          name: 'World Bank · What it exports',
          url: 'https://data.worldbank.org/indicator/TX.VAL.MANF.ZS.UN?locations=TG',
        },
        year: '2025',
        note: 'Merchandise exports only. Other goods cover the balance outside these categories.',
        confidence: 'computed',
        pie: true,
        segments: [
          { label: 'Manufactures', value: 35.0, color: '#904c3d' },
          { label: 'Food', value: 34.4, color: '#6c805f' },
          { label: 'Ores & metals', value: 26.0, color: '#ab7638' },
          { label: 'Farm raw materials', value: 2.8, color: '#ab9f78' },
          { label: 'Fuels', value: 1.8, color: '#517b8c' },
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
        value: 'Gas, 70.4%',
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
    bars: [{ title: 'Who makes the business economy', segments: [], pie: true, confidence: 'estimate' }],
  },
];
