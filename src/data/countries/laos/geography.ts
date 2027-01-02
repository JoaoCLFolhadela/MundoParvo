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
          value: 'Burma; Cambodia; China; Thailand; Vietnam',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Laos',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/la.json',
          },
        },
        {
          label: 'Land border',
          value: '5,274 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Laos',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/la.json',
          },
        },
        {
          label: 'Coastline',
          value: '0 km (landlocked)',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Laos',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/la.json',
          },
        },
        {
          label: 'Sea zone',
          value: 'None',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('LAO'),
        {
          label: 'Lowest point',
          value: 'Mekong River 70 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Laos',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/la.json',
          },
        },
        longestRiver('LAO'),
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
            name: 'CIA World Factbook · Laos',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/la.json',
          },
          note: 'tropical monsoon; rainy season (May to November); dry season (December to April)',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Floods and landslides',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Laos',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/la.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '710 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Laos',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/la.json',
          },
        },
      ],
      items: [
        { name: 'River plain', detail: 'The Mekong widens near Vientiane.' },
        { name: 'Karst', detail: 'Water dissolves limestone to form caves.' },
        { name: 'Plateau', detail: 'The Bolaven uplands rise east of Pakse.' },
        { name: 'Divide', detail: 'The Annamite Range separates drainage basins.' },
        { name: 'Rapids', detail: 'Khone Falls interrupts river navigation.' },
        { name: 'Valleys', detail: 'Northern settlements follow narrow river corridors.' },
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
        { name: 'Hydropower', detail: 'Dams harness the Mekong and tributaries.' },
        { name: 'Copper', detail: 'The Sepon district produces copper.' },
        { name: 'Gold', detail: 'Mines work deposits in the uplands.' },
        { name: 'Coffee', detail: 'Growers use volcanic soils on the Bolaven Plateau.' },
        { name: 'Rice', detail: 'Sticky varieties are central to farming.' },
        { name: 'Gypsum', detail: 'Deposits supply construction materials.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Si Phan Don', detail: 'Channels divide the Mekong around thousands of islands.' },
    { name: 'Bolaven Plateau', detail: 'Waterfalls plunge over the rim of a coffee-growing plateau.' },
    { name: 'Vang Vieng', detail: 'Steep limestone towers rise beside the Nam Song.' },
    { name: 'Plain of Jars', detail: 'Stone vessels dot the uplands of Xiangkhouang.' },
    { name: 'Nam Ou', detail: 'A northern river cuts a route through steep hills.' },
    { name: 'Phou Bia', detail: 'The highest summit stands in the Annamite highlands.' },
  ],
  climateNormals: {
    city: 'Vientiane',
    period: '1991–2020',
    source: { name: 'Climate table · Vientiane', url: 'https://en.wikipedia.org/wiki/Vientiane#Climate' },
    highC: [29.0, 31.0, 33.4, 34.8, 33.6, 32.6, 31.8, 31.4, 31.7, 31.7, 30.8, 28.9],
    lowC: [18.2, 19.3, 21.7, 24.2, 25.0, 25.4, 25.3, 25.0, 24.6, 23.9, 21.5, 19.2],
    rainMm: [7.4, 16.8, 43.8, 89.4, 225.6, 263.8, 299.8, 340.8, 265.0, 87.4, 15.4, 5.0],
  },
};
