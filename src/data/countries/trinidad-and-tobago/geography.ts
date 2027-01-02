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
            name: 'CIA World Factbook · Trinidad and Tobago',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/td.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Trinidad and Tobago',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/td.json',
          },
        },
        {
          label: 'Coastline',
          value: '362 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Trinidad and Tobago',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/td.json',
          },
        },
        {
          label: 'Sea zone',
          value: '76,900 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('TTO'),
        {
          label: 'Lowest point',
          value: 'Caribbean Sea 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Trinidad and Tobago',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/td.json',
          },
        },
        longestRiver('TTO'),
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
            name: 'CIA World Factbook · Trinidad and Tobago',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/td.json',
          },
          note: 'tropical; rainy season (June to December)',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Floods and tropical storms',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Trinidad and Tobago',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/td.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '83 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Trinidad and Tobago',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/td.json',
          },
        },
      ],
      items: [
        { name: 'Ranges', detail: 'Three belts of hills cross Trinidad.' },
        { name: 'Plains', detail: 'The Caroni lowlands separate two ranges.' },
        { name: 'Peninsulas', detail: 'Two arms extend west towards Venezuela.' },
        { name: 'Reefs', detail: 'Buccoo Reef shelters Tobago’s southwest.' },
        { name: 'Swamps', detail: 'Fresh water collects behind coastal barriers.' },
        { name: 'Islets', detail: 'Small islands dot the Bocas straits.' },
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
        { name: 'Gas', detail: 'Point Fortin liquefies natural gas for export.' },
        { name: 'Oil', detail: 'Wells operate on land and offshore.' },
        { name: 'Asphalt', detail: 'La Brea supplies road surfacing material.' },
        { name: 'Cocoa', detail: 'Trinitario cacao takes its name from Trinidad.' },
        { name: 'Fish', detail: 'Small boats work the Gulf of Paria.' },
        { name: 'Timber', detail: 'Teak grows in managed plantations.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Northern Range', detail: 'Forest covers a ridge running along northern Trinidad.' },
    { name: 'Nariva', detail: 'Wetlands spread behind the eastern beaches.' },
    { name: 'Caroni', detail: 'Scarlet ibis roost among mangroves.' },
    { name: 'Main Ridge', detail: 'A forested spine runs along Tobago.' },
    { name: 'Maracas', detail: 'Mountains frame a sheltered bay.' },
    { name: 'La Brea', detail: 'Natural asphalt wells up at Pitch Lake.' },
  ],
  climateNormals: {
    city: 'Port of Spain',
    period: '1991–2020',
    source: { name: 'Climate table · Port of Spain', url: 'https://en.wikipedia.org/wiki/Port_of_Spain#Climate' },
    highC: [31.0, 31.3, 32.1, 32.8, 32.7, 31.7, 32.0, 32.6, 33.0, 32.6, 31.9, 31.2],
    lowC: [22.1, 22.2, 22.5, 23.6, 24.3, 24.3, 24.0, 23.9, 24.0, 23.9, 23.6, 22.8],
    rainMm: [79.6, 48.6, 40.6, 51.6, 109.4, 243.4, 228.8, 255.3, 179.1, 192.9, 222.9, 149.0],
  },
};
