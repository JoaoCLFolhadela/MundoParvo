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
          value: 'Indonesia',
          confidence: 'official',
          source: {
            name: 'World Factbook · Papua New Guinea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/pp.json',
          },
        },
        {
          label: 'Land border',
          value: '824 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Papua New Guinea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/pp.json',
          },
        },
        {
          label: 'Coastline',
          value: '5,152 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Papua New Guinea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/pp.json',
          },
        },
        {
          label: 'Sea zone',
          value: '2.41M km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('PNG'),
        {
          label: 'Lowest point',
          value: 'Pacific Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Papua New Guinea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/pp.json',
          },
        },
        longestRiver('PNG'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Tropical rainforest, Mountain',
          confidence: 'estimate',
          source: {
            name: 'World Factbook · Papua New Guinea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/pp.json',
          },
          note: 'tropical; northwest monsoon (December to March), southeast monsoon (May to October); slight seasonal temperature variation',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        {
          label: 'Record high',
          value: '39.4 °C',
          confidence: 'estimate',
          source: {
            name: 'Cosmundus national extremes compilation',
            url: 'https://www.cosmundus.com/en/extreme-temperatures/',
          },
          year: '1976',
          note: 'Reported at Lae Nadzab Airport.',
        },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Earthquakes and volcanic eruptions',
          confidence: 'official',
          source: {
            name: 'World Factbook · Papua New Guinea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/pp.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '667 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Papua New Guinea',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/pp.json',
          },
        },
      ],
      items: [
        {
          name: 'Setting',
          detail:
            'Oceania, group of islands including the eastern half of the island of New Guinea between the Coral Sea and the South Pacific Ocean, east of Indonesia',
        },
        { name: 'Coordinates', detail: '6 00 S, 147 00 E' },
        { name: 'Relief', detail: 'Mostly mountains with coastal lowlands and rolling foothills' },
        { name: 'Land area', detail: '452,860 km²' },
        { name: 'Inland water', detail: '9,980 km²' },
        {
          name: 'Settlement',
          detail:
            'Population concentrated in the highlands and eastern coastal areas on the island of New Guinea; predominantly a rural distribution with only about one fifth of the population residing in urban areas',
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
        { name: 'Permanent crops', detail: '2% (2023 est.)' },
        { name: 'Pasture', detail: '0.4% (2023 est.)' },
        { name: 'Natural resources', detail: 'Gold, copper, silver, natural gas, timber, oil, fisheries' },
        { name: 'Farm products', detail: 'Oil palm fruit, coconuts, bananas, fruits, sweet potatoes' },
        { name: 'Forest area share', detail: '75.2% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Central Range', detail: 'Rugged mountains run along New Guinea’s spine.' },
    { name: 'Sepik', detail: 'A winding river crosses the northern lowlands.' },
    { name: 'Fly', detail: 'An extensive delta opens into the Gulf of Papua.' },
    { name: 'New Britain', detail: 'Active volcanoes shape the northern coast.' },
    { name: 'Huon Peninsula', detail: 'Raised coral terraces record tectonic uplift.' },
    { name: 'Bougainville', detail: 'A volcanic range forms the island’s backbone.' },
  ],
  climateNormals: {
    city: 'Port Moresby',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=147.15&latitude=-9.48&format=JSON&start=1991&end=2020',
    },
    highC: [32.35, 31.97, 32.49, 32.11, 31.43, 31.8, 31.84, 31.8, 33.04, 32.0, 32.45, 32.62],
    lowC: [24.74, 24.78, 24.45, 24.53, 23.51, 23.03, 21.57, 21.67, 21.98, 23.06, 24.07, 24.68],
    rainMm: [218.2, 196.1, 264.4, 151.5, 89.3, 57.9, 22.9, 29.1, 27.0, 41.2, 65.7, 118.4],
  },
};
