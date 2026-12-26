import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = { name: 'CIA World Factbook, Andorra', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/an.json' };
const WIKI: Source = { name: 'Wikipedia, Andorra', url: 'https://en.wikipedia.org/wiki/Andorra' };
const WIKI_VALIRA: Source = { name: 'Wikipedia, Gran Valira', url: 'https://en.wikipedia.org/wiki/Gran_Valira' };
const WIKI_CITY: Source = { name: 'Andorra la Vella (Roc de Sant Pere) normals 1971–2000, via Wikipedia', url: 'https://en.wikipedia.org/wiki/Andorra_la_Vella#Climate' };
const AEX: Source = { name: 'Government of Andorra, Andorra in Figures 2025', url: 'https://www.ccis.ad/wp-content/uploads/2026/12/AeX_2025_202601216_ENG.pdf' };

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro: 'A country of high valleys in the eastern Pyrenees, between France and Spain. Almost everyone lives along the valley floors.',
      stats: [
        shared['Area'],
        { label: 'Neighbours', value: '2 countries', confidence: 'official', note: 'France to the north and Spain to the south.', source: FACTBOOK },
        { label: 'Land border', value: '118 km', confidence: 'estimate', note: 'Spain 63 km, France 55 km. Newer surveys give a little over 120 km.', source: FACTBOOK },
        { label: 'Coastline', value: '0 km', confidence: 'official', note: 'Landlocked. The Mediterranean is about 150 km away.', source: FACTBOOK },
        { label: 'Sea zone', value: 'None', confidence: 'official', note: 'No coast, so no maritime claim.', source: FACTBOOK },
        { label: 'Highest point', value: '2,942 m', confidence: 'official', note: 'Coma Pedrosa, in the north-west. Other sources give 2,943 or 2,946 m.', source: WIKI },
        { label: 'Lowest point', value: '840 m', confidence: 'official', note: 'Where the Runer stream meets the Gran Valira on the Spanish border.', source: WIKI },
        { label: 'Longest river', value: 'Gran Valira, 35 km', confidence: 'estimate', note: 'Length of the Valira river system. It joins the Segre in Spain, which flows to the Ebro.', source: WIKI_VALIRA },
      ],
    },
    {
      title: 'Climate',
      intro: 'Mountain weather with Mediterranean and Atlantic influences: long cold winters, mild summers and sharp differences from valley to peak.',
      stats: [
        { label: 'Type', value: 'Mountain, Oceanic', confidence: 'estimate', note: 'High ground is far colder than the lowlands around. The capital itself is classed Oceanic (Cfb).', source: WIKI_CITY },
        shared['Mean temperature'],
        { label: 'Rainfall', value: '812 mm', year: '1971–2000', confidence: 'official', note: 'In the capital. Much falls as snow higher up.', source: WIKI_CITY },
        { label: 'Record high', value: '39.0 °C', confidence: 'official', note: 'Andorra la Vella, July (records since 1934).', source: WIKI_CITY },
        { label: 'Record low', value: '−19.5 °C', confidence: 'official', note: 'Andorra la Vella, December. The high peaks get much colder.', source: WIKI_CITY },
        { label: 'Main hazard', value: 'Avalanches', confidence: 'estimate', note: 'Floods and rockfalls also strike the narrow valleys.', source: FACTBOOK },
      ],
    },
    {
      title: 'Terrain',
      intro: 'Three main valleys in a Y shape, ringed by ridges with dozens of summits above 2,000 m.',
      stats: [{ label: 'Mean elevation', value: '1,996 m', confidence: 'estimate', source: FACTBOOK }],
      items: [
        { name: 'Valira d’Orient valley', detail: 'The eastern branch, through Encamp, Canillo and Soldeu up to Pas de la Casa.' },
        { name: 'Valira del Nord valley', detail: 'The north-western branch, through La Massana and Ordino.' },
        { name: 'Gran Valira valley', detail: 'The lower main valley from the capital down to Spain: the lowest and busiest ground.' },
        { name: 'Madriu-Perafita-Claror', detail: 'A roadless glacial valley of pastures and stone huts.' },
        { name: 'Port d’Envalira', detail: 'A road pass at about 2,400 m, one of the highest in the Pyrenees.' },
        { name: 'Comapedrosa massif', detail: 'The highest mountains, with glacial lakes and steep cirques.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'], note: 'National surveys put dense forest at 43% of the territory.' },
        { label: 'Commonest tree', value: 'Mountain pine', confidence: 'estimate', note: 'Mountain pine clothes the high slopes; Scots pine, oak and silver fir also grow.', source: WIKI },
        shared['Agricultural land'],
        { label: 'Protected land', value: 'No comparable figure', confidence: 'official', note: 'Protected places include the Sorteny and Comapedrosa parks and the Madriu valley; Ordino is a UNESCO biosphere reserve.', source: AEX },
      ],
      items: [
        { name: 'Water power', detail: 'Mountain streams drive the hydro station that makes most home-grown electricity.' },
        { name: 'Mineral water', detail: 'Spring water is bottled from the mountains.' },
        { name: 'Timber', detail: 'Pine and fir forests, now valued more for slopes and scenery.' },
        { name: 'Tobacco', detail: 'Long the main crop of the valley floors.' },
        { name: 'Pasture', detail: 'Summer grazing for cattle, horses and sheep.' },
        { name: 'Iron ore', detail: 'Worked for centuries in forges; no longer mined.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Madriu-Perafita-Claror', detail: 'Glacial valleys kept without roads, a World Heritage cultural landscape.' },
    { name: 'Sorteny Valley', detail: 'A natural park in Ordino known for its wildflowers.' },
    { name: 'Comapedrosa', detail: 'Peaks, lakes and screes around the highest summit.' },
    { name: 'Tristaina lakes', detail: 'Three glacial lakes under a rocky cirque in the far north.' },
    { name: 'Incles valley', detail: 'A broad, green glacial valley near Soldeu.' },
    { name: 'Engolasters lake', detail: 'A mountain lake above the capital, dammed for power.' },
    { name: 'Grandvalira slopes', detail: 'The largest ski area in the Pyrenees, across the east of the country.' },
  ],
  climateNormals: {
    city: 'Andorra la Vella',
    period: '1971–2000',
    source: WIKI_CITY,
    highC: [6.9, 8.9, 11.7, 13.3, 17.6, 21.9, 26.2, 25.4, 21.4, 16.0, 10.7, 7.5],
    lowC: [-2.5, -1.8, -0.2, 1.7, 5.3, 8.8, 11.4, 11.4, 8.5, 4.7, 0.6, -1.4],
    rainMm: [53.1, 37.9, 40.5, 71.2, 89.8, 84.2, 60.7, 85.6, 80.9, 72.4, 68.4, 67.9],
  },
};
