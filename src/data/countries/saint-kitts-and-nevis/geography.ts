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
            name: 'World Factbook · Saint Kitts and Nevis',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/sc.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Saint Kitts and Nevis',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/sc.json',
          },
        },
        {
          label: 'Coastline',
          value: '135 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Saint Kitts and Nevis',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/sc.json',
          },
        },
        {
          label: 'Sea zone',
          value: '9,534 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('KNA'),
        {
          label: 'Lowest point',
          value: 'Caribbean Sea 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Saint Kitts and Nevis',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/sc.json',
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
          value: 'Tropical savanna',
          confidence: 'estimate',
          source: {
            name: 'World Factbook · Saint Kitts and Nevis',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/sc.json',
          },
          note: 'tropical, tempered by constant sea breezes; little seasonal temperature variation; rainy season (May to November)',
        },
        { label: 'Mean temperature', value: 'No comparable figure', confidence: 'unavailable' },
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Hurricanes',
          confidence: 'official',
          source: {
            name: 'World Factbook · Saint Kitts and Nevis',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/sc.json',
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
            'Caribbean, islands in the Caribbean Sea, about one-third of the way from Puerto Rico to Trinidad and Tobago',
        },
        { name: 'Coordinates', detail: '17 20 N, 62 45 W' },
        { name: 'Relief', detail: 'Volcanic with mountainous interiors' },
        { name: 'Land area', detail: '261 km²' },
        { name: 'Inland water', detail: '0 km²' },
        {
          name: 'Settlement',
          detail: 'Population clusters are found in the small towns located on the periphery of both islands',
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
        { name: 'Arable land', detail: '19.2% (2023 est.)' },
        { name: 'Permanent crops', detail: '0.4% (2023 est.)' },
        { name: 'Pasture', detail: '3.5% (2023 est.)' },
        { name: 'Natural resources', detail: 'Arable land' },
        { name: 'Farm products', detail: 'Coconuts, tropical fruits, root vegetables, vegetables, eggs' },
        { name: 'Forest area share', detail: '42.3% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Saint Kitts', detail: 'A central chain of volcanic mountains runs along the island.' },
    { name: 'Nevis', detail: 'A single high cone dominates the island.' },
    { name: 'The Narrows', detail: 'A shallow channel divides the two islands.' },
    { name: 'Mount Liamuiga', detail: 'A crater crowns the highest peak.' },
    { name: 'Southeast Peninsula', detail: 'Low hills separate salt ponds and bays.' },
    { name: 'Basseterre', detail: 'The capital occupies a coastal basin.' },
  ],
  climateNormals: {
    city: 'Basseterre',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=-62.73&latitude=17.30&format=JSON&start=1991&end=2020',
    },
    highC: [27.85, 27.55, 28.31, 29.15, 29.99, 29.4, 29.52, 29.96, 30.35, 30.34, 29.06, 28.78],
    lowC: [22.88, 22.93, 22.72, 23.33, 24.31, 25.64, 25.5, 26.12, 25.97, 25.66, 24.58, 23.31],
    rainMm: [28.5, 23.7, 24.2, 36.3, 70.1, 55.2, 69.4, 81.5, 111.0, 122.5, 97.8, 52.7],
  },
};
