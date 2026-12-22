import type { Geography, Source } from '../../types';
import { shared } from './shared';

const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat (env_bio4), terrestrial protected areas',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};
const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/al.json',
};
const WIKI_TIRANA: Source = {
  name: 'Tirana Airport climate normals 1991–2020, via Wikipedia: Tirana',
  url: 'https://en.wikipedia.org/wiki/Tirana',
};
const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Climate of Albania',
  url: 'https://en.wikipedia.org/wiki/Climate_of_Albania',
};
const WIKI_DRIN: Source = {
  name: 'Wikipedia: Drin',
  url: 'https://en.wikipedia.org/wiki/Drin',
};
const WIKI_TREES: Source = {
  name: 'Wikipedia: Forestry in Albania',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Albania',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A small, mountainous Balkan country on the Adriatic and Ionian seas: a rugged north and east, a fertile coastal plain and a long, sunny shore facing Italy and Corfu.',
      stats: [
        { ...shared['Area'], note: 'Land 27,398 km², inland water 1,350 km² (Lake Shkodër, Lake Ohrid and Lake Prespa are shared with neighbours).' },
        {
          label: 'Neighbours',
          value: '4 countries',
          confidence: 'official',
          note: 'Greece 212 km, Kosovo 112 km, North Macedonia 181 km and Montenegro 186 km. Italy lies 72 km across the Strait of Otranto.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '691 km',
          confidence: 'official',
          note: 'Total with the four neighbours.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '362 km',
          confidence: 'official',
          note: 'Adriatic coast in the north and centre, Ionian coast (the "Albanian Riviera") in the south, divided by the Karaburun peninsula and the Bay of Vlorë.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '12,100 km²',
          confidence: 'computed',
          note: 'Albania claims a 12-mile territorial sea; the area is what the Marine Regions maritime map gives it.',
          source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' },
        },
        {
          label: 'Highest point',
          value: '2,764 m',
          confidence: 'official',
          note: 'Maja e Korabit (Golem Korab), on the border with North Macedonia.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '0 m',
          confidence: 'official',
          note: 'The Adriatic Sea. Parts of the coastal plain lie below sea level near Divjakë and Lushnjë.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Drin, 285 km',
          confidence: 'estimate',
          note: 'The Black Drin and White Drin join near Kukës and flow to the Adriatic. The Vjosa (272 km, 192 km in Albania) is one of Europe\'s last big unregulated rivers and was made a national park in 2023.',
          source: WIKI_DRIN,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Mediterranean on the coast and plains (mild wet winters, hot dry summers), turning cooler, wetter and snowy in the mountains.',
      stats: [
        {
          label: 'Type',
          value: 'Mediterranean, Mountain',
          confidence: 'estimate',
          note: 'Hot-summer Mediterranean (Csa) on the coast and in Tirana; oceanic and humid-continental climates in the interior highlands; alpine on the highest peaks.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Mean temperature',
          value: '16.3 °C',
          year: '1991–2020',
          confidence: 'official',
          note: 'Tirana Airport. The coast is warmer, the northern highlands much colder.',
          source: WIKI_TIRANA,
        },
        {
          label: 'Rainfall',
          value: '1,252 mm',
          year: '1991–2020',
          confidence: 'official',
          note: 'Tirana Airport. Lowlands get 1,000–1,500 mm, northern uplands up to about 2,550 mm; most falls from October to March.',
          source: WIKI_TIRANA,
        },
        {
          label: 'Record high',
          value: '43.6 °C',
          year: 'August',
          confidence: 'estimate',
          note: 'Tirana record (year not given in the source); other Wikipedia pages give 42.2 °C. Not a national record: hotter places such as Kuçovë and Vlorë exist and were not checked.',
          source: WIKI_TIRANA,
        },
        {
          label: 'Record low',
          value: '−10.4 °C',
          year: 'January',
          confidence: 'estimate',
          note: 'Tirana record only. Mountain stations in the north are much colder; the national record was not found.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Main hazard',
          value: 'Earthquakes',
          confidence: 'official',
          note: 'Destructive earthquakes, plus floods, drought and wildfires. A magnitude 6.4 quake near Durrës killed 51 people in November 2019.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'About three quarters of the country is hills and mountains, with a narrow western plain along the sea.',
      stats: [
        {
          label: 'Mean elevation',
          value: '708 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Albanian Alps (Accursed Mountains)', detail: 'The Prokletije in the far north, with Theth and Valbona valleys and peaks above 2,500 m.' },
        { name: 'Korab and the eastern ranges', detail: 'Golem Korab, the highest point, and the high massifs on the Macedonian border.' },
        { name: 'Pindus foothills', detail: 'Southern ridges running into Greece, with Gjirokastër and the Vjosa valley.' },
        { name: 'Coastal plain', detail: 'A flat, fertile belt from Shkodër to Vlorë, home to Tirana, Durrës and most farming.' },
        { name: 'Ceraunian Mountains', detail: 'The Llogara range plunging into the Ionian Sea, the heart of the Riviera.' },
        { name: 'Lakes of the east and north', detail: 'Lake Shkodër, Lake Ohrid and Lake Prespa, the first and last two shared with neighbours.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'], note: 'Share of land area. Forest is mainly in the mountains; illegal logging after 1990 cut cover, and the 2016 logging moratorium was meant to protect it.' },
        {
          label: 'Commonest tree',
          value: 'Beech',
          confidence: 'estimate',
          note: 'Beech and oak dominate the broadleaf forests; Mediterranean pines and the black pine cover the higher slopes. No inventory share was checked.',
          source: WIKI_TREES,
        },
        {
          label: 'Agricultural land',
          value: '38.1%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 21.6%, permanent pasture 13.4%, permanent crops 3.2%.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '23.1%',
          year: '2024',
          confidence: 'official',
          note: 'Share of land in protected areas. Albania has 15 national parks including Butrint, Llogara, Theth and (since 2023) the Vjosa.',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Hydropower', detail: 'The Drin cascade gives almost all the electricity.' },
        { name: 'Chromite', detail: 'One of Europe\'s main producers, mined in the Bulqizë district.' },
        { name: 'Oil & bitumen', detail: 'Onshore fields at Patos-Marinza and elsewhere; proven crude reserves are about 150 million barrels (Factbook, 2021).' },
        { name: 'Copper & nickel', detail: 'Mined in the north and east, with iron ore and bauxite.' },
        { name: 'Salt', detail: 'Sea salt from the Narta lagoon and Sasaj.' },
        { name: 'Farmland', detail: 'Olives, citrus, vines, vegetables and tobacco on the coastal plain.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Theth & Valbona', detail: 'The Albanian Alps\' stone villages and hiking trails, the country\'s best-known mountain scenery.' },
    { name: 'Albanian Riviera', detail: 'White pebble coves along the Ionian Sea from Vlorë to Sarandë.' },
    { name: 'Llogara Pass', detail: 'A road climbing through pine forest to 1,027 m with sea views.' },
    { name: 'Lake Ohrid', detail: 'One of Europe\'s oldest lakes, shared with North Macedonia; UNESCO listed.' },
    { name: 'Vjosa river', detail: 'A braided wild river, made a national park in 2023.' },
    { name: 'Komani Lake', detail: 'A reservoir on the Drin shaped like a fjord, crossed by old ferries.' },
    { name: 'Divjakë-Karavasta lagoon', detail: 'A Ramsar wetland with pelicans, pines and sandy dunes.' },
  ],
  climateNormals: {
    city: 'Tirana',
    period: '1991–2020',
    source: WIKI_TIRANA,
    highC: [12.8, 13.9, 17.2, 20.6, 25.0, 29.4, 32.2, 32.8, 28.3, 23.3, 18.3, 13.0],
    lowC: [2.2, 3.2, 5.6, 8.9, 12.8, 16.7, 18.3, 18.3, 15.0, 11.1, 7.2, 3.9],
    rainMm: [106, 118, 102, 90, 89, 64, 42, 40, 99, 112, 151, 139],
  },
};
