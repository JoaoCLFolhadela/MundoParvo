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
            name: 'World Factbook · Samoa',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ws.json',
          },
        },
        {
          label: 'Land border',
          value: '0 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Samoa',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ws.json',
          },
        },
        {
          label: 'Coastline',
          value: '403 km',
          confidence: 'official',
          source: {
            name: 'World Factbook · Samoa',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ws.json',
          },
        },
        {
          label: 'Sea zone',
          value: '131,000 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('WSM'),
        {
          label: 'Lowest point',
          value: 'Pacific Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'World Factbook · Samoa',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ws.json',
          },
        },
        longestRiver('WSM'),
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
            name: 'World Factbook · Samoa',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ws.json',
          },
          note: 'tropical; rainy season (November to April), dry season (May to October)',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        {
          label: 'Record high',
          value: '35.3 °C',
          confidence: 'estimate',
          source: {
            name: 'Samoa national climate assessment, World Bank',
            url: 'https://documents1.worldbank.org/curated/en/209881468335703002/pdf/E42710v20Samoa0220201300Box379815B.pdf#page=59',
          },
          year: '1968',
          note: 'Reported at Asau.',
        },
        {
          label: 'Record low',
          value: '11.1 °C',
          confidence: 'estimate',
          source: {
            name: 'Samoa national climate assessment, World Bank',
            url: 'https://documents1.worldbank.org/curated/en/209881468335703002/pdf/E42710v20Samoa0220201300Box379815B.pdf#page=59',
          },
          year: '1971',
          note: 'Reported at Afiamalu.',
        },
        {
          label: 'Main hazard',
          value: 'Cyclones',
          confidence: 'official',
          source: {
            name: 'World Factbook · Samoa',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ws.json',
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
          detail: 'Oceania, group of islands in the South Pacific Ocean, about halfway between Hawaii and New Zealand',
        },
        { name: 'Coordinates', detail: '13 35 S, 172 20 W' },
        {
          name: 'Relief',
          detail:
            'Two main islands (Savaii, Upolu) and several smaller islands and uninhabited islets; narrow coastal plain with volcanic, rugged mountains in interior',
        },
        { name: 'Land area', detail: '2,821 km²' },
        { name: 'Inland water', detail: '10 km²' },
        { name: 'Settlement', detail: 'About three quarters of the population lives on the island of Upolu' },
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
        { name: 'Arable land', detail: '3.9% (2023 est.)' },
        { name: 'Permanent crops', detail: '11.4% (2023 est.)' },
        { name: 'Pasture', detail: '2.3% (2023 est.)' },
        { name: 'Natural resources', detail: 'Hardwood forests, fish, hydropower' },
        { name: 'Farm products', detail: 'Coconuts, bananas, taro, tropical fruits, pineapples' },
        { name: 'Forest area share', detail: '57.8% (2023 est.)' },
      ],
    },
  ],
  landscapes: [
    { name: 'Savaiʻi', detail: 'Lava flows extend from the volcanic highlands to the sea.' },
    { name: 'Upolu', detail: 'A central ridge separates the northern and southern coasts.' },
    { name: 'Apolima Strait', detail: 'The channel separates the two largest islands.' },
    { name: 'Apolima', detail: 'A small volcanic island has a narrow harbour entrance.' },
    { name: 'To Sua', detail: 'A deep coastal opening leads to a tidal pool.' },
    { name: 'Mount Silisili', detail: 'The highest summit rises in central Savaiʻi.' },
  ],
  climateNormals: {
    city: 'Apia',
    period: '1991–2020',
    source: {
      name: 'NASA POWER · gridded climatology',
      url: 'https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M_MAX,T2M_MIN,PRECTOTCORR&community=AG&longitude=-171.75&latitude=-13.83&format=JSON&start=1991&end=2020',
    },
    highC: [30.51, 30.89, 30.78, 30.16, 29.93, 29.36, 28.94, 29.21, 29.45, 29.92, 30.01, 30.3],
    lowC: [24.7, 24.54, 25.14, 25.08, 23.95, 24.17, 22.57, 23.4, 23.31, 23.87, 24.64, 24.51],
    rainMm: [261.3, 230.8, 185.1, 162.9, 126.8, 86.1, 72.2, 62.9, 96.0, 146.9, 208.8, 221.7],
  },
};
