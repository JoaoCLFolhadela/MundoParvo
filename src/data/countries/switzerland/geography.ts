import type { Geography, Source } from '../../types';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/sz.json',
};

const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Climate of Switzerland (MeteoSwiss records)',
  url: 'https://en.wikipedia.org/wiki/Climate_of_Switzerland',
};

const WIKI_GEOGRAPHY: Source = {
  name: 'Wikipedia: Geography of Switzerland',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Switzerland',
};

const WIKI_RHINE: Source = {
  name: 'Wikipedia: Rhine',
  url: 'https://en.wikipedia.org/wiki/Rhine',
};

const WIKI_ZURICH: Source = {
  name: 'MeteoSwiss climate normals 1991–2020, Zürich-Fluntern, via Wikipedia',
  url: 'https://en.wikipedia.org/wiki/Z%C3%BCrich',
};

const WSL_FOREST: Source = {
  name: 'Swiss National Forest Inventory (WSL)',
  url: 'https://www.lfi.ch/',
};

const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A landlocked Alpine country at the heart of Europe: the Alps in the south, the Jura in the north-west and a crowded central plateau between them, with the sources of the Rhine, Rhône, Inn and Ticino.',
      stats: [
        {
          label: 'Total area',
          indicator: 'area',
          value: '41,277 km²',
          confidence: 'estimate',
          note: 'Land 39,997 km² plus lakes 1,280 km². Roughly a quarter of the land is unproductive (rock, glaciers) and little more than a third is farmland.',
          source: FACTBOOK,
        },
        {
          label: 'Neighbours',
          value: '5 countries',
          confidence: 'official',
          note: 'Germany 348 km, France 525 km, Italy 698 km, Austria 158 km and Liechtenstein 41 km. The Italian enclave of Campione d’Italia and the German exclave of Büsingen lie across the border.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '1,770 km',
          confidence: 'estimate',
          note: 'Total with all five neighbours.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '0 km',
          confidence: 'official',
          note: 'Landlocked. Lake Geneva, Lake Constance and Lake Maggiore are shared with neighbours.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone (EEZ)',
          value: 'None',
          confidence: 'official',
          note: 'No sea, so no exclusive economic zone. Yet Switzerland owns a sizeable ocean-going merchant fleet under flags of convenience.',
          source: FACTBOOK,
        },
        {
          label: 'Highest point',
          value: '4,634 m',
          confidence: 'official',
          note: 'Dufourspitze on Monte Rosa, on the Italian border. The highest mountain wholly inside Switzerland is the Dom, 4,545 m.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '193 m',
          confidence: 'estimate',
          note: 'Lake Maggiore, on the course of the Ticino. The Factbook gives 195 m.',
          source: WIKI_GEOGRAPHY,
        },
        {
          label: 'Longest river',
          value: 'Rhine, 1,230 km',
          confidence: 'estimate',
          note: 'Total length from the Alpine Rhine source to the North Sea; 375 km of it flow through or along Switzerland. The longest river wholly in Switzerland is the Aare, 288 km.',
          source: WIKI_RHINE,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Temperate and strongly shaped by height: mild lowlands, snowy Alps, a sunny Mediterranean south side in Ticino, and a dry inner Valais.',
      stats: [
        {
          label: 'Köppen type',
          value: 'Cfb / ET',
          confidence: 'estimate',
          note: 'Oceanic (Cfb) on the central plateau; tundra (ET) and ice cap (EF) in the high Alps; south of the Alps it turns humid subtropical (Cfa) around Lugano and Locarno.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Mean temperature',
          value: '9.8 °C',
          year: '1991–2020',
          confidence: 'official',
          note: 'Zürich-Fluntern (556 m). The plateau averages about 9 °C below 600 m; Bern 8.8 °C, Locarno and Lugano 12.4 °C; the Jungfraujoch station is the coldest.',
          source: WIKI_ZURICH,
        },
        {
          label: 'Rainfall',
          value: '1,108 mm',
          year: '1991–2020',
          confidence: 'official',
          note: 'Zürich-Fluntern. Locarno gets 1,897 mm, Lugano 1,559 mm, Basel 842 mm and Sion in the dry Valais only 603 mm. High Alps can top 3,000 mm.',
          source: WIKI_ZURICH,
        },
        {
          label: 'Record high',
          value: '41.5 °C',
          year: '2003',
          confidence: 'official',
          note: 'Grono (Graubünden), August 2003.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record low',
          value: '−41.8 °C',
          year: '1987',
          confidence: 'official',
          note: 'La Brévine (Neuchâtel Jura), January 1987, the "Siberia of Switzerland".',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Main hazard',
          value: 'Avalanches & landslides',
          confidence: 'official',
          note: 'Also flash floods. Glacier melt raises the risk: in May 2025 a collapse of the Birch Glacier and the slope above buried most of the village of Blatten in the Lötschental.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Three zones: the Alps (about 60% of the land), the central Plateau where most people live, and the Jura.',
      stats: [
        {
          label: 'Mean elevation',
          value: '1,350 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Bernese Alps', detail: 'Eiger, Mönch and Jungfrau above the Aletsch, the longest glacier in the Alps.' },
        { name: 'Pennine Alps', detail: 'Monte Rosa and the Matterhorn: most of Switzerland’s 4,000 m peaks.' },
        { name: 'Gotthard massif', detail: 'The watershed of Europe, crossed by the 57 km base tunnel, the longest rail tunnel in the world.' },
        { name: 'Central Plateau', detail: 'Rolling hills, lakes and the big cities, home to most of the population.' },
        { name: 'Jura', detail: 'Folded limestone ridges along the French border, with pastures and watchmaking valleys.' },
        { name: 'Engadine & Graubünden', detail: 'High valleys with the sources of the Inn and the Rhine, and the Swiss National Park.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        {
          label: 'Forest cover',
          indicator: 'forest',
          value: '32%',
          year: '2023',
          confidence: 'estimate',
          note: 'Share of land area. Forests are protected by law and may not shrink; they have been growing in the Alps as farming retreats.',
          source: FACTBOOK,
        },
        {
          label: 'Commonest tree',
          value: 'Norway spruce',
          confidence: 'estimate',
          note: 'The main timber tree, followed by beech and silver fir. Its share is not given here because no current inventory figure was checked (Swiss National Forest Inventory).',
          source: WSL_FOREST,
        },
        {
          label: 'Agricultural land',
          value: '37.8%',
          year: '2023',
          confidence: 'estimate',
          note: 'Mostly pasture: permanent pasture 27.1%, arable land 10.0%, permanent crops 0.6%.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '10.3%',
          year: '2024',
          confidence: 'official',
          note: '4,264 km² of terrestrial protected areas as counted by Eurostat. Cantonal and federal inventories, parks and other areas add more.',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Hydropower', detail: 'Alpine rivers and dams give well over half of the electricity; the main natural resource.' },
        { name: 'Water', detail: 'The "water tower of Europe": the Rhine, Rhône, Inn and Ticino all rise here, and glaciers store large reserves.' },
        { name: 'Timber', detail: 'Spruce and beech forests supply sawmills and fuel wood.' },
        { name: 'Salt', detail: 'Rock salt mined at Bex and Schweizerhalle, once a state monopoly.' },
        { name: 'Gravel & limestone', detail: 'Quarried across the Plateau and Jura for cement and building.' },
        { name: 'Granite & gneiss', detail: 'Ticino and Uri stone, used for paving, walls and roofs.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Matterhorn & Zermatt', detail: 'The iconic pyramid peak of the Pennine Alps, 4,478 m.' },
    { name: 'Jungfrau-Aletsch', detail: 'The most glaciated part of the Alps; UNESCO World Heritage.' },
    { name: 'Lavaux', detail: 'Terraced vineyards falling to Lake Geneva; UNESCO World Heritage.' },
    { name: 'Engadine', detail: 'High, sunny valley of lakes and larch forest, home of Romansh culture.' },
    { name: 'Ticino', detail: 'Palm-lined lakes and chestnut woods south of the Alps, Mediterranean in mood.' },
    { name: 'Swiss Jura', detail: 'Rolling ridges, horse pastures and pine woods along the French border.' },
    { name: 'Rhine Falls', detail: 'Europe’s largest plain waterfall, near Schaffhausen.' },
  ],
  climateNormals: {
    city: 'Zürich',
    period: '1991–2020',
    source: WIKI_ZURICH,
    highC: [3.5, 5.2, 10.2, 14.8, 18.8, 22.4, 24.3, 23.9, 19.1, 13.8, 7.6, 4.0],
    lowC: [-1.4, -1.2, 1.9, 5.1, 9.0, 12.6, 14.4, 14.3, 10.7, 7.1, 2.5, -0.5],
    rainMm: [63.0, 60.3, 71.2, 80.4, 128.2, 127.6, 126.0, 119.1, 87.4, 85.2, 76.1, 83.4],
  },
};
