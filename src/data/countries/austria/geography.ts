import type { Geography, Source } from '../../types';

const WIKI_HEAT_2026: Source = {
  name: 'Wikipedia: 2026 European heatwaves (record table)',
  url: 'https://en.wikipedia.org/wiki/2026_European_heatwaves',
};
const FACTBOOK: Source = {
  name: 'CIA World Factbook, Austria (final edition, Jan 2026)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/au.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Austria',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Austria',
};
const WIKI_VIENNA: Source = {
  name: 'GeoSphere Austria, normals 1991–2020 (ZAMG), Vienna Hohe Warte, via Wikipedia: Vienna',
  url: 'https://en.wikipedia.org/wiki/Vienna',
};
const WIKI_CLIMATE_AT: Source = {
  name: 'Wikipedia: Climate of Austria',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Austria#Climate',
};
const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};
const BFW: Source = {
  name: 'Austrian Research Centre for Forests (BFW), Austrian Forest Inventory',
  url: 'https://www.bfw.gv.at/en/',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A landlocked Alpine republic: two-thirds mountains in the west and south, opening to the Danube lowlands and the Pannonian plain in the east.',
      stats: [
        {
          label: 'Area',
          indicator: 'area',
          value: '83,871 km²',
          year: '2026',
          confidence: 'official',
          note: 'Land 82,445 km² and inland water 1,426 km² (Factbook).',
          source: FACTBOOK,
        },
        {
          label: 'Neighbours',
          value: '8 countries',
          confidence: 'official',
          note: 'Germany, Czechia, Slovakia, Hungary, Slovenia, Italy, Switzerland and Liechtenstein. Switzerland and Liechtenstein are outside the EU.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '2,524 km',
          confidence: 'estimate',
          note: 'Longest with Germany (801 km), then Italy (404 km) and Czechia (402 km).',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '0 km',
          confidence: 'official',
          note: 'Landlocked. The nearest sea is the Adriatic, about 100 km south of the border.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: 'None',
          confidence: 'official',
          note: 'No sea claims, as the country is landlocked.',
          source: FACTBOOK,
        },
        {
          label: 'Highest point',
          value: '3,798 m',
          confidence: 'estimate',
          note: 'Grossglockner in the High Tauern on the Carinthia–Tyrol border (the Factbook gives 3,798 m; Wikipedia 3,797 m).',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '115 m',
          confidence: 'estimate',
          note: 'Lake Neusiedl in Burgenland, a shallow steppe lake shared with Hungary.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Danube, 350 km',
          confidence: 'estimate',
          note: 'Length within Austria (the river is about 2,857 km in all). It enters near Passau and runs through the Wachau and Vienna. Among the Danube\'s tributaries here are the Inn, Enns and Traun.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Temperate and strongly shaped by height: Atlantic rain from the north-west, dry continental air in the east, and Mediterranean influence in the south.',
      stats: [
        {
          label: 'Type',
          value: 'Oceanic, Continental, Mountain',
          confidence: 'estimate',
          note: 'Oceanic (Cfb) in the north-west and south, humid continental (Dfb) in the east, e.g. Vienna, and subarctic and alpine types (Dfc, ET) above about 1,500 m.',
          source: WIKI_CLIMATE_AT,
        },
        {
          label: 'Mean temperature',
          value: '11.5 °C (Vienna)',
          year: '1991–2020',
          confidence: 'official',
          note: 'Annual mean at Vienna Hohe Warte; the Alps are far colder. No single national mean could be sourced here.',
          source: WIKI_VIENNA,
        },
        {
          label: 'Rainfall',
          value: '673 mm (Vienna)',
          year: '1991–2020',
          confidence: 'official',
          note: 'Vienna sits in the dry east; the northern Alpine edge gets several times more.',
          source: WIKI_VIENNA,
        },
        {
          label: 'Record high',
          value: '41.2 °C',
          year: '2026',
          confidence: 'estimate',
          note: 'Bad Deutsch-Altenburg (Lower Austria), 5 August 2026. It beat 40.5 °C, set there in 2013.',
          source: WIKI_HEAT_2026,
        },
        {
          label: 'Record low',
          value: '−52.6 °C',
          year: '1932',
          confidence: 'estimate',
          note: 'Grünlochstein doline near Lunz am See (Lower Austria), 14 February 1932, a cold sink.',
          source: WIKI_CLIMATE_AT,
        },
        {
          label: 'Main hazard',
          value: 'Floods',
          year: '2024',
          confidence: 'estimate',
          note: 'Heavy rain in September 2024 flooded Lower Austria and the Vienna area; floods and mudslides in Alpine valleys are the repeated threat, alongside avalanches (Factbook: landslides, avalanches, earthquakes).',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Alps cover most of the country from the Arlberg to the Vienna Woods. The east flattens to the Danube basin, the Pannonian plain and the Bohemian granite uplands in the north.',
      stats: [
        {
          label: 'Mean elevation',
          value: '910 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Central Alps', detail: 'High Tauern and Ötztal Alps: granite and gneiss giants with the Grossglockner and the Pasterze glacier.' },
        { name: 'Northern Calcareous Alps', detail: 'Limestone ranges from Vorarlberg to the Vienna Woods; the Dachstein and the Salzkammergut lakes.' },
        { name: 'Southern Calcareous Alps', detail: 'Karawanks and Carnic Alps along the Italian and Slovenian borders.' },
        { name: 'Alpine foreland & Danube valley', detail: 'Hilly farmland of Upper and Lower Austria with the Danube cutting through.' },
        { name: 'Bohemian Massif', detail: 'Low, windswept granite uplands north of the Danube (Mühlviertel, Waldviertel).' },
        { name: 'Pannonian plain', detail: 'Flat steppe and vineyards of Burgenland around Lake Neusiedl.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        {
          label: 'Forest cover',
          indicator: 'forest',
          value: '47.2%',
          year: '2023',
          confidence: 'estimate',
          note: 'Factbook share of land area; national forest inventory figures are close to 47–48%.',
          source: FACTBOOK,
        },
        {
          label: 'Commonest tree',
          value: 'Norway spruce',
          confidence: 'estimate',
          note: 'The most widespread species in Austria\'s forests, though its share is falling as the bark beetle and warming push foresters toward beech, fir and oak.',
          source: BFW,
        },
        {
          label: 'Agricultural land',
          value: '31.5%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 16.0%, permanent pasture 14.7% and permanent crops 0.8%; much of the rest is Alpine rock or forest.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '29.3%',
          year: '2024',
          confidence: 'official',
          note: 'Share of land under Natura 2000 or national protection, counted once: 24,603 km². National parks include Hohe Tauern, Gesäuse, Donau-Auen and Neusiedler See–Seewinkel.',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Hydropower', detail: 'The Alps and the Danube give Austria its biggest power source, 58% of electricity in 2024.' },
        { name: 'Timber', detail: 'Forests cover almost half the country; wood and paper are major exports.' },
        { name: 'Iron ore', detail: 'The Erzberg in Styria, one of Europe\'s largest open-cast iron mines, feeds the voestalpine steelworks.' },
        { name: 'Salt', detail: 'Mined in the Salzkammergut since prehistory; Hallstatt and Salzburg ("salt fortress") are named for it.' },
        { name: 'Magnesite & tungsten', detail: 'Magnesite and tungsten are mined in the Alps (Factbook).' },
        { name: 'Oil & gas', detail: 'Small fields in the Vienna Basin still produce some domestic oil and gas (Factbook).' },
      ],
    },
  ],
  landscapes: [
    { name: 'Hohe Tauern', detail: 'National park around the Grossglockner and the Pasterze, the largest glacier in the Eastern Alps.' },
    { name: 'Salzkammergut', detail: 'Lakes and limestone peaks around Hallstatt, a UNESCO cultural landscape.' },
    { name: 'Wachau valley', detail: 'Terraced apricot and wine slopes along the Danube between Melk and Krems.' },
    { name: 'Lake Neusiedl', detail: 'Shallow steppe lake and reed belt on the Hungarian border, UNESCO-listed with Hungary.' },
    { name: 'Tyrol', detail: 'Inn valley, Stubai and Ötztal glaciers and ski resorts such as Kitzbühel.' },
    { name: 'Vienna Woods', detail: 'Beech woods and vineyards on the edge of the capital.' },
    { name: 'Dachstein ice caves', detail: 'Giant limestone caves and glaciers in the Northern Calcareous Alps.' },
    { name: 'Donau-Auen', detail: 'Riverside floodplain national park east of Vienna, one of Central Europe\'s last wild river landscapes.' },
  ],
  climateNormals: {
    city: 'Vienna',
    period: '1991–2020',
    source: WIKI_VIENNA,
    highC: [3.5, 6.5, 10.7, 17.2, 20.7, 25.1, 26.4, 26.1, 21.1, 14.3, 8.8, 4.0],
    lowC: [-1.3, -0.5, 2.6, 6.7, 10.7, 14.7, 15.9, 15.6, 12.0, 7.3, 3.7, -0.4],
    rainMm: [42.1, 38.1, 51.6, 41.8, 78.9, 70.0, 77.7, 69.1, 64.1, 46.9, 46.0, 46.8],
  },
};
