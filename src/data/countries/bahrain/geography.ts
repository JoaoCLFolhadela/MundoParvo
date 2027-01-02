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
            name: 'CIA World Factbook · Bahrain',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ba.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Bahrain',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ba.json',
          },
        },
        {
          label: 'Coastline',
          value: '161 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Bahrain',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ba.json',
          },
        },
        {
          label: 'Sea zone',
          value: '7,541 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('BHR'),
        {
          label: 'Lowest point',
          value: 'Persian Gulf 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Bahrain',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ba.json',
          },
        },
        longestRiver('BHR'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Desert',
          confidence: 'estimate',
          source: {
            name: 'CIA World Factbook · Bahrain',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ba.json',
          },
          note: 'arid; mild, pleasant winters; very hot, humid summers',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        {
          label: 'Record high',
          value: '47.6 °C',
          confidence: 'estimate',
          source: {
            name: 'Weather records by country · Wikipedia',
            url: 'https://en.wikipedia.org/wiki/List_of_weather_records',
          },
          note: 'Reported at Bahrain International Airport.',
          year: '2026',
        },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Dust storms and drought',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Bahrain',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ba.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [{ label: 'Mean elevation', value: 'No comparable figure', confidence: 'unavailable' }],
      items: [
        { name: 'Limestone dome', detail: 'Exposed rock rises gently towards the middle of the main island.' },
        { name: 'Northern lowlands', detail: 'Former spring-fed gardens extend along the northern shore.' },
        { name: 'Salt flats', detail: 'Evaporation leaves a crust on low coastal ground.' },
        { name: 'Offshore islands', detail: 'Shallow channels separate groups of small islands.' },
        { name: 'Mudflats', detail: 'Tides expose feeding grounds for shorebirds.' },
        { name: 'Reclaimed coast', detail: 'Artificial fill has extended the urban shoreline.' },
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
        { name: 'Oil', detail: 'The first discovery was near Jabal ad Dukhan.' },
        { name: 'Natural gas', detail: 'Local gas supplies industry and power stations.' },
        { name: 'Pearls', detail: 'Oyster beds supported a diving economy.' },
        { name: 'Fish', detail: 'The shallow Gulf supports coastal fisheries.' },
        { name: 'Dates', detail: 'Palm groves once surrounded freshwater springs.' },
        { name: 'Groundwater', detail: 'Aquifers historically supplied northern farms.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Bahrain Island', detail: 'A low central rise slopes towards the Gulf.' },
    { name: 'Muharraq', detail: 'Tidal shallows separate the island from Manama.' },
    { name: 'Hawar', detail: 'An island group lies close to the Qatari coast.' },
    { name: 'Jabal ad Dukhan', detail: 'A limestone hill marks the highest ground.' },
    { name: 'Tubli Bay', detail: 'Sheltered mudflats support mangroves.' },
    { name: 'Sakhir', detail: 'Dry open plains extend across the south.' },
  ],
  climateNormals: {
    city: 'Manama',
    period: '1991–2020',
    source: { name: 'Climate table · Manama', url: 'https://en.wikipedia.org/wiki/Manama#Climate' },
    highC: [20.7, 22.0, 25.5, 30.6, 36.1, 38.6, 39.7, 39.6, 37.7, 34.0, 28.0, 22.9],
    lowC: [14.5, 15.4, 18.1, 22.4, 27.2, 30.0, 31.4, 31.5, 29.5, 26.4, 21.6, 16.8],
    rainMm: [18.1, 13.0, 14.7, 7.5, 8.0, 0.0, 0.0, 0.0, 0.0, 0.9, 16.8, 15.2],
  },
};
