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
            name: 'World Factbook · Solomon Islands',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/bp.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Solomon Islands',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/bp.json',
          },
        },
        {
          label: 'Coastline',
          value: '5,313 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Solomon Islands',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/bp.json',
          },
        },
        {
          label: 'Sea zone',
          value: '1.61M km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('SLB'),
        {
          label: 'Lowest point',
          value: 'Pacific Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Solomon Islands',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/bp.json',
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
            name: 'World Factbook · Solomon Islands',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/bp.json',
          },
          note: 'tropical monsoon; few temperature and weather extremes',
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
            name: 'World Factbook · Solomon Islands',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/bp.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [{ label: 'Mean elevation', value: 'No comparable figure', confidence: 'unavailable' }],
      items: [
        { name: 'Setting', detail: 'Oceania, group of islands in the South Pacific Ocean, east of Papua New Guinea' },
        { name: 'Coordinates', detail: '8 00 S, 159 00 E' },
        { name: 'Relief', detail: 'Mostly rugged mountains with some low coral atolls' },
        { name: 'Land area', detail: '27,986 km²' },
        { name: 'Inland water', detail: '910 km²' },
        {
          name: 'Settlement',
          detail:
            'Most of the population lives along the coastal regions; about one in five live in urban areas, and of these about two thirds reside in Honiara, the largest town and chief port',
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
        { name: 'Arable land', detail: '0.8% (2023 est.)' },
        { name: 'Permanent crops', detail: '2.8% (2023 est.)' },
        { name: 'Pasture', detail: '0.3% (2023 est.)' },
        { name: 'Natural resources', detail: 'Fish, forests, gold, bauxite, phosphates, lead, zinc, nickel' },
        { name: 'Farm products', detail: 'Oil palm fruit, coconuts, sweet potatoes, yams, taro' },
        { name: 'Forest area share', detail: '89.9% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Guadalcanal', detail: 'High mountains rise behind the northern coastal plain.' },
    { name: 'Malaita', detail: 'A narrow mountain backbone runs along the island.' },
    { name: 'Marovo Lagoon', detail: 'A double barrier reef shelters a vast lagoon.' },
    { name: 'Rennell', detail: 'Uplifted coral forms the island’s limestone surface.' },
    { name: 'Lake Tegano', detail: 'An old lagoon forms a brackish lake on Rennell.' },
    { name: 'Savo', detail: 'A volcanic cone rises northwest of Honiara.' },
  ],
  climateNormals: {
    city: 'Honiara',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=159.95&latitude=-9.43&format=JSON&start=1991&end=2020',
    },
    highC: [33.29, 31.71, 30.94, 30.95, 30.7, 30.23, 29.89, 30.0, 30.77, 31.52, 32.12, 33.0],
    lowC: [22.81, 22.81, 22.03, 22.58, 22.12, 21.83, 21.75, 20.47, 21.38, 21.7, 21.62, 22.04],
    rainMm: [237.2, 294.6, 274.0, 195.0, 191.0, 126.9, 114.7, 108.8, 102.9, 139.8, 149.1, 210.5],
  },
};
