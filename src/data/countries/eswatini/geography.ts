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
          value: 'Mozambique; South Africa',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Eswatini',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wz.json',
          },
        },
        {
          label: 'Land border',
          value: '546 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Eswatini',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wz.json',
          },
        },
        {
          label: 'Coastline',
          value: '0 km (landlocked)',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Eswatini',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wz.json',
          },
        },
        {
          label: 'Sea zone',
          value: 'None',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('SWZ'),
        {
          label: 'Lowest point',
          value: 'Great Usutu River 21 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Eswatini',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wz.json',
          },
        },
        longestRiver('SWZ'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Mountain, Subtropical',
          confidence: 'estimate',
          source: {
            name: 'CIA World Factbook · Eswatini',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wz.json',
          },
          note: 'varies from tropical to near temperate',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Drought',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Eswatini',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wz.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '305 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Eswatini',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wz.json',
          },
        },
      ],
      items: [
        { name: 'Mountains', detail: 'Western ridges form the highest country.' },
        { name: 'Hills', detail: 'The central slopes roll towards the Lowveld.' },
        { name: 'Plain', detail: 'The eastern lowlands lie in a rain shadow.' },
        { name: 'Granite dome', detail: 'Exposed granite forms steep rounded slopes.' },
        { name: 'River valleys', detail: 'The Komati and Usutu cross the country eastwards.' },
        { name: 'Escarpment', detail: 'Steep slopes link the high and middle elevations.' },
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
        { name: 'Coal', detail: 'The eastern escarpment contains coal deposits.' },
        { name: 'Sugar cane', detail: 'Irrigated estates grow cane in the Lowveld.' },
        { name: 'Timber', detail: 'Plantation forests supply wood and pulp.' },
        { name: 'Iron ore', detail: 'Ngwenya contains historic iron ore deposits.' },
        { name: 'Citrus', detail: 'Irrigated farms grow oranges and other citrus fruit.' },
        { name: 'Hydropower', detail: 'Dams on rivers generate electricity.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Highveld', detail: 'Mountain ridges rise along the western border.' },
    { name: 'Middleveld', detail: 'Rolling hills descend towards the east.' },
    { name: 'Lowveld', detail: 'A hot, dry plain occupies the east.' },
    { name: 'Sibebe', detail: 'A large granite dome rises near Mbabane.' },
    { name: 'Great Usutu', detail: 'The river crosses the southern interior.' },
    { name: 'Malolotja', detail: 'Grassland valleys surround a tall waterfall in the northwest.' },
  ],
  climateNormals: {
    city: 'Mbabane',
    period: '1991–2020',
    source: { name: 'Climate table · Mbabane', url: 'https://en.wikipedia.org/wiki/Mbabane#Climate' },
    highC: [25.6, 25.2, 24.8, 23.1, 21.2, 19.3, 19.3, 21.2, 23.1, 24.0, 24.4, 25.3],
    lowC: [15.3, 14.9, 14.3, 11.9, 8.7, 6.0, 5.7, 7.8, 10.5, 12.2, 13.5, 14.6],
    rainMm: [205.0, 161.0, 118.0, 64.0, 21.0, 15.0, 16.0, 22.0, 44.0, 93.0, 139.0, 142.0],
  },
};
