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
        note: 'S&P sovereign grade in the December 2026 snapshot.',
      },
      {
        label: 'Currency',
        value: 'Barbadian dollar',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Barbados',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bb.json',
        },
      },
    ],
  },
  { title: 'Spending', stats: [shared['Military spending'], shared['Education spending'], shared['Health spending']] },
  {
    title: 'Industry & trade',
    stats: [],
    intro: 'Major goods exports include liquor, refined petroleum, packaged medicine, margarine, baked goods (2023).',
    bars: [
      {
        title: 'What it makes',
        source: {
          name: 'World Bank · What it makes',
          url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=BB',
        },
        year: '2024',
        note: 'Shares of reported gross value added. Other industry includes mining, utilities and construction.',
        confidence: 'computed',
        pie: true,
        segments: [
          { label: 'Services', value: 84.7, color: '#517b8c' },
          { label: 'Other industry', value: 8.1, color: '#ab9f78' },
          { label: 'Manufacturing', value: 5.5, color: '#904c3d' },
          { label: 'Agriculture, forestry & fishing', value: 1.7, color: '#6c805f' },
        ],
      },
      {
        title: 'What it exports',
        source: {
          name: 'World Bank · What it exports',
          url: 'https://data.worldbank.org/indicator/TX.VAL.MANF.ZS.UN?locations=BB',
        },
        year: '2025',
        note: 'Merchandise exports only. Other goods cover the balance outside these categories.',
        confidence: 'computed',
        pie: true,
        segments: [
          { label: 'Food', value: 43.8, color: '#6c805f' },
          { label: 'Manufactures', value: 41.2, color: '#904c3d' },
          { label: 'Ores & metals', value: 8.5, color: '#ab7638' },
          { label: 'Fuels', value: 4.8, color: '#517b8c' },
          { label: 'Other goods', value: 1.6, color: '#9e8d92' },
          { label: 'Farm raw materials', value: 0.1, color: '#ab9f78' },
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
        value: 'Oil, 88.3%',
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
