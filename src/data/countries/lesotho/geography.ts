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
          value: 'South Africa',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Lesotho',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/lt.json',
          },
        },
        {
          label: 'Land border',
          value: '1,106 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Lesotho',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/lt.json',
          },
        },
        {
          label: 'Coastline',
          value: '0 km (landlocked)',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Lesotho',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/lt.json',
          },
        },
        {
          label: 'Sea zone',
          value: 'None',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('LSO'),
        {
          label: 'Lowest point',
          value: 'junction of the Orange and Makhaleng Rivers 1,400 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Lesotho',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/lt.json',
          },
        },
        longestRiver('LSO'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Mountain',
          confidence: 'estimate',
          source: {
            name: 'CIA World Factbook · Lesotho',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/lt.json',
          },
          note: 'temperate; cool to cold, dry winters; hot, wet summers',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        { label: 'Record high', value: 'No comparable figure', confidence: 'unavailable' },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Drought and frost',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Lesotho',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/lt.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '2,161 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Lesotho',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/lt.json',
          },
        },
      ],
      items: [
        { name: 'Highlands', detail: 'Most land lies in the mountains.' },
        { name: 'Lowlands', detail: 'Even the western plains exceed a kilometre in elevation.' },
        { name: 'Escarpment', detail: 'Cliffs drop towards KwaZulu-Natal.' },
        { name: 'Gorges', detail: 'Rivers slice through layers of lava.' },
        { name: 'Foothills', detail: 'Rolling slopes link farms and upland pasture.' },
        { name: 'Basins', detail: 'Headwater wetlands hold seasonal runoff.' },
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
        { name: 'Water', detail: 'Highland reservoirs supply South Africa.' },
        { name: 'Diamonds', detail: 'Letšeng is known for unusually large stones.' },
        { name: 'Wool', detail: 'Sheep graze on highland pastures.' },
        { name: 'Mohair', detail: 'Angora goats provide this fibre.' },
        { name: 'Sandstone', detail: 'Builders quarry stone for walls.' },
        { name: 'Maize', detail: 'Farmers cultivate the western lowlands.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Maloti', detail: 'High grasslands cover the mountains.' },
    { name: 'Senqu', detail: 'The upper Orange cuts deep valleys through the interior.' },
    { name: 'Thaba Bosiu', detail: 'Sandstone cliffs ring a flat summit.' },
    { name: 'Semonkong', detail: 'Water drops over a basalt ledge into a narrow gorge.' },
    { name: 'Leribe', detail: 'Cropped fields cover the western foothills.' },
    { name: 'Sehlabathebe', detail: 'Rock arches and pools break up high pastures.' },
  ],
  climateNormals: {
    city: 'Maseru',
    period: '1991–2020',
    source: { name: 'Climate table · Maseru', url: 'https://en.wikipedia.org/wiki/Maseru#Climate' },
    highC: [28.3, 27.2, 25.4, 22.1, 19.3, 16.6, 16.8, 19.9, 24.0, 25.5, 26.5, 27.8],
    lowC: [14.7, 14.1, 12.1, 7.6, 3.2, -0.4, -1.0, 2.4, 6.9, 9.8, 11.8, 13.5],
    rainMm: [147.0, 121.0, 98.0, 56.0, 28.0, 19.0, 12.0, 17.0, 27.0, 61.0, 94.0, 106.0],
  },
};
