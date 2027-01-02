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
            name: 'World Factbook · Nauru',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nr.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Nauru',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nr.json',
          },
        },
        {
          label: 'Coastline',
          value: '30 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Nauru',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nr.json',
          },
        },
        {
          label: 'Sea zone',
          value: '310,600 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('NRU'),
        {
          label: 'Lowest point',
          value: 'Pacific Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Nauru',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nr.json',
          },
        },
        longestRiver('NRU'),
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
            name: 'World Factbook · Nauru',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nr.json',
          },
          note: 'tropical with a monsoonal pattern; rainy season (November to February)',
        },
        { label: 'Mean temperature', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Rainfall', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Drought',
          confidence: 'official',
          source: {
            name: 'World Factbook · Nauru',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nr.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [{ label: 'Mean elevation', value: 'No comparable figure', confidence: 'unavailable' }],
      items: [
        { name: 'Setting', detail: 'Oceania, island in the South Pacific Ocean, south of the Marshall Islands' },
        { name: 'Coordinates', detail: '0 32 S, 166 55 E' },
        {
          name: 'Relief',
          detail: 'Sandy beach rises to fertile ring around raised coral reefs with phosphate plateau in center',
        },
        { name: 'Land area', detail: '21 km²' },
        { name: 'Inland water', detail: '0 km²' },
        {
          name: 'Settlement',
          detail: 'Most people live in the fertile coastal areas, especially along the southwest coast',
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
        { name: 'Arable land', detail: '0% (2022 est.)' },
        { name: 'Permanent crops', detail: '20% (2023 est.)' },
        { name: 'Pasture', detail: '0% (2022 est.)' },
        { name: 'Natural resources', detail: 'Phosphates, fish' },
        { name: 'Farm products', detail: 'Coconuts, tropical fruits, pork, eggs, pork offal' },
        { name: 'Forest area share', detail: '0% (2022 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Coastal belt', detail: 'A narrow ring of low ground surrounds the interior.' },
    { name: 'Topside', detail: 'A raised limestone plateau occupies the centre.' },
    { name: 'Pinnacles', detail: 'Phosphate extraction exposed jagged limestone columns.' },
    { name: 'Buada', detail: 'A freshwater to brackish lagoon lies in an inland depression.' },
    { name: 'Anibare Bay', detail: 'A broad sandy bay indents the east coast.' },
    { name: 'Fringing reef', detail: 'A shallow reef platform borders the island.' },
  ],
  climateNormals: {
    city: 'Yaren',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=166.92&latitude=-0.55&format=JSON&start=1991&end=2020',
    },
    highC: [30.36, 29.97, 30.13, 29.65, 30.32, 30.09, 30.12, 30.5, 30.45, 30.26, 30.8, 30.82],
    lowC: [25.36, 25.05, 25.26, 25.53, 26.06, 25.35, 26.02, 25.77, 25.83, 25.7, 25.61, 25.84],
    rainMm: [184.5, 167.8, 176.4, 166.2, 124.0, 110.1, 117.5, 116.2, 107.7, 133.3, 131.4, 205.2],
  },
};
