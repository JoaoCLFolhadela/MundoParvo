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
          value: 'Namibia; South Africa; Zambia; Zimbabwe',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Botswana',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/bc.json',
          },
        },
        {
          label: 'Land border',
          value: '4,347.15 km',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Botswana',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/bc.json',
          },
        },
        {
          label: 'Coastline',
          value: '0 km (landlocked)',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Botswana',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/bc.json',
          },
        },
        {
          label: 'Sea zone',
          value: 'None',
          confidence: 'official',
          source: { name: 'Marine Regions · EEZ', url: 'https://www.marineregions.org/eez.php' },
        },
        highestPoint('BWA'),
        {
          label: 'Lowest point',
          value: 'junction of the Limpopo and Shashe Rivers 513 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Botswana',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/bc.json',
          },
        },
        longestRiver('BWA'),
      ],
    },
    {
      title: 'Climate',
      stats: [
        {
          label: 'Type',
          value: 'Semi-arid, Desert',
          confidence: 'estimate',
          source: {
            name: 'CIA World Factbook · Botswana',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/bc.json',
          },
          note: 'semiarid; warm winters and hot summers',
        },
        shared['Mean temperature'],
        shared['Rainfall'],
        {
          label: 'Record high',
          value: '43.8 °C',
          confidence: 'estimate',
          source: {
            name: 'Weather records by country · Wikipedia',
            url: 'https://en.wikipedia.org/wiki/List_of_weather_records',
          },
          note: 'Reported at Maun.',
          year: '2016',
        },
        {
          label: 'Record low',
          value: '−10.6 °C',
          confidence: 'estimate',
          source: {
            name: 'Weather records by country · Wikipedia',
            url: 'https://en.wikipedia.org/wiki/List_of_weather_records',
          },
          note: 'Reported at Tsabong.',
          year: '1953',
        },
        {
          label: 'Main hazard',
          value: 'Drought',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Botswana',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/bc.json',
          },
        },
      ],
    },
    {
      title: 'Terrain',
      stats: [
        {
          label: 'Mean elevation',
          value: '1,013 m',
          confidence: 'official',
          source: {
            name: 'CIA World Factbook · Botswana',
            url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/bc.json',
          },
        },
      ],
      items: [
        { name: 'Sandveld', detail: 'Deep sands cover much of western Botswana.' },
        { name: 'Hardveld', detail: 'Rocky soils and more reliable water favour settlement in the east.' },
        { name: 'Inland delta', detail: 'Floods disperse across the basin instead of reaching the sea.' },
        { name: 'Salt pans', detail: 'Water evaporates from shallow depressions and leaves a mineral crust.' },
        { name: 'River terraces', detail: 'Old channels and terraces trace earlier courses of the Limpopo.' },
        { name: 'Inselbergs', detail: 'Isolated hills rise above the plain in the northwest.' },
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
        { name: 'Diamonds', detail: 'Jwaneng and Orapa are major mines.' },
        { name: 'Copper', detail: 'The Kalahari Copper Belt extends into Namibia.' },
        { name: 'Coal', detail: 'Morupule supplies power generation.' },
        { name: 'Salt', detail: 'Brine is pumped from Sua Pan.' },
        { name: 'Soda ash', detail: 'Sua Pan also supplies the glass industry.' },
        { name: 'Nickel', detail: 'Selebi-Phikwe grew around nickel and copper mining.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Okavango', detail: 'Seasonal floods spread inland across a fan of channels.' },
    { name: 'Makgadikgadi', detail: 'Salt pans mark the bed of an ancient lake.' },
    { name: 'Kalahari', detail: 'Sand covers much of the interior beneath grass and thorn scrub.' },
    { name: 'Tsodilo', detail: 'Rocky hills rise abruptly from the surrounding plain.' },
    { name: 'Chobe', detail: 'Floodplain grasslands fringe the river in the north.' },
    { name: 'Tuli', detail: 'Rock outcrops break up the dry southeast.' },
  ],
  climateNormals: {
    city: 'Gaborone',
    period: '1991–2020',
    source: { name: 'Climate table · Gaborone', url: 'https://en.wikipedia.org/wiki/Gaborone#Climate' },
    highC: [32.6, 31.9, 30.5, 28.0, 25.3, 22.4, 22.5, 25.9, 30.1, 32.2, 32.4, 32.5],
    lowC: [19.9, 19.4, 17.8, 13.5, 8.4, 5.0, 4.3, 7.7, 12.3, 16.8, 17.8, 19.3],
    rainMm: [94.2, 82.5, 64.3, 26.1, 8.4, 4.2, 0.5, 2.1, 11.4, 41.3, 67.8, 85.6],
  },
};
