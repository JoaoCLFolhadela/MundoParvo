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
          value: 'Angola; Botswana; South Africa; Zambia',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Namibia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wa.json',
          },
        },
        {
          label: 'Land border',
          value: '4,220 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Namibia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wa.json',
          },
        },
        {
          label: 'Coastline',
          value: '1,572 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Namibia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wa.json',
          },
        },
        {
          label: 'Sea zone',
          value: '563,500 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('NAM'),
        {
          label: 'Lowest point',
          value: 'Atlantic Ocean 0 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Namibia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wa.json',
          },
        },
        longestRiver('NAM'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Desert, Semi-arid',
          confidence: 'estimate',
          source: {
            name: 'CIA World Factbook · Namibia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wa.json',
          },
          note: 'desert; hot, dry; rainfall sparse and erratic',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Drought',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Namibia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wa.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '1,141 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Namibia',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wa.json',
          },
        },
      ],
      items: [
        { name: 'Coastal plain', detail: 'A narrow desert strip follows the Atlantic.' },
        { name: 'Great Escarpment', detail: 'Steep slopes separate the coast from the central uplands.' },
        { name: 'Central plateau', detail: 'The capital occupies a basin between ridges.' },
        { name: 'Eastern sands', detail: 'The ground descends towards the Kalahari Basin.' },
        { name: 'Pan country', detail: 'Shallow depressions hold seasonal water in the north.' },
        { name: 'River valleys', detail: 'Large permanent rivers run along parts of the national borders.' },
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
        { name: 'Uranium', detail: 'Rössing lies inland from Swakopmund.' },
        { name: 'Diamonds', detail: 'Marine deposits are worked offshore.' },
        { name: 'Gold', detail: 'Otjikoto is a northern mine.' },
        { name: 'Zinc', detail: 'Skorpion lies near Rosh Pinah.' },
        { name: 'Fish', detail: 'The cold Benguela Current supports rich fisheries.' },
        { name: 'Salt', detail: 'Evaporation ponds line the coast near Walvis Bay.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Namib', detail: 'Cold Atlantic water helps fog form along the desert coast.' },
    { name: 'Etosha', detail: 'A shallow salt pan fills after heavy rain.' },
    { name: 'Fish River', detail: 'A deep winding canyon cuts into the southern plateau.' },
    { name: 'Spitzkoppe', detail: 'Granite domes stand above the gravel plains.' },
    { name: 'Skeleton Coast', detail: 'Dunes meet the Atlantic along this foggy shore.' },
    { name: 'Zambezi Region', detail: 'River floodplains stretch east between Angola and Botswana.' },
  ],
  climateNormals: {
    city: 'Windhoek',
    period: '1991–2020',
    source: { name: 'Climate table · Windhoek', url: 'https://en.wikipedia.org/wiki/Windhoek#Climate' },
    highC: [30.5, 29.1, 27.8, 26.2, 23.4, 21.0, 21.3, 24.2, 28.5, 30.4, 30.9, 31.3],
    lowC: [17.2, 16.6, 15.4, 12.7, 9.6, 6.9, 6.2, 8.5, 12.7, 14.8, 15.7, 16.9],
    rainMm: [91.3, 96.4, 79.3, 19.4, 3.1, 0.5, 0.0, 0.3, 2.1, 11.4, 26.8, 47.2],
  },
};
