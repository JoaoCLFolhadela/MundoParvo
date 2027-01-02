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
            name: 'World Factbook · Palau',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ps.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Palau',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ps.json',
          },
        },
        {
          label: 'Coastline',
          value: '1,519 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Palau',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ps.json',
          },
        },
        {
          label: 'Sea zone',
          value: '617,500 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('PLW'),
        {
          label: 'Lowest point',
          value: 'Pacific Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Palau',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ps.json',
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
          value: 'Tropical rainforest',
          confidence: 'estimate',
          source: {
            name: 'World Factbook · Palau',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ps.json',
          },
          note: 'tropical; hot and humid; wet season May to November',
        },
        { label: 'Mean temperature', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Rainfall', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Typhoons',
          confidence: 'official',
          source: {
            name: 'World Factbook · Palau',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ps.json',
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
          detail: 'Oceania, group of islands in the North Pacific Ocean, southeast of the Philippines',
        },
        { name: 'Coordinates', detail: '7 30 N, 134 30 E' },
        {
          name: 'Relief',
          detail:
            'Varying topography from the high, mountainous main island of Babelthuap to low, coral islands usually fringed by large barrier reefs',
        },
        { name: 'Land area', detail: '459 km²' },
        { name: 'Inland water', detail: '0 km²' },
        {
          name: 'Settlement',
          detail: 'Most of the population is located on the southern end of the main island of Babelthuap',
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
        { name: 'Arable land', detail: '0.7% (2023 est.)' },
        { name: 'Permanent crops', detail: '4.3% (2023 est.)' },
        { name: 'Pasture', detail: '4.3% (2023 est.)' },
        {
          name: 'Natural resources',
          detail: 'Forests, minerals (especially gold), marine products, deep-seabed minerals',
        },
        { name: 'Farm products', detail: 'Coconuts, cassava , sweet potatoes, fish, pigs' },
        { name: 'Forest area share', detail: '90.6% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Babeldaob', detail: 'The largest island has a hilly volcanic interior.' },
    { name: 'Rock Islands', detail: 'Undercut limestone islets rise from sheltered lagoons.' },
    { name: 'Jellyfish Lake', detail: 'A marine lake connects to the sea through porous rock.' },
    { name: 'Kayangel', detail: 'A low coral atoll lies in the north.' },
    { name: 'Peleliu', detail: 'Limestone ridges rise above a low reef platform.' },
    { name: 'Palau Trench', detail: 'The seabed drops steeply east of the archipelago.' },
  ],
  climateNormals: {
    city: 'Ngerulmud',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=134.62&latitude=7.5&format=JSON&start=1991&end=2020',
    },
    highC: [29.83, 29.38, 30.14, 30.5, 30.56, 30.51, 29.93, 30.08, 30.6, 30.06, 30.09, 30.05],
    lowC: [25.36, 25.22, 25.37, 25.98, 26.15, 25.95, 25.61, 24.79, 25.77, 25.94, 26.12, 25.67],
    rainMm: [222.3, 201.4, 177.6, 177.0, 256.4, 330.9, 367.7, 299.2, 271.5, 242.1, 227.1, 254.2],
  },
};
