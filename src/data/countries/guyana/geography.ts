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
          value: 'Brazil; Suriname; Venezuela',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Guyana',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/gy.json',
          },
        },
        {
          label: 'Land border',
          value: '2,933 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Guyana',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/gy.json',
          },
        },
        {
          label: 'Coastline',
          value: '459 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Guyana',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/gy.json',
          },
        },
        {
          label: 'Sea zone',
          value: '135,600 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('GUY'),
        {
          label: 'Lowest point',
          value: 'Atlantic Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Guyana',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/gy.json',
          },
        },
        longestRiver('GUY'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Tropical rainforest',
          confidence: 'estimate',
          source: {
            name: 'CIA World Factbook · Guyana',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/gy.json',
          },
          note: 'tropical; hot, humid, moderated by northeast trade winds; two rainy seasons (May to August, November to January)',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Coastal flooding',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Guyana',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/gy.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '207 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Guyana',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/gy.json',
          },
        },
      ],
      items: [
        { name: 'Coastal plain', detail: 'Sea walls protect low farmland.' },
        { name: 'Sand belt', detail: 'White sands lie inland of the coast.' },
        { name: 'Shield', detail: 'Ancient rock underlies the interior.' },
        { name: 'Savanna', detail: 'Open grassland spreads towards Brazil.' },
        { name: 'Rapids', detail: 'Rock ledges interrupt navigation inland.' },
        { name: 'Estuaries', detail: 'Tidal waters reach up the major rivers.' },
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
        { name: 'Oil', detail: 'Offshore production began in 2019.' },
        { name: 'Bauxite', detail: 'Linden developed around mining.' },
        { name: 'Gold', detail: 'Miners work river sediments and hard rock.' },
        { name: 'Rice', detail: 'Irrigated fields spread over the coastal plain.' },
        { name: 'Timber', detail: 'Greenheart provides dense durable wood.' },
        { name: 'Shrimp', detail: 'Trawlers fish the continental shelf.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Rupununi', detail: 'Seasonal floods connect savannas and waterways.' },
    { name: 'Pakaraima', detail: 'Table mountains rise on the western frontier.' },
    { name: 'Essequibo', detail: 'Large islands split the river near its mouth.' },
    { name: 'Kaieteur', detail: 'The Potaro plunges from a sandstone plateau.' },
    { name: 'Iwokrama', detail: 'Rainforest surrounds the middle Essequibo.' },
    { name: 'Shell Beach', detail: 'Turtles nest along the northwestern coast.' },
  ],
  climateNormals: {
    city: 'Georgetown',
    period: '1991–2020',
    source: { name: 'Climate table · Georgetown, Guyana', url: 'https://en.wikipedia.org/wiki/Georgetown,_Guyana#Climate' },
    highC: [29.6, 29.9, 30.9, 30.5, 30.2, 30.2, 30.2, 31.0, 31.3, 31.6, 31.1, 30.0],
    lowC: [22.9, 22.9, 21.8, 23.4, 23.6, 22.9, 22.4, 23.2, 23.0, 21.8, 23.2, 23.3],
    rainMm: [238.9, 126.7, 100.2, 142.0, 287.0, 303.1, 281.8, 166.9, 92.2, 69.2, 196.8, 276.3],
  },
};
