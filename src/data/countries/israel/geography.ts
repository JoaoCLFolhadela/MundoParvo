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
          value: 'Egypt, Jordan, Lebanon, Palestine and Syria',
          confidence: 'official',
          source: {
            name: 'World Factbook · Israel',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/is.json',
          },
        },
        {
          label: 'Land border',
          value: '1,068 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Israel',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/is.json',
          },
        },
        {
          label: 'Coastline',
          value: '273 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Israel',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/is.json',
          },
        },
        {
          label: 'Sea zone',
          value: '24,600 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('ISR'),
        {
          label: 'Lowest point',
          value: 'Dead Sea -431 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Israel',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/is.json',
          },
        },
        longestRiver('ISR'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Mediterranean, Desert',
          confidence: 'estimate',
          source: {
            name: 'World Factbook · Israel',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/is.json',
          },
          note: 'temperate; hot and dry in southern and eastern desert areas',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        {
          label: 'Record high',
          value: '54 °C',
          confidence: 'estimate',
          source: { name: 'Israel Meteorological Service', url: 'https://ims.gov.il/he/node/286' },
          year: '1942',
          note: 'Reported at Tirat Zvi.',
        },
        {
          label: 'Record low',
          value: '-14.2 °C',
          confidence: 'estimate',
          source: {
            name: 'Israel Central Bureau of Statistics',
            url: 'https://www.cbs.gov.il/he/publications/DocLib/isr_in_n/isr_in_n16e.pdf',
          },
          year: '2015',
          note: 'Reported at Merom Golan.',
        },
        {
          label: 'Main hazard',
          value: 'Sandstorms',
          confidence: 'official',
          source: {
            name: 'World Factbook · Israel',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/is.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '508 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Israel',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/is.json',
          },
        },
      ],
      items: [
        { name: 'Setting', detail: 'Middle East, bordering the Mediterranean Sea, between Egypt and Lebanon' },
        { name: 'Coordinates', detail: '31 30 N, 34 45 E' },
        {
          name: 'Relief',
          detail: 'Negev desert in the south; low coastal plain; central mountains; Jordan Rift Valley',
        },
        { name: 'Land area', detail: '21,497 km²' },
        { name: 'Inland water', detail: '440 km²' },
        {
          name: 'Settlement',
          detail:
            'Population concentrated in and around Tel-Aviv, as well as around the Sea of Galilee; the south remains sparsely populated, with the exception of the shore of the Gulf of Aqaba',
        },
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
        { name: 'Arable land', detail: '12.5% (2023 est.)' },
        { name: 'Permanent crops', detail: '4.7% (2023 est.)' },
        { name: 'Pasture', detail: '7.6% (2023 est.)' },
        {
          name: 'Natural resources',
          detail: 'Timber, potash, copper ore, natural gas, phosphate rock, magnesium bromide, clays, sand',
        },
        { name: 'Farm products', detail: 'Milk, chicken, potatoes, tomatoes, tangerines/mandarins' },
        { name: 'Forest area share', detail: '6.7% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Coastal plain', detail: 'A narrow plain follows the Mediterranean shore.' },
    { name: 'Galilee', detail: 'Hills rise inland from the northern coast.' },
    { name: 'Negev', detail: 'A desert landscape dominates the south.' },
    { name: 'Jordan Valley', detail: 'The valley follows a deep tectonic depression.' },
    { name: 'Dead Sea', detail: 'This saline lake lies far below sea level.' },
    { name: 'Makhtesh Ramon', detail: 'Erosion hollowed out a broad basin in the Negev.' },
  ],
  climateNormals: {
    city: 'Jerusalem',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=35.22&latitude=31.78&format=JSON&start=1991&end=2020',
    },
    highC: [25.84, 29.47, 34.63, 38.06, 40.16, 42.52, 41.36, 41.83, 42.04, 38.75, 34.27, 28.68],
    lowC: [-0.57, -0.05, 1.56, 3.6, 10.57, 12.58, 16.41, 18.07, 14.45, 11.34, 3.53, 1.33],
    rainMm: [82.1, 57.6, 38.1, 16.2, 4.3, 0.6, 0.6, 0.3, 1.2, 13.6, 42.3, 74.7],
  },
};
