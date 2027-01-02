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
            name: 'World Factbook · Dominica',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/do.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Dominica',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/do.json',
          },
        },
        {
          label: 'Coastline',
          value: '148 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Dominica',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/do.json',
          },
        },
        {
          label: 'Sea zone',
          value: '28,700 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('DMA'),
        {
          label: 'Lowest point',
          value: 'Caribbean Sea 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Dominica',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/do.json',
          },
        },
        longestRiver('DMA'),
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
            name: 'World Factbook · Dominica',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/do.json',
          },
          note: 'tropical; moderated by northeast trade winds; heavy rainfall',
        },
        { label: 'Mean temperature', value: 'No comparable figure', confidence: 'unavailable' },
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Flash flooding',
          confidence: 'official',
          source: {
            name: 'World Factbook · Dominica',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/do.json',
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
            'Caribbean, island between the Caribbean Sea and the North Atlantic Ocean, about halfway between Puerto Rico and Trinidad and Tobago',
        },
        { name: 'Coordinates', detail: '15 25 N, 61 20 W' },
        { name: 'Relief', detail: 'Rugged mountains of volcanic origin' },
        { name: 'Land area', detail: '751 km²' },
        { name: 'Inland water', detail: 'Negligible' },
        {
          name: 'Settlement',
          detail:
            'Population is mostly clustered along the coast, with roughly a third living in the parish of St. George, in or around the capital of Roseau; the volcanic interior is sparsely populated',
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
        { name: 'Arable land', detail: '8% (2023 est.)' },
        { name: 'Permanent crops', detail: '22.7% (2023 est.)' },
        { name: 'Pasture', detail: '2.7% (2023 est.)' },
        { name: 'Natural resources', detail: 'Timber, hydropower, arable land' },
        { name: 'Farm products', detail: 'Taro, grapefruits, yams, bananas, coconuts' },
        { name: 'Forest area share', detail: '76.6% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Morne Diablotins', detail: 'The highest peak rises in the northern mountains.' },
    { name: 'Boiling Lake', detail: 'Volcanic heat keeps water bubbling in a flooded vent.' },
    { name: 'Titou Gorge', detail: 'A narrow channel cuts through volcanic rock.' },
    { name: 'Central ridge', detail: 'Cloud forest covers the wet highlands.' },
    { name: 'Roseau Valley', detail: 'A river descends from the interior to the Caribbean.' },
    { name: 'Scott’s Head', detail: 'A narrow isthmus joins a headland to the south coast.' },
  ],
  climateNormals: {
    city: 'Roseau',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=-61.39&latitude=15.3&format=JSON&start=1991&end=2020',
    },
    highC: [27.84, 28.64, 28.96, 29.37, 30.19, 29.58, 29.6, 30.21, 30.82, 30.06, 29.3, 28.77],
    lowC: [22.67, 22.13, 22.51, 23.11, 24.36, 24.61, 25.38, 25.61, 25.08, 24.86, 24.49, 22.99],
    rainMm: [69.8, 48.0, 49.6, 68.4, 99.8, 126.3, 154.1, 168.3, 177.9, 182.6, 166.8, 100.4],
  },
};
