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
      { label: 'Exports', value: 'No comparable figure', confidence: 'unavailable' },
      shared['Public debt'],
      shared['Budget balance'],
      { label: 'Credit rating', value: 'No comparable figure', confidence: 'unavailable' },
      {
        label: 'Currency',
        value: 'Australian dollar',
        confidence: 'official',
        source: {
          name: 'World Factbook · Tuvalu',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tv.json',
        },
      },
    ],
  },
  { title: 'Spending', stats: [shared['Military spending'], shared['Education spending'], shared['Health spending']] },
  {
    title: 'Industry & trade',
    stats: [],
    intro: 'Major goods exports include fish (2023).',
    bars: [
      {
        title: 'What it makes',
        source: {
          name: 'World Factbook · Tuvalu',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tv.json',
        },
        segments: [],
        pie: true,
        confidence: 'estimate',
      },
      {
        title: 'What it exports',
        source: {
          name: 'World Factbook · Tuvalu',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tv.json',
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
      shared['Energy use per capita'],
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
          name: 'World Factbook · Tuvalu',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tv.json',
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
          name: 'World Factbook · Tuvalu',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tv.json',
        },
        segments: [],
        pie: true,
        confidence: 'estimate',
      },
    ],
  },
];
