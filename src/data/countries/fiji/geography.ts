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
            name: 'CIA World Factbook · Fiji',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/fj.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Fiji',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/fj.json',
          },
        },
        {
          label: 'Coastline',
          value: '1,129 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Fiji',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/fj.json',
          },
        },
        {
          label: 'Sea zone',
          value: '1.29M km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('FJI'),
        {
          label: 'Lowest point',
          value: 'Pacific Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Fiji',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/fj.json',
          },
        },
        longestRiver('FJI'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Tropical rainforest, Tropical savanna',
          confidence: 'estimate',
          source: {
            name: 'CIA World Factbook · Fiji',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/fj.json',
          },
          note: 'tropical marine; only slight seasonal temperature variation',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        {
          label: 'Record high',
          value: '37.4 °C',
          confidence: 'estimate',
          source: {
            name: 'Weather records by country · Wikipedia',
            url: 'https://en.wikipedia.org/wiki/List_of_weather_records',
          },
          note: 'Reported at Vatukoula.',
          year: '2003',
        },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Cyclones',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Fiji',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/fj.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [{ label: 'Mean elevation', value: 'No comparable figure', confidence: 'unavailable' }],
      items: [
        { name: 'Volcanic uplands', detail: 'Mountain ridges form the cores of the two largest islands.' },
        { name: 'River plains', detail: 'Floods deposit fertile silt along lower river courses.' },
        { name: 'Dry western slopes', detail: 'Mountains shelter the west from the prevailing trade winds.' },
        { name: 'Rainy eastern slopes', detail: 'Moist air rises and cools on the windward side.' },
        { name: 'Coral platforms', detail: 'Raised limestone forms terraces on several smaller islands.' },
        { name: 'Reef passages', detail: 'Channels cut through barriers that shelter lagoons.' },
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
        { name: 'Gold', detail: 'Vatukoula is a historic mining town.' },
        { name: 'Sugar cane', detail: 'Farms occupy the drier west of Viti Levu.' },
        { name: 'Timber', detail: 'Plantations include pine and mahogany.' },
        { name: 'Fish', detail: 'Offshore fleets target tuna.' },
        { name: 'Water', detail: 'Groundwater is bottled for export.' },
        { name: 'Hydropower', detail: 'Monasavu stores water for electricity.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Viti Levu', detail: 'Mountains separate a rainy southeast from a drier west.' },
    { name: 'Vanua Levu', detail: 'A long mountainous island lies north of the main island.' },
    { name: 'Taveuni', detail: 'Rainforest covers volcanic slopes.' },
    { name: 'Sigatoka', detail: 'Wind piles coastal sand into dunes near the river mouth.' },
    { name: 'Yasawa Islands', detail: 'A chain of narrow volcanic islands runs northeast.' },
    { name: 'Great Astrolabe Reef', detail: 'A barrier reef curves around Kadavu.' },
  ],
  climateNormals: {
    city: 'Suva',
    period: '1991–2020',
    source: { name: 'Climate table · Suva', url: 'https://en.wikipedia.org/wiki/Suva#Climate' },
    highC: [31.1, 31.5, 31.4, 30.3, 28.9, 27.9, 27.1, 27.0, 27.5, 28.5, 29.6, 30.5],
    lowC: [24.6, 24.6, 24.6, 24.0, 22.9, 22.1, 21.3, 21.4, 21.8, 22.7, 23.4, 24.2],
    rainMm: [342.9, 275.9, 339.7, 335.3, 232.9, 156.3, 136.3, 144.4, 188.3, 248.2, 247.2, 344.3],
  },
};
