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
          value: 'Eritrea; Ethiopia; Somalia',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Djibouti',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/dj.json',
          },
        },
        {
          label: 'Land border',
          value: '528 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Djibouti',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/dj.json',
          },
        },
        {
          label: 'Coastline',
          value: '314 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Djibouti',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/dj.json',
          },
        },
        {
          label: 'Sea zone',
          value: '7,256 km²',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('DJI'),
        {
          label: 'Lowest point',
          value: 'Lac Assal -155 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Djibouti',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/dj.json',
          },
        },
        longestRiver('DJI'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Desert',
          confidence: 'estimate',
          source: {
            name: 'CIA World Factbook · Djibouti',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/dj.json',
          },
          note: 'desert; torrid, dry',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        {
          label: 'Record high',
          value: '47.3 °C',
          confidence: 'estimate',
          source: {
            name: 'Cosmundus national temperature extremes compilation',
            url: 'https://www.cosmundus.com/en/extreme-temperatures/',
          },
          year: '1915',
          note: 'Reported at Djibouti-Serpent.',
        },
        { label: 'Record low', value: 'No comparable figure', confidence: 'unavailable' },
        {
          label: 'Main hazard',
          value: 'Earthquakes and drought',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Djibouti',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/dj.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '430 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Djibouti',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/dj.json',
          },
        },
      ],
      items: [
        { name: 'Rift valley', detail: 'Crustal extension shapes the low desert basins.' },
        { name: 'Salt lake', detail: 'Evaporation concentrates salts in closed basins.' },
        { name: 'Volcanic plain', detail: 'Lava fields cover parts of the interior.' },
        { name: 'Mountains', detail: 'The Goda massif rises above northern plains.' },
        { name: 'Gulf', detail: 'Tadjoura Bay extends inland from the Gulf of Aden.' },
        { name: 'Salt flats', detail: 'White mineral crusts border Lake Assal.' },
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
        { name: 'Salt', detail: 'Lake Assal contains extensive salt deposits.' },
        { name: 'Geothermal energy', detail: 'The rift near Lake Assal has geothermal potential.' },
        { name: 'Fish', detail: 'The Gulf of Aden supports coastal fishing.' },
        { name: 'Limestone', detail: 'Local limestone can supply construction materials.' },
        { name: 'Sunlight', detail: 'Strong sunshine supports solar electricity generation.' },
        { name: 'Wind', detail: 'Wind farms can harness persistent coastal winds.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Lake Assal', detail: 'A saline lake occupies a deep depression.' },
    { name: 'Lake Abbe', detail: 'Salt flats and limestone chimneys border the lake.' },
    { name: 'Gulf of Tadjoura', detail: 'A long inlet cuts into the coast.' },
    { name: 'God3 Mountains', detail: 'Rocky ridges rise in the north.' },
    { name: 'Day Forest', detail: 'Juniper woodland grows on the Goda highlands.' },
    { name: 'Grand Bara', detail: 'A broad sandy plain lies south of the capital.' },
  ],
  climateNormals: {
    city: 'Djibouti City',
    period: '1991–2020',
    source: { name: 'Climate table · Djibouti City', url: 'https://en.wikipedia.org/wiki/Djibouti_City#Climate' },
    highC: [29.2, 29.4, 30.7, 32.5, 35.3, 39.5, 42.1, 41.5, 38.0, 33.7, 31.2, 29.7],
    lowC: [21.8, 22.4, 23.9, 25.4, 27.5, 30.2, 31.4, 30.9, 29.5, 25.5, 23.3, 22.2],
    rainMm: [14.1, 12.2, 13.7, 28.5, 16.1, 1.5, 6.3, 5.7, 10.2, 11.4, 22.4, 15.2],
  },
};
