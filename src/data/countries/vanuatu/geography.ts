import type { Geography } from '../../types';
import { shared } from './shared';
import { highestPoint } from '../../peaks';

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
            name: 'World Factbook · Vanuatu',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nh.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Vanuatu',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nh.json',
          },
        },
        {
          label: 'Coastline',
          value: '2,528 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Vanuatu',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nh.json',
          },
        },
        {
          label: 'Sea zone',
          value: '625,600 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('VUT'),
        {
          label: 'Lowest point',
          value: 'Pacific Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Vanuatu',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nh.json',
          },
        },
        { label: 'Longest river', value: 'No comparable figure', confidence: 'unavailable' },
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Tropical monsoon',
          confidence: 'estimate',
          source: {
            name: 'World Factbook · Vanuatu',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nh.json',
          },
          note: 'tropical; moderated by southeast trade winds from May to October; moderate rainfall from November to April; may be affected by cyclones from December to April',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Cyclones',
          confidence: 'official',
          source: {
            name: 'World Factbook · Vanuatu',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nh.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [{ label: 'Mean elevation', value: 'No comparable figure', confidence: 'unavailable' }],
      items: [
        {
          name: 'Setting',
          detail:
            'Oceania, group of islands in the South Pacific Ocean, about three-quarters of the way from Hawaii to Australia',
        },
        { name: 'Coordinates', detail: '16 00 S, 167 00 E' },
        { name: 'Relief', detail: 'Mostly mountainous islands of volcanic origin; narrow coastal plains' },
        { name: 'Land area', detail: '12,189 km²' },
        { name: 'Inland water', detail: '0 km²' },
        {
          name: 'Settlement',
          detail:
            'Three quarters of the population lives in rural areas; the urban populace lives primarily in two cities, Port-Vila and Lugenville; the three largest islands -- Espiritu Santo, Malakula, and Efate -- accommodate over half of the populace',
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
        { name: 'Arable land', detail: '1.6% (2023 est.)' },
        { name: 'Permanent crops', detail: '10.3% (2023 est.)' },
        { name: 'Pasture', detail: '3.4% (2023 est.)' },
        { name: 'Natural resources', detail: 'Manganese, hardwood forests, fish' },
        { name: 'Farm products', detail: 'Coconuts, oranges, yams, cabbages, taro' },
        { name: 'Forest area share', detail: '74.8% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Espiritu Santo', detail: 'The highest peaks rise on the largest island.' },
    { name: 'Tanna', detail: 'Ash plains surround the active Yasur volcano.' },
    { name: 'Ambrym', detail: 'A broad caldera contains active vents.' },
    { name: 'Efate', detail: 'Coral terraces border a hilly interior.' },
    { name: 'Pentecost', detail: 'A mountainous ridge runs along the narrow island.' },
    { name: 'Blue holes', detail: 'Groundwater emerges through limestone into clear pools.' },
  ],
  climateNormals: {
    city: 'Port Vila',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=168.32&latitude=-17.73&format=JSON&start=1991&end=2020',
    },
    highC: [30.21, 30.76, 30.35, 29.61, 28.97, 28.0, 27.25, 27.47, 27.75, 27.75, 28.63, 29.4],
    lowC: [24.74, 24.58, 25.11, 24.24, 22.28, 21.72, 20.67, 19.84, 21.24, 22.02, 22.63, 23.63],
    rainMm: [207.7, 174.0, 243.3, 188.1, 118.4, 99.9, 78.4, 57.4, 63.0, 79.0, 105.3, 133.6],
  },
};
