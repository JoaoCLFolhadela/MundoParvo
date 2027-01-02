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
          name: 'World Factbook · Nauru',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nr.json',
        },
      },
    ],
  },
  { title: 'Spending', stats: [shared['Military spending'], shared['Education spending'], shared['Health spending']] },
  {
    title: 'Industry & trade',
    stats: [],
    intro: 'Major goods exports include fish, phosphates (2023).',
    bars: [
      {
        title: 'What it makes',
        source: {
          name: 'World Factbook · Nauru',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nr.json',
        },
        segments: [],
        pie: true,
        confidence: 'estimate',
      },
      {
        title: 'What it exports',
        source: {
          name: 'World Factbook · Nauru',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nr.json',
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
      shared['Power produced'],
      shared['Power per capita'],
      shared['Renewable electricity'],
      shared['Energy use per capita'],
      shared['CO2 per capita'],
      {
        label: 'Top power source',
        value: 'Oil, 80%',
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
          name: 'World Factbook · Nauru',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nr.json',
        },
        segments: [],
        pie: true,
        confidence: 'estimate',
      },
    ],
  },
];
