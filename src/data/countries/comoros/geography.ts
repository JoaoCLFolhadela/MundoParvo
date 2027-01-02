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
            name: 'World Factbook · Comoros',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cn.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Comoros',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cn.json',
          },
        },
        {
          label: 'Coastline',
          value: '340 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Comoros',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cn.json',
          },
        },
        {
          label: 'Sea zone',
          value: '165,100 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('COM'),
        {
          label: 'Lowest point',
          value: 'Indian Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Comoros',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cn.json',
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
            name: 'World Factbook · Comoros',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cn.json',
          },
          note: 'tropical marine; rainy season (November to May)',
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
            name: 'World Factbook · Comoros',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cn.json',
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
            'Southern Africa, group of islands at the northern mouth of the Mozambique Channel, about two-thirds of the way between northern Madagascar and northern Mozambique',
        },
        { name: 'Coordinates', detail: '12 10 S, 44 15 E' },
        { name: 'Relief', detail: 'Volcanic islands, interiors vary from steep mountains to low hills' },
        { name: 'Land area', detail: '2,235 km²' },
        { name: 'Inland water', detail: '0 km²' },
        {
          name: 'Settlement',
          detail:
            "The capital city of Maroni, on the western side of the island of Grande Comore, is the country's largest city; however, Anjouan is the most densely populated of the three islands that comprise Comoros, as shown in this population distribution map",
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
        { name: 'Arable land', detail: '34.9% (2023 est.)' },
        { name: 'Permanent crops', detail: '28.5% (2023 est.)' },
        { name: 'Pasture', detail: '8.1% (2023 est.)' },
        { name: 'Natural resources', detail: 'Fish' },
        { name: 'Farm products', detail: 'Bananas, coconuts, cassava, yams, maize' },
        { name: 'Forest area share', detail: '17.8% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Grande Comore', detail: 'Lava fields cover parts of the largest island.' },
    { name: 'Karthala', detail: 'A broad summit crater crowns this active shield volcano.' },
    { name: 'Anjouan', detail: 'Short valleys cut into steep mountain slopes.' },
    { name: 'Mohéli', detail: 'A forested ridge runs along the small island.' },
    { name: 'Reefs', detail: 'Corals fringe sheltered bays around Mohéli.' },
    { name: 'Islets', detail: 'Small offshore islands dot the southern marine park.' },
  ],
  climateNormals: {
    city: 'Moroni',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=43.25&latitude=-11.7&format=JSON&start=1991&end=2020',
    },
    highC: [30.01, 29.78, 30.18, 29.97, 29.05, 27.9, 26.97, 26.7, 27.21, 28.49, 29.74, 29.58],
    lowC: [24.94, 25.39, 25.56, 25.87, 25.17, 23.75, 23.17, 22.77, 22.2, 23.51, 24.78, 24.74],
    rainMm: [191.3, 158.2, 171.4, 141.9, 62.6, 37.2, 38.1, 21.4, 18.6, 35.6, 36.0, 94.9],
  },
};
