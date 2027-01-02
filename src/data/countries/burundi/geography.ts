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
          value: 'Democratic Republic of the Congo; Rwanda; Tanzania',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Burundi',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/by.json',
          },
        },
        {
          label: 'Land border',
          value: '1,140 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Burundi',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/by.json',
          },
        },
        {
          label: 'Coastline',
          value: '0 km (landlocked)',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Burundi',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/by.json',
          },
        },
        {
          label: 'Sea zone',
          value: 'None',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('BDI'),
        {
          label: 'Lowest point',
          value: 'Lake Tanganyika 772 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Burundi',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/by.json',
          },
        },
        longestRiver('BDI'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Mountain, Tropical savanna',
          confidence: 'estimate',
          source: {
            name: 'CIA World Factbook · Burundi',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/by.json',
          },
          note: 'equatorial; high plateau with considerable altitude variation (772 m to 2,670 m above sea level); average annual temperature varies with altitude from 23 to 17 degrees Celsius but is generally moderate; average annual rainfall is about 150 cm with two wet seasons (February to May and September to November) and two dry seasons (June to August and December to January)',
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
            name: 'CIA World Factbook · Burundi',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/by.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '1,504 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Burundi',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/by.json',
          },
        },
      ],
      items: [
        { name: 'Ridge', detail: 'A high divide runs through the west.' },
        { name: 'Plain', detail: 'The Imbo lowlands border the lake.' },
        { name: 'Plateau', detail: 'Rolling uplands occupy much of the interior.' },
        { name: 'Rift lake', detail: 'Lake Tanganyika fills a deep tectonic basin.' },
        { name: 'Valleys', detail: 'Rivers cut steep slopes through cultivated hills.' },
        { name: 'Delta', detail: 'The Rusizi deposits sediment at the lake shore.' },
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
        { name: 'Coffee', detail: 'Highland farms produce coffee for export.' },
        { name: 'Tea', detail: 'Cool upland estates cultivate tea.' },
        { name: 'Nickel', detail: 'The Musongati area contains nickel deposits.' },
        { name: 'Fish', detail: 'Lake Tanganyika supports a commercial fishery.' },
        { name: 'Bananas', detail: 'Farmers grow bananas throughout the hills.' },
        { name: 'Hydropower', detail: 'River flows support hydroelectric generation.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Lake Tanganyika', detail: 'The deep lake borders the southwest.' },
    { name: 'Ruvubu', detail: 'A river crosses the northeastern national park.' },
    { name: 'Kibira', detail: 'Mountain rainforest covers the northwestern ridge.' },
    { name: 'Mount Heha', detail: 'The highest summit rises in the central highlands.' },
    { name: 'Rusizi', detail: 'A river enters Lake Tanganyika across a delta.' },
    { name: 'Imbo Plain', detail: 'A low plain borders the western lake shore.' },
  ],
  climateNormals: {
    city: 'Gitega',
    period: '1991–2020',
    source: { name: 'Climate table · Gitega', url: 'https://en.wikipedia.org/wiki/Gitega#Climate' },
    highC: [27.6, 27.5, 27.1, 26.4, 25.9, 26.7, 27.3, 28.1, 28.4, 27.5, 26.6, 27.0],
    lowC: [16.1, 16.0, 16.1, 16.5, 16.4, 15.7, 15.3, 16.4, 16.4, 16.2, 15.9, 16.1],
    rainMm: [99.8, 96.7, 142.9, 142.4, 107.7, 44.7, 10.4, 39.2, 88.0, 109.4, 192.1, 185.3],
  },
};
