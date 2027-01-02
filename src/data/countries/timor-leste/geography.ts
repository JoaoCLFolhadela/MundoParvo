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
            name: 'World Factbook · Timor-Leste',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/tt.json',
          },
        },
        {
          label: 'Land border',
          value: '253 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Timor-Leste',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/tt.json',
          },
        },
        {
          label: 'Coastline',
          value: '706 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Timor-Leste',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/tt.json',
          },
        },
        {
          label: 'Sea zone',
          value: '77,800 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('TLS'),
        {
          label: 'Lowest point',
          value: 'Timor Sea, Savu Sea, and Banda Sea 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Timor-Leste',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/tt.json',
          },
        },
        longestRiver('TLS'),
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
            name: 'World Factbook · Timor-Leste',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/tt.json',
          },
          note: 'tropical; hot, humid; distinct rainy and dry seasons',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Flash floods and landslides',
          confidence: 'official',
          source: {
            name: 'World Factbook · Timor-Leste',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/tt.json',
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
            'Southeastern Asia, northwest of Australia in the Lesser Sunda Islands at the eastern end of the Indonesian archipelago; note - Timor-Leste includes the eastern half of the island of Timor, the Oecussi (Ambeno) region on the northwest portion of the island of Timor, and the islands of Pulau Atauro and Pulau Jaco',
        },
        { name: 'Coordinates', detail: '8 50 S, 125 55 E' },
        { name: 'Relief', detail: 'Mountainous' },
        { name: 'Land area', detail: '14,874 km²' },
        { name: 'Inland water', detail: '0 km²' },
        {
          name: 'Settlement',
          detail:
            'Most of the population is concentrated in the western third of the country, particularly around Dili',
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
        { name: 'Arable land', detail: '7.5% (2023 est.)' },
        { name: 'Permanent crops', detail: '5.4% (2023 est.)' },
        { name: 'Pasture', detail: '10.1% (2023 est.)' },
        { name: 'Natural resources', detail: 'Gold, petroleum, natural gas, manganese, marble' },
        { name: 'Farm products', detail: 'Maize, rice, coconuts, root vegetables, vegetables' },
        { name: 'Forest area share', detail: '71% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Central mountains', detail: 'A rugged spine crosses the eastern half of Timor.' },
    { name: 'Ramelau', detail: 'The highest summit stands in the western highlands.' },
    { name: 'Atauro', detail: 'A mountainous island rises north of Dili.' },
    { name: 'Jaco', detail: 'A small island lies just beyond Timor’s eastern tip.' },
    { name: 'Oecusse', detail: 'This coastal exclave is surrounded on land by Indonesia.' },
    { name: 'Iralalaro', detail: 'A shallow lake occupies a limestone basin in the east.' },
  ],
  climateNormals: {
    city: 'Dili',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=125.56&latitude=-8.56&format=JSON&start=1991&end=2020',
    },
    highC: [34.09, 32.32, 33.83, 34.5, 33.03, 32.94, 32.05, 33.15, 33.93, 35.34, 35.66, 35.14],
    lowC: [23.61, 23.33, 22.1, 22.1, 21.1, 19.77, 19.59, 19.05, 19.99, 21.42, 22.73, 24.13],
    rainMm: [229.4, 191.5, 124.3, 81.9, 39.4, 22.2, 7.4, 4.0, 3.6, 12.1, 62.7, 162.8],
  },
};
