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
          value: 'Algeria; Libya',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Tunisia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ts.json',
          },
        },
        {
          label: 'Land border',
          value: '1,495 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Tunisia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ts.json',
          },
        },
        {
          label: 'Coastline',
          value: '1,148 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Tunisia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ts.json',
          },
        },
        {
          label: 'Sea zone',
          value: '99,700 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('TUN'),
        {
          label: 'Lowest point',
          value: 'Shatt al Gharsah -17 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Tunisia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ts.json',
          },
        },
        longestRiver('TUN'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Mediterranean, Semi-arid, Desert',
          confidence: 'estimate',
          source: {
            name: 'CIA World Factbook · Tunisia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ts.json',
          },
          note: 'temperate in north with mild, rainy winters and hot, dry summers; desert in south',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Floods and drought',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Tunisia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ts.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '246 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Tunisia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ts.json',
          },
        },
      ],
      items: [
        { name: 'Tell', detail: 'Mountain ridges and fertile valleys cross the north.' },
        { name: 'High steppe', detail: 'Dry grassland occupies much of the central upland.' },
        { name: 'Sahel', detail: 'Low rolling ground follows the east coast.' },
        { name: 'Chotts', detail: 'Inland basins collect salt as floodwater evaporates.' },
        { name: 'Dahar', detail: 'Rocky hills and scarps form the southeastern uplands.' },
        { name: 'Sahara', detail: 'Sand and gravel plains stretch south towards Algeria.' },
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
        { name: 'Phosphate', detail: 'Mining centres on the Gafsa basin.' },
        { name: 'Oil', detail: 'El Borma lies in the southern desert.' },
        { name: 'Salt', detail: 'Coastal saltworks use evaporation.' },
        { name: 'Olives', detail: 'Groves cover much of the Sahel region.' },
        { name: 'Dates', detail: 'Palms grow in the southern oases.' },
        { name: 'Iron ore', detail: 'Jerissa is an old mining centre.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Cap Bon', detail: 'A peninsula reaches towards Sicily.' },
    { name: 'Medjerda', detail: 'A fertile river valley runs towards the Gulf of Tunis.' },
    { name: 'Chott el Djerid', detail: 'A vast salt flat lies south of the mountains.' },
    { name: 'Dorsal', detail: 'A line of mountains extends northeast across the country.' },
    { name: 'Kerkennah', detail: 'Low islands sit in the shallow Gulf of Gabès.' },
    { name: 'Grand Erg Oriental', detail: 'Sand dunes cross the border with Algeria.' },
  ],
  climateNormals: {
    city: 'Tunis',
    period: '1991–2020',
    source: { name: 'Climate table · Tunis', url: 'https://en.wikipedia.org/wiki/Tunis#Climate' },
    highC: [16.4, 16.8, 19.4, 22.3, 26.5, 31.0, 34.0, 34.5, 30.5, 26.7, 21.5, 17.6],
    lowC: [8.2, 8.1, 9.8, 12.1, 15.4, 19.3, 22.1, 22.9, 20.7, 17.3, 12.8, 9.4],
    rainMm: [58.9, 54.9, 45.8, 37.9, 22.4, 12.8, 4.4, 14.5, 58.2, 54.7, 53.1, 68.1],
  },
};
