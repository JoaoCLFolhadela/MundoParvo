import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Italy',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/it.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Italy',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Italy',
};
const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Climate of Italy',
  url: 'https://en.wikipedia.org/wiki/Climate_of_Italy',
};
const WIKI_ROME: Source = {
  name: 'Wikipedia: Rome, climate (1991\u20132020 normals, Roma Urbe station)',
  url: 'https://en.wikipedia.org/wiki/Rome#Climate',
};
const WIKI_RECORDS: Source = {
  name: 'Wikipedia: List of weather records in Europe (Italy)',
  url: 'https://en.wikipedia.org/wiki/List_of_weather_records_in_Europe',
};
const WIKI_QUAKES: Source = {
  name: 'Wikipedia: List of earthquakes in Italy',
  url: 'https://en.wikipedia.org/wiki/List_of_earthquakes_in_Italy',
};
const EEZ_SRC: Source = {
  name: 'Marine Regions, Maritime Boundaries v11 (Exclusive Economic Zones)',
  url: 'https://www.marineregions.org/',
};
const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4)',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};
const INFC: Source = {
  name: 'Italian National Forest Inventory (INFC 2015), Carabinieri CUFA',
  url: 'https://www.inventarioforestale.org/',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A boot-shaped peninsula thrust into the Mediterranean, closed to the north by the Alps and split lengthwise by the Apennines, with Sicily and Sardinia, the two biggest islands in the sea.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure; the Factbook gives 301,340 km² (294,140 km² of land), including Sicily and Sardinia.' },
        {
          label: 'Neighbours',
          value: '6 countries',
          confidence: 'official',
          note: 'France (476 km), Switzerland (698 km), Austria (404 km) and Slovenia (218 km), plus two enclaves inside Italy: San Marino (37 km) and Vatican City (3.4 km). Four of the six are in the EU or Schengen area as full members; Switzerland is in Schengen only.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '1,836 km',
          confidence: 'estimate',
          note: 'Factbook total for all six neighbours, most of it along the Alpine crest.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '7,600 km',
          confidence: 'estimate',
          note: 'Factbook figure for the mainland and the islands. Measured at finer scales the coast is longer. The Tyrrhenian, Ionian, Adriatic and Ligurian seas wash it.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '536,204 km²',
          confidence: 'estimate',
          note: 'Exclusive economic zone as drawn in the Marine Regions dataset. Italy created its own EEZ only in 2021, so most of the central Mediterranean is still shared by median lines with neighbours and boundaries partly undecided.',
          source: EEZ_SRC,
        },
        {
          label: 'Highest point',
          value: '4,748 m',
          confidence: 'estimate',
          note: 'Mont Blanc de Courmayeur, a secondary summit of Mont Blanc on the French border. The Italian\u2013French border across the main summit (4,806 m) is disputed in detail. The highest peak wholly in Italy is Gran Paradiso (4,061 m); the highest in the Dolomites is Marmolada (3,343 m).',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '−3.4 m',
          confidence: 'estimate',
          note: 'Near Jolanda di Savoia in the Po delta (Ferrara), on drained land below sea level. The Factbook gives 0 m at the Mediterranean.',
          source: WIKI_GEO,
        },
        {
          label: 'Longest river',
          value: 'Po, 652 km',
          confidence: 'estimate',
          note: 'Italy\u2019s longest river rises in the Alps at Monviso and crosses the northern plain to the Adriatic, draining about a quarter of the country\u2019s area. The Adige (410 km) and the Tiber (405 km, through Rome) follow.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Mediterranean at heart, with hot dry summers and mild wet winters in the south and the coasts. The Po plain is humid and foggy, the Alps are cold, and Sicily has the hottest summers in Europe.',
      stats: [
        {
          label: 'Type',
          value: 'Mediterranean, Subtropical, Mountain',
          confidence: 'estimate',
          note: 'Köppen Csa along the coasts and in the south. The Po valley is humid subtropical (Cfa) or oceanic (Cfb), and the Alps are alpine (ET, Dfc) above the tree line.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Mean temperature',
          value: '15.6 °C',
          year: '1991\u20132020',
          confidence: 'estimate',
          note: 'Daily mean at Rome (Urbe), the reference station. Milan is about 13 °C, Palermo 18 °C and Bolzano 12 °C.',
          source: WIKI_ROME,
        },
        {
          label: 'Rainfall',
          value: '800 mm',
          year: '1991\u20132020',
          confidence: 'estimate',
          note: 'Yearly average at Rome, rounded; most falls from October to December and summers are dry. The eastern Alps and the Ligurian hills receive over 1,500 mm.',
          source: WIKI_ROME,
        },
        {
          label: 'Record high',
          value: '48.8 °C',
          year: '2021',
          confidence: 'official',
          note: 'Floridia, near Syracuse, Sicily, 11 August 2021, the highest temperature measured in Europe, as confirmed by the World Meteorological Organization in 2023.',
          source: WIKI_RECORDS,
        },
        {
          label: 'Record low',
          value: '−50.6 °C',
          year: '2022',
          confidence: 'estimate',
          note: 'Busa Riviera, a frost-trap sinkhole in the Pale di San Martino (Trentino), 7 January 2022, listed in Wikipedia\u2019s table of Italian extremes. It is a mountain-hollow reading, not a standard weather-service station, and the list itself asks for better sources.',
          source: { name: 'Wikipedia: List of extreme temperatures in Italy', url: 'https://en.wikipedia.org/wiki/List_of_extreme_temperatures_in_Italy' },
        },
        {
          label: 'Main hazard',
          value: 'Earthquakes',
          year: '2016',
          confidence: 'official',
          note: 'Italy sits on the African\u2013Eurasian plate boundary. The L\u2019Aquila quake of 2009 killed 309 people and the Amatrice\u2013Norcia sequence of 2016 killed about 300. Vesuvius and Campi Flegrei threaten millions near Naples, and landslides and floods strike every autumn.',
          source: WIKI_QUAKES,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Mountains cover most of the country: the Alps in the north, the Apennines down the spine, and the volcanoes of the south. The only large lowland is the Po plain.',
      stats: [
        {
          label: 'Mean elevation',
          value: '538 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Alps', detail: 'The great northern wall, from Monviso and Mont Blanc through the Dolomites to the Julian Alps, with glaciers and the country\u2019s largest lakes.' },
        { name: 'Po plain', detail: 'The flat, fertile heart of Italy, once a sea bay, with Milan, Turin and Bologna, and most of its industry and rice, maize and cattle.' },
        { name: 'Apennines', detail: 'A long chain of limestone ridges from Liguria to Calabria, reaching 2,912 m at Corno Grande in Abruzzo, and the source of most earthquakes.' },
        { name: 'Tuscan hills & Tyrrhenian coast', detail: 'Rolling vineyards, cypress and olive hills from Chianti to the Val d\u2019Orcia, and the plain around Rome.' },
        { name: 'Adriatic coast & Apulia', detail: 'A long, low sandy shore from Venice to the heel of the boot, with limestone plateaus and ancient olive groves in Puglia.' },
        { name: 'Volcanic south & islands', detail: 'Vesuvius, Etna (3,330 m, Europe\u2019s most active volcano), Stromboli and the rugged mountains of Calabria, Sicily and Sardinia.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'], note: 'World Bank figure; the national forest inventory counts 36.7% of the land as forest and other wooded land, and cover has been growing as farms are abandoned in the hills.' },
        {
          label: 'Commonest tree',
          value: 'Beech',
          year: '2015',
          confidence: 'estimate',
          note: 'European beech is the commonest single species by volume in the Italian National Forest Inventory, ahead of Turkey oak, chestnut and holm oak. Species rankings differ by whether area or volume is counted, hence the estimate.',
          source: INFC,
        },
        {
          label: 'Agricultural land',
          value: '44.3%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 24%, permanent crops 8.1% (vines, olives, orchards) and permanent pasture 12.2%.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '21.7%',
          year: '2023',
          confidence: 'estimate',
          note: 'Share of land under Natura 2000 or national protection, counted once, as reported by Eurostat; not re-checked for the latest release.',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Marble', detail: 'Carrara in the Apuan Alps has supplied white marble since Roman times, including Michelangelo\u2019s David.' },
        { name: 'Olives & grapes', detail: 'Italy is among the world\u2019s largest producers of wine and olive oil, with vines in every region.' },
        { name: 'Rice, wheat & tomatoes', detail: 'Po plain rice, Apulian durum wheat for pasta and Campanian and Emilian tomatoes feed the food industry.' },
        { name: 'Natural gas', detail: 'Small deposits in the Po valley and Adriatic and Sicilian waters; most gas is imported by pipeline and as LNG.' },
        { name: 'Geothermal & hydro', detail: 'Steam fields at Larderello in Tuscany and Alpine dams provide a fifth of the country\u2019s power.' },
        { name: 'Sulphur & salt', detail: 'Sicily was once the world\u2019s sulphur capital, and rock salt and sea salt are still produced there and in Sardinia.' },
      ],
    },
  ],
  landscapes: [
    { name: 'The Dolomites', detail: 'Pale limestone towers in the north-east, a UNESCO site, with ski valleys and Ladin villages.' },
    { name: 'Italian lakes', detail: 'Garda, Maggiore and Como lie in glacial valleys at the foot of the Alps.' },
    { name: 'Tuscan countryside', detail: 'Rolling hills of vines, olives and cypress between Florence and Siena.' },
    { name: 'Venetian lagoon', detail: 'A shallow tidal lagoon of islands and mudflats, with Venice at its heart.' },
    { name: 'Amalfi coast', detail: 'Steep cliffs and terraced lemon groves above the Tyrrhenian Sea south of Naples.' },
    { name: 'Mount Etna', detail: 'A smoking 3,330 m volcano over eastern Sicily, with black lava fields and vineyards on its flanks.' },
    { name: 'Sardinian coast', detail: 'White granite coves and turquoise water along the Costa Smeralda and the east coast.' },
    { name: 'Gran Paradiso', detail: 'Italy\u2019s oldest national park (1922), a glacial massif where the Alpine ibex was saved from extinction.' },
  ],
  climateNormals: {
    city: 'Rome (Urbe)',
    period: '1991\u20132020',
    source: WIKI_ROME,
    highC: [12.9, 14.0, 16.5, 19.2, 24.0, 28.3, 31.4, 31.6, 27.1, 22.6, 17.2, 13.7],
    lowC: [3.6, 4.0, 6.3, 8.9, 12.9, 16.8, 19.5, 19.7, 15.8, 12.4, 7.9, 4.8],
    rainMm: [68, 63, 58, 80, 52, 29, 18, 31, 66, 106, 114, 78],
  },
};
