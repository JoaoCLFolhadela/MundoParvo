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
          value: "Guinea; Cote d'Ivoire; Sierra Leone",
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Liberia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/li.json',
          },
        },
        {
          label: 'Land border',
          value: '1,667 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Liberia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/li.json',
          },
        },
        {
          label: 'Coastline',
          value: '579 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Liberia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/li.json',
          },
        },
        {
          label: 'Sea zone',
          value: '252,900 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('LBR'),
        {
          label: 'Lowest point',
          value: 'Atlantic Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Liberia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/li.json',
          },
        },
        longestRiver('LBR'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Tropical monsoon',
          confidence: 'estimate',
          source: {
            name: 'CIA World Factbook · Liberia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/li.json',
          },
          note: 'tropical; hot, humid; dry winters with hot days and cool to cold nights; wet, cloudy summers with frequent heavy showers',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        {
          label: 'Record high',
          value: '40.6 °C',
          confidence: 'estimate',
          source: {
            name: 'Cosmundus national temperature extremes compilation',
            url: 'https://www.cosmundus.com/en/extreme-temperatures/',
          },
          year: '1904',
          note: 'Reported at Sikombe.',
        },
        {
          label: 'Record low',
          value: '7.8 °C',
          confidence: 'estimate',
          source: {
            name: 'Cosmundus national temperature extremes compilation',
            url: 'https://www.cosmundus.com/en/extreme-temperatures/',
          },
          year: '1925',
          note: 'Reported at Masambolahun.',
        },
        {
          label: 'Main hazard',
          value: 'Coastal erosion',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Liberia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/li.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '243 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Liberia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/li.json',
          },
        },
      ],
      items: [
        { name: 'Coastal plain', detail: 'Low sandy land borders the Atlantic.' },
        { name: 'Mountains', detail: 'Northern ranges rise above the forest.' },
        { name: 'Plateau', detail: 'An undulating interior slopes towards the coast.' },
        { name: 'River valleys', detail: 'Streams drain the uplands southwestwards.' },
        { name: 'Lagoons', detail: 'Coastal barriers enclose sheltered water.' },
        { name: 'Rainforest', detail: 'Dense vegetation covers parts of the southeastern lowlands.' },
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
        { name: 'Iron ore', detail: 'The Nimba region contains major iron deposits.' },
        { name: 'Rubber', detail: 'Plantations produce latex for processing.' },
        { name: 'Gold', detail: 'Artisanal miners work deposits in the interior.' },
        { name: 'Diamonds', detail: 'Alluvial deposits occur in river gravels.' },
        { name: 'Timber', detail: 'Tropical forests provide commercial hardwoods.' },
        { name: 'Rice', detail: 'Farmers cultivate rice in uplands and lowlands.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Mount Wuteve', detail: 'A high summit rises in the northern Wologizi range.' },
    { name: 'Wologizi', detail: 'Forested mountains stand near the Guinea border.' },
    { name: 'Lofa', detail: 'A river drains the northwestern interior.' },
    { name: 'St Paul', detail: 'The river crosses the interior towards Monrovia.' },
    { name: 'Sapo', detail: 'Lowland rainforest covers a southeastern national park.' },
    { name: 'Lake Piso', detail: 'A coastal lagoon opens into the Atlantic.' },
  ],
  climateNormals: {
    city: 'Monrovia',
    period: '1991–2020',
    source: { name: 'Climate table · Monrovia', url: 'https://en.wikipedia.org/wiki/Monrovia#Climate' },
    highC: [30.7, 31.7, 31.9, 31.1, 30.0, 28.9, 27.8, 27.2, 28.3, 29.4, 30.3, 30.6],
    lowC: [22.8, 23.3, 23.9, 23.9, 23.9, 23.3, 22.8, 22.8, 22.8, 23.3, 23.3, 23.3],
    rainMm: [26.0, 48.0, 97.0, 160.0, 416.0, 818.0, 696.0, 561.0, 914.0, 587.0, 190.0, 48.0],
  },
};
