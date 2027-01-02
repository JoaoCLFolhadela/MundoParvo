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
          value: 'Cameroon; Republic of the Congo; Equatorial Guinea',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Gabon',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/gb.json',
          },
        },
        {
          label: 'Land border',
          value: '3,261 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Gabon',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/gb.json',
          },
        },
        {
          label: 'Coastline',
          value: '885 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Gabon',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/gb.json',
          },
        },
        {
          label: 'Sea zone',
          value: '202,600 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('GAB'),
        {
          label: 'Lowest point',
          value: 'Atlantic Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Gabon',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/gb.json',
          },
        },
        longestRiver('GAB'),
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
            name: 'CIA World Factbook · Gabon',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/gb.json',
          },
          note: 'tropical; always hot, humid',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Record low',
          value: '10 °C',
          confidence: 'estimate',
          source: {
            name: 'Cosmundus national temperature extremes compilation',
            url: 'https://www.cosmundus.com/en/extreme-temperatures/',
          },
          year: '1964',
          note: 'Reported at Mékambo.',
        },
        {
          label: 'Main hazard',
          value: 'Floods',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Gabon',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/gb.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '377 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Gabon',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/gb.json',
          },
        },
      ],
      items: [
        { name: 'Coastal plain', detail: 'Low land borders the Atlantic Ocean.' },
        { name: 'Massifs', detail: 'Forested mountain blocks occupy the interior.' },
        { name: 'River basin', detail: 'The Ogooué and its tributaries drain much of the country.' },
        { name: 'Plateau', detail: 'The Batéké sands support open grassland.' },
        { name: 'Lagoons', detail: 'Sand barriers separate coastal waters from the sea.' },
        { name: 'Estuaries', detail: 'Tides move through the lower river channels.' },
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
        { name: 'Oil', detail: 'Offshore fields supply much of Gabon’s petroleum.' },
        { name: 'Manganese', detail: 'Moanda is a major manganese mining district.' },
        { name: 'Timber', detail: 'Okoumé is a commercially valuable forest tree.' },
        { name: 'Iron ore', detail: 'The Belinga region contains large iron deposits.' },
        { name: 'Gold', detail: 'Gold occurs in several inland districts.' },
        { name: 'Fish', detail: 'Coastal waters support fishing fleets.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Ogooué', detail: 'The main river crosses the interior before reaching the Atlantic.' },
    { name: 'Crystal Mountains', detail: 'Forested ridges rise near the northern frontier.' },
    { name: 'Batéké Plateau', detail: 'Sandy grasslands extend into the southeast.' },
    { name: 'Ngounié', detail: 'A river valley runs south of the central uplands.' },
    { name: 'Fernan Vaz', detail: 'A lagoon lies behind a narrow coastal barrier.' },
    { name: 'Ivindo', detail: 'Waterfalls interrupt the river in the northeast.' },
  ],
  climateNormals: {
    city: 'Libreville',
    period: '1991–2020',
    source: { name: 'Climate table · Libreville', url: 'https://en.wikipedia.org/wiki/Libreville#Climate' },
    highC: [30.6, 31.1, 31.1, 31.1, 30.6, 28.9, 27.8, 28.3, 28.9, 29.4, 29.4, 30.0],
    lowC: [23.9, 23.9, 23.9, 23.9, 23.9, 22.8, 21.7, 22.2, 23.3, 23.3, 23.3, 23.9],
    rainMm: [243.0, 236.0, 338.0, 344.0, 246.0, 15.0, 5.0, 18.0, 114.0, 419.0, 464.0, 298.4],
  },
};
