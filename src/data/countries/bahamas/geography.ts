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
            name: 'CIA World Factbook · Bahamas',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bf.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Bahamas',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bf.json',
          },
        },
        {
          label: 'Coastline',
          value: '3,542 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Bahamas',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bf.json',
          },
        },
        {
          label: 'Sea zone',
          value: '621,400 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('BHS'),
        {
          label: 'Lowest point',
          value: 'Atlantic Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Bahamas',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bf.json',
          },
        },
        longestRiver('BHS'),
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
            name: 'CIA World Factbook · Bahamas',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bf.json',
          },
          note: 'tropical marine; moderated by warm waters of Gulf Stream',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Hurricanes',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Bahamas',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bf.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [{ label: 'Mean elevation', value: 'No comparable figure', confidence: 'unavailable' }],
      items: [
        { name: 'Banks', detail: 'Shallow platforms support strings of islands.' },
        { name: 'Cays', detail: 'Sand accumulates along bank margins.' },
        { name: 'Channels', detail: 'Deep ocean separates the platforms.' },
        { name: 'Ridges', detail: 'Ancient dunes hardened into limestone.' },
        { name: 'Blue holes', detail: 'Water floods vertical cave shafts.' },
        { name: 'Flats', detail: 'Tides expose sheets of pale sediment.' },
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
        { name: 'Salt', detail: 'Great Inagua uses evaporation ponds.' },
        { name: 'Conch', detail: 'Fishers gather large marine snails.' },
        { name: 'Lobster', detail: 'Spiny lobster is an important seafood export.' },
        { name: 'Pine', detail: 'Caribbean pine grows on northern islands.' },
        { name: 'Aragonite', detail: 'Carbonate sands accumulate on the shallow banks.' },
        { name: 'Sisal', detail: 'Fibre production once supported plantations.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Andros', detail: 'Pine woods grow above flooded cave systems.' },
    { name: 'Exuma', detail: 'Tidal streams cut through strings of cays.' },
    { name: 'Long Island', detail: 'Dean’s Blue Hole opens beside a beach.' },
    { name: 'Eleuthera', detail: 'A narrow ridge separates ocean and bank waters.' },
    { name: 'Inagua', detail: 'Salt ponds attract flamingos.' },
    { name: 'Abaco', detail: 'A barrier of cays shelters shallow water.' },
  ],
  climateNormals: {
    city: 'Nassau',
    period: '1961–1990',
    source: { name: 'Climate table · Nassau, Bahamas', url: 'https://en.wikipedia.org/wiki/Nassau,_Bahamas#Climate' },
    highC: [25.2, 25.3, 26.5, 27.7, 29.2, 30.7, 31.7, 31.8, 31.3, 29.7, 27.7, 25.9],
    lowC: [16.7, 16.9, 17.7, 19.0, 21.0, 22.9, 23.7, 23.8, 23.6, 22.2, 20.0, 17.7],
    rainMm: [47.2, 40.3, 39.8, 53.8, 116.3, 232.9, 157.7, 215.9, 171.4, 175.5, 56.6, 51.8],
  },
};
