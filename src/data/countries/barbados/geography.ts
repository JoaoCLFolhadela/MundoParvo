import type { Geography } from '../../types';
import { shared } from './shared';
import { highestPoint } from '../../peaks';
import { longestRiver } from '../../rivers';

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      stats: [
        shared['Area'],
        {
          label: 'Neighbours',
          value: 'None',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Barbados',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bb.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Barbados',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bb.json',
          },
        },
        {
          label: 'Coastline',
          value: '97 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Barbados',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bb.json',
          },
        },
        {
          label: 'Sea zone',
          value: '185,700 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('BRB'),
        {
          label: 'Lowest point',
          value: 'Atlantic Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Barbados',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bb.json',
          },
        },
        longestRiver('BRB'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Tropical savanna',
          confidence: 'estimate',
          source: {
            name: 'CIA World Factbook · Barbados',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bb.json',
          },
          note: 'tropical; rainy season (June to October)',
        },
        { label: 'Mean temperature', value: 'No comparable figure', confidence: 'unavailable' },
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Hurricanes',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Barbados',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bb.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [{ label: 'Mean elevation', value: 'No comparable figure', confidence: 'unavailable' }],
      items: [
        { name: 'Terraces', detail: 'Raised reefs form steps above the coast.' },
        { name: 'Gullies', detail: 'Runoff cuts narrow wooded ravines.' },
        { name: 'Caves', detail: 'Water dissolves underground passages.' },
        { name: 'Cliffs', detail: 'Waves undercut the northern shore.' },
        { name: 'Reefs', detail: 'Coral shelters parts of the west coast.' },
        { name: 'Hills', detail: 'A central ridge slopes towards the southwest.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        shared['Forest cover'],
        { label: 'Commonest tree', value: 'No comparable figure', confidence: 'unavailable' },
        shared['Agricultural land'],
        shared['Protected land'],
      ],
      items: [
        { name: 'Sugar cane', detail: 'Mills crush cane for sugar and molasses.' },
        { name: 'Fish', detail: 'Flying fish feature in the national dish.' },
        { name: 'Limestone', detail: 'Coral rock supplies building stone.' },
        { name: 'Oil', detail: 'Onshore wells operate in the southeast.' },
        { name: 'Water', detail: 'Rain filters into limestone aquifers.' },
        { name: 'Clay', detail: 'Chalky Mount potters work local clay.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Scotland District', detail: 'Erosion exposes folded rocks in the northeast.' },
    { name: 'Bathsheba', detail: 'Detached rock masses stand in the Atlantic surf.' },
    { name: 'Harrison’s Cave', detail: 'Streams flow through chambers in the limestone.' },
    { name: 'Carlisle Bay', detail: 'A sandy arc borders Bridgetown.' },
    { name: 'Mount Hillaby', detail: 'The island reaches its highest point inland.' },
    { name: 'Graeme Hall', detail: 'A wetland survives on the built-up south coast.' },
  ],
  climateNormals: {
    city: 'Bridgetown',
    period: '1991–2020',
    source: { name: 'Climate table · Bridgetown', url: 'https://en.wikipedia.org/wiki/Bridgetown#Climate' },
    highC: [29.1, 29.2, 29.7, 30.2, 30.6, 30.7, 30.7, 30.9, 31.0, 30.8, 30.3, 29.6],
    lowC: [23.3, 23.0, 23.4, 24.2, 25.0, 25.2, 25.1, 24.8, 24.8, 24.7, 24.5, 23.9],
    rainMm: [68.1, 41.7, 38.9, 58.1, 74.1, 101.2, 121.5, 150.6, 162.6, 179.6, 172.6, 91.0],
  },
};
