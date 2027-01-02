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
            name: 'World Factbook · Saint Lucia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/st.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Saint Lucia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/st.json',
          },
        },
        {
          label: 'Coastline',
          value: '158 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Saint Lucia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/st.json',
          },
        },
        {
          label: 'Sea zone',
          value: '15,500 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('LCA'),
        {
          label: 'Lowest point',
          value: 'Caribbean Sea 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Saint Lucia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/st.json',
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
            name: 'World Factbook · Saint Lucia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/st.json',
          },
          note: 'tropical, moderated by northeast trade winds; dry season January to April, rainy season May to August',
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
            name: 'World Factbook · Saint Lucia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/st.json',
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
          detail: 'Caribbean, island between the Caribbean Sea and North Atlantic Ocean, north of Trinidad and Tobago',
        },
        { name: 'Coordinates', detail: '13 53 N, 60 58 W' },
        { name: 'Relief', detail: 'Volcanic and mountainous with broad, fertile valleys' },
        { name: 'Land area', detail: '606 km²' },
        { name: 'Inland water', detail: '10 km²' },
        {
          name: 'Settlement',
          detail:
            'Most of the population is found on the periphery of the island, with a larger concentration in the north around the capital of Castries',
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
        { name: 'Arable land', detail: '4.4% (2023 est.)' },
        { name: 'Permanent crops', detail: '11.3% (2023 est.)' },
        { name: 'Pasture', detail: '0.6% (2023 est.)' },
        {
          name: 'Natural resources',
          detail: 'Forests, sandy beaches, minerals (pumice), mineral springs, geothermal potential',
        },
        { name: 'Farm products', detail: 'Coconuts, bananas, tropical fruits, fruits, root vegetables' },
        { name: 'Forest area share', detail: '53.7% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Pitons', detail: 'Twin volcanic spires rise above the southwest coast.' },
    { name: 'Mount Gimie', detail: 'A high forested ridge reaches the island’s summit.' },
    { name: 'Sulphur Springs', detail: 'Steam vents and mud pools mark a geothermal area.' },
    { name: 'Marigot Bay', detail: 'Steep slopes shelter a narrow harbour.' },
    { name: 'Roseau Valley', detail: 'The valley opens onto the west coast.' },
    { name: 'Pigeon Island', detail: 'A causeway connects the headland to the mainland.' },
  ],
  climateNormals: {
    city: 'Castries',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=-60.99&latitude=14.01&format=JSON&start=1991&end=2020',
    },
    highC: [28.65, 28.57, 29.0, 29.84, 30.4, 29.88, 30.01, 30.25, 30.87, 30.53, 29.53, 29.26],
    lowC: [23.64, 23.31, 23.66, 24.23, 25.26, 25.34, 25.84, 26.16, 25.63, 25.66, 25.38, 24.14],
    rainMm: [76.0, 58.5, 86.8, 105.9, 115.3, 146.7, 160.9, 191.9, 205.5, 209.6, 202.8, 95.8],
  },
};
