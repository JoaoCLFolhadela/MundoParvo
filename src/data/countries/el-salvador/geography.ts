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
          value: 'Guatemala; Honduras',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · El Salvador',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/es.json',
          },
        },
        {
          label: 'Land border',
          value: '590 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · El Salvador',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/es.json',
          },
        },
        {
          label: 'Coastline',
          value: '307 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · El Salvador',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/es.json',
          },
        },
        {
          label: 'Sea zone',
          value: '95,500 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('SLV'),
        {
          label: 'Lowest point',
          value: 'Pacific Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · El Salvador',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/es.json',
          },
        },
        longestRiver('SLV'),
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
            name: 'CIA World Factbook · El Salvador',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/es.json',
          },
          note: 'tropical; rainy season (May to October); dry season (November to April); tropical on coast; temperate in uplands',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Earthquakes',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · El Salvador',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/es.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '442 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · El Salvador',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/es.json',
          },
        },
      ],
      items: [
        { name: 'Northern mountains', detail: 'The highest ground lies along the Honduran frontier.' },
        { name: 'Central plateau', detail: 'Most large settlements occupy the interior uplands.' },
        { name: 'Volcanic chain', detail: 'A row of cones parallels the Pacific shore.' },
        { name: 'Calderas', detail: 'Several volcanic depressions now hold lakes.' },
        { name: 'Coastal plain', detail: 'Rivers carry volcanic sediment down to farmland and beaches.' },
        { name: 'Estuaries', detail: 'Tidal channels thread through low mangrove islands.' },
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
        { name: 'Geothermal heat', detail: 'Ahuachapán taps volcanic heat.' },
        { name: 'Hydropower', detail: 'Several dams harness the Lempa.' },
        { name: 'Coffee', detail: 'Volcanic slopes support shade plantations.' },
        { name: 'Sugar cane', detail: 'Fields spread across the coastal lowlands.' },
        { name: 'Maize', detail: 'A staple grown on small farms.' },
        { name: 'Fisheries', detail: 'Pacific waters supply shrimp and tuna.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Santa Ana', detail: 'A crater lake sits inside the volcano.' },
    { name: 'Coatepeque', detail: 'A lake fills a broad volcanic caldera.' },
    { name: 'Lempa', detail: 'The river crosses the country on its way to the Pacific.' },
    { name: 'Jiquilisco Bay', detail: 'Mangroves fringe a network of tidal channels.' },
    { name: 'Montecristo', detail: 'Cloud forest covers the high border mountains.' },
    { name: 'Gulf of Fonseca', detail: 'Three countries share this sheltered Pacific inlet.' },
  ],
  climateNormals: {
    city: 'San Salvador',
    period: '1991–2020',
    source: { name: 'Climate table · San Salvador', url: 'https://en.wikipedia.org/wiki/San_Salvador#Climate' },
    highC: [31.3, 32.5, 33.2, 33.0, 31.3, 30.3, 30.8, 30.7, 29.8, 29.7, 30.1, 30.7],
    lowC: [17.5, 18.1, 19.0, 20.4, 20.9, 20.5, 20.0, 20.1, 20.1, 19.9, 18.8, 17.9],
    rainMm: [1.7, 1.2, 10.7, 42.1, 192.8, 264.5, 302.1, 318.5, 331.9, 245.4, 65.0, 5.6],
  },
};
