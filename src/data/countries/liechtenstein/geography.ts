import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = { name: 'CIA World Factbook (final edition), Liechtenstein', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/ls.json' };
const WIKI: Source = { name: 'Wikipedia, Liechtenstein', url: 'https://en.wikipedia.org/wiki/Liechtenstein' };
const CLIMATE: Source = { name: 'MeteoSwiss climate normals 1991–2020, Vaduz, via Wikipedia', url: 'https://en.wikipedia.org/wiki/Liechtenstein#Climate' };
const FOREST: Source = { name: 'Liechtenstein national forest inventory (2012)', url: 'https://archiv.llv.li/files/au/pdf-llv-au-landeswaldinventar_2012_awnl.pdf' };

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro: 'A strip of the upper Rhine valley and the Alps behind it, about 24 km from north to south. All its neighbours are landlocked too.',
      stats: [
        shared['Area'],
        { label: 'Neighbours', value: '2 countries', confidence: 'official', note: 'Switzerland to the west and south, Austria to the east.', source: FACTBOOK },
        { label: 'Land border', value: '78 km', confidence: 'estimate', note: 'From the 2006 survey; the Factbook gives 75 km.', source: WIKI },
        { label: 'Coastline', value: '0 km', confidence: 'official', note: 'Doubly landlocked, like only Uzbekistan.', source: FACTBOOK },
        { label: 'Sea zone', value: 'None', confidence: 'official', source: FACTBOOK },
        { label: 'Highest point', value: '2,599 m', confidence: 'official', note: 'Vorder Grauspitz, on the Swiss border.', source: FACTBOOK },
        { label: 'Lowest point', value: '430 m', confidence: 'official', note: 'Ruggeller Riet, a marsh in the far north.', source: FACTBOOK },
        { label: 'Longest river', value: 'Rhine, 27 km', confidence: 'estimate', note: 'The stretch that forms the western border. The longest wholly inland stream is the Samina, 10 km.', source: WIKI },
      ],
    },
    {
      title: 'Climate',
      intro: 'Milder than the mountains suggest: a warm autumn wind, the foehn, stretches the growing season.',
      stats: [
        { label: 'Type', value: 'Continental, Mountain', confidence: 'estimate', note: 'Cold winters and warm, wet summers in the Rhine valley; much colder high up.', source: CLIMATE },
        { label: 'Mean temperature', value: '10.6 °C', year: '1991–2020', confidence: 'official', note: 'At Vaduz, in the valley. The mountains are far colder.', source: CLIMATE },
        { label: 'Rainfall', value: '940 mm', year: '1991–2020', confidence: 'official', note: 'At Vaduz. Some Alpine spots get up to 1,900 mm.', source: CLIMATE },
        { label: 'Record high', value: 'No comparable figure', note: 'No reliable national record was found.', confidence: 'official' },
        { label: 'Record low', value: 'No comparable figure', note: 'No reliable national record was found.', confidence: 'official' },
        { label: 'Main hazard', value: 'Avalanches', confidence: 'official', note: 'Landslides and floods too; the Rhine broke its banks badly in 1927.', source: FACTBOOK },
      ],
    },
    {
      title: 'Terrain',
      intro: 'A flat valley floor in the west, rising steeply to the peaks of the Rätikon.',
      stats: [{ label: 'Mean elevation', value: 'No comparable figure', note: 'Not published.', confidence: 'official' }],
      items: [
        { name: 'Rhine valley', detail: 'The western third: flat, fertile and home to most people.' },
        { name: 'Eschnerberg', detail: 'A low wooded hill, 698 m, that carries villages of the north above the old marshes.' },
        { name: 'Rätikon', detail: 'The mountain range that fills the east and south.' },
        { name: 'Samina valley', detail: 'A high side valley behind the first ridge, draining into Austria.' },
        { name: 'Ruggeller Riet', detail: 'A wet meadow reserve in the north, the lowest ground.' },
        { name: 'Malbun', detail: 'A high basin with the only ski resort.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'], note: 'The national land survey counts more wooded land, 42%.' },
        { label: 'Commonest tree', value: 'Spruce', year: '2012', confidence: 'official', note: '51% of all trees; beech is next at 14%.', source: FOREST },
        shared['Agricultural land'],
        shared['Protected land'],
      ],
      items: [
        { name: 'Water power', detail: 'Mountain streams drive the power stations, the first opened at Lawena in 1927.' },
        { name: 'Arable land', detail: 'Maize, wheat, barley and potatoes on the valley floor.' },
        { name: 'Pasture', detail: 'Alpine meadows feed dairy cattle in summer.' },
        { name: 'Timber', detail: 'Spruce and beech forests that also shield villages from slides.' },
        { name: 'Vineyards', detail: 'South-west facing slopes around Vaduz, mostly Pinot noir.' },
        { name: 'Drinking water', detail: 'Springs and Rhine valley groundwater.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Rhine banks', detail: 'The dyked river along the whole western border.' },
    { name: 'Vaduz slopes', detail: 'Vineyards below the prince’s castle.' },
    { name: 'Ruggeller Riet', detail: 'Marsh meadows with rare birds and Siberian irises.' },
    { name: 'Malbun and Steg', detail: 'Alpine basins with ski slopes, pastures and a small lake.' },
    { name: 'Triesenberg terraces', detail: 'Walser farmsteads scattered high above the valley.' },
    { name: 'Three Sisters ridge', detail: 'A jagged chain of peaks on the Austrian border with a well-known ridge walk.' },
  ],
  climateNormals: {
    city: 'Vaduz',
    period: '1991–2020',
    source: CLIMATE,
    highC: [5.0, 6.8, 11.8, 16.0, 20.1, 23.2, 24.9, 24.3, 20.0, 15.7, 9.5, 5.5],
    lowC: [-2.0, -1.1, 2.3, 5.6, 9.7, 13.0, 14.6, 14.6, 10.8, 6.9, 2.2, -1.1],
    rainMm: [41, 34, 54, 57, 90, 116, 130, 144, 96, 68, 56, 54],
  },
};
