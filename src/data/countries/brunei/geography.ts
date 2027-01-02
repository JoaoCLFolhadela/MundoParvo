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
          value: 'Malaysia',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Brunei',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/bx.json',
          },
        },
        {
          label: 'Land border',
          value: '266 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Brunei',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/bx.json',
          },
        },
        {
          label: 'Coastline',
          value: '161 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Brunei',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/bx.json',
          },
        },
        {
          label: 'Sea zone',
          value: '43,300 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('BRN'),
        {
          label: 'Lowest point',
          value: 'South China Sea 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Brunei',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/bx.json',
          },
        },
        longestRiver('BRN'),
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
            name: 'CIA World Factbook · Brunei',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/bx.json',
          },
          note: 'tropical; hot, humid, rainy',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Floods',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Brunei',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/bx.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '478 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Brunei',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/bx.json',
          },
        },
      ],
      items: [
        { name: 'Separated districts', detail: 'Malaysian territory separates the two parts of Brunei.' },
        { name: 'Plain', detail: 'The main towns occupy coastal lowlands.' },
        { name: 'Hills', detail: 'Low ridges dominate the west.' },
        { name: 'Mountains', detail: 'Eastern land rises sharply inland.' },
        { name: 'Peatlands', detail: 'Swamp forests occupy poorly drained basins.' },
        { name: 'Mudflats', detail: 'Fine sediment settles inside Brunei Bay.' },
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
        { name: 'Oil', detail: 'Seria was the site of a major discovery in 1929.' },
        { name: 'Gas', detail: 'Lumut hosts a liquefaction plant.' },
        { name: 'Timber', detail: 'Forests contain tropical hardwoods.' },
        { name: 'Sago', detail: 'Palms supply starch for ambuyat.' },
        { name: 'Rice', detail: 'Irrigated plots produce local varieties.' },
        { name: 'Fish', detail: 'Coastal waters support small fishing fleets.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Temburong', detail: 'Rainforest covers steep eastern ridges.' },
    { name: 'Belait', detail: 'A broad river winds through the western lowlands.' },
    { name: 'Tutong', detail: 'Sand separates a lagoon from the open sea.' },
    { name: 'Brunei Bay', detail: 'Tidal channels thread through mangrove islands.' },
    { name: 'Bukit Pagon', detail: 'A mountain on the Malaysian border marks the high point.' },
    { name: 'Seria', detail: 'Oil wells stand close to a sandy shore.' },
  ],
  climateNormals: {
    city: 'Bandar Seri Begawan',
    period: '1991–2020',
    source: {
      name: 'Climate table · Bandar Seri Begawan',
      url: 'https://en.wikipedia.org/wiki/Bandar_Seri_Begawan#Climate',
    },
    highC: [33.0, 33.4, 34.3, 34.5, 34.8, 34.5, 34.7, 35.1, 34.6, 33.9, 33.6, 33.5],
    lowC: [22.1, 22.4, 22.7, 22.8, 22.8, 22.6, 22.4, 22.4, 22.3, 22.3, 22.6, 22.5],
    rainMm: [320.6, 162.9, 143.4, 241.8, 260.3, 237.7, 241.8, 231.5, 235.1, 313.6, 322.9, 358.9],
  },
};
