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
        value: 'B',
        confidence: 'estimate',
        source: { name: 'Countryeconomy · Sovereign Ratings List', url: 'https://countryeconomy.com/ratings' },
        year: '2026',
        note: 'S&P sovereign grade listed on 29 December 2026. The date refers to the snapshot.',
      },
      {
        label: 'Currency',
        value: 'Bahraini dinar',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Bahrain',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ba.json',
        },
      },
    ],
  },
  { title: 'Spending', stats: [shared['Military spending'], shared['Education spending'], shared['Health spending']] },
  {
    title: 'Industry & trade',
    stats: [],
    intro: 'Major goods exports include refined petroleum, aluminum, iron ore, aluminum wire, jewelry (2023).',
    bars: [
      {
        title: 'What it makes',
        source: {
          name: 'World Bank · What it makes',
          url: 'https://data.worldbank.org/indicator/NV.IND.TOTL.ZS?locations=BH',
        },
        year: '2025',
        note: 'Shares of reported gross value added. Other industry includes mining, utilities and construction.',
        confidence: 'computed',
        pie: true,
        segments: [
          { label: 'Services', value: 56.6, color: '#517b8c' },
          { label: 'Other industry', value: 22.3, color: '#ab9f78' },
          { label: 'Manufacturing', value: 20.8, color: '#904c3d' },
          { label: 'Agriculture, forestry & fishing', value: 0.3, color: '#6c805f' },
        ],
      },
      {
        title: 'What it exports',
        source: {
          name: 'World Bank · What it exports',
          url: 'https://data.worldbank.org/indicator/TX.VAL.MANF.ZS.UN?locations=BH',
        },
        year: '2024',
        note: 'Merchandise exports only. Other goods cover the balance outside these categories. The reported fuel share is zero despite petroleum trade, so this series should be read with caution.',
        confidence: 'computed',
        pie: true,
        segments: [
          { label: 'Ores & metals', value: 64.8, color: '#ab7638' },
          { label: 'Manufactures', value: 26.0, color: '#904c3d' },
          { label: 'Food', value: 8.7, color: '#6c805f' },
          { label: 'Other goods', value: 0.4, color: '#9e8d92' },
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
        value: 'Gas, 99.7%',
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
