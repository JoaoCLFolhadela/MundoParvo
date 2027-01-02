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
            name: 'World Factbook · Grenada',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/gj.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Grenada',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/gj.json',
          },
        },
        {
          label: 'Coastline',
          value: '121 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Grenada',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/gj.json',
          },
        },
        {
          label: 'Sea zone',
          value: '25,700 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('GRD'),
        {
          label: 'Lowest point',
          value: 'Caribbean Sea 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Grenada',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/gj.json',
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
            name: 'World Factbook · Grenada',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/gj.json',
          },
          note: 'tropical; tempered by northeast trade winds',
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
            name: 'World Factbook · Grenada',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/gj.json',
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
          detail: 'Caribbean, island between the Caribbean Sea and Atlantic Ocean, north of Trinidad and Tobago',
        },
        { name: 'Coordinates', detail: '12 07 N, 61 40 W' },
        { name: 'Relief', detail: 'Volcanic in origin with central mountains' },
        { name: 'Land area', detail: '344 km²' },
        { name: 'Inland water', detail: '0 km²' },
        {
          name: 'Settlement',
          detail:
            "Approximately one third of the population is found in the capital of St. George's; the island's population is concentrated along the coast",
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
        { name: 'Arable land', detail: '8.8% (2023 est.)' },
        { name: 'Permanent crops', detail: '11.8% (2023 est.)' },
        { name: 'Pasture', detail: '2.9% (2023 est.)' },
        { name: 'Natural resources', detail: 'Timber, tropical fruit' },
        { name: 'Farm products', detail: 'Sugarcane, coconuts, eggs, vegetables, fruits' },
        { name: 'Forest area share', detail: '52.1% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Grand Etang', detail: 'A crater lake sits high in the forested interior.' },
    { name: 'Mount Saint Catherine', detail: 'The highest mountain rises in northern Grenada.' },
    { name: 'Carriacou', detail: 'Hills and reefs mark the largest Grenadine island in the country.' },
    { name: 'Petite Martinique', detail: 'A small volcanic island lies northeast of Carriacou.' },
    { name: 'Grand Anse', detail: 'A long sandy bay faces the Caribbean.' },
    { name: 'Kick ’em Jenny', detail: 'A submarine volcano rises north of Grenada.' },
  ],
  climateNormals: {
    city: "St. George's",
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=-61.75&latitude=12.05&format=JSON&start=1991&end=2020',
    },
    highC: [28.52, 28.13, 28.41, 29.38, 29.77, 29.57, 29.64, 30.01, 30.28, 30.11, 29.41, 28.82],
    lowC: [24.32, 23.86, 24.34, 24.61, 25.53, 25.63, 25.85, 25.87, 25.82, 25.76, 25.68, 24.64],
    rainMm: [53.0, 28.8, 33.2, 36.3, 74.4, 150.6, 158.1, 163.4, 146.4, 159.3, 174.9, 95.5],
  },
};
