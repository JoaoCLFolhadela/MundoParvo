import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Hungary',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/hu.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Hungary',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Hungary',
};
const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Climate of Budapest (station 12840, 1991–2020 normals, HungaroMet)',
  url: 'https://en.wikipedia.org/wiki/Climate_of_Budapest',
};
const WIKI_HU_CLIMATE: Source = {
  name: 'Wikipedia: Geography of Hungary (national extremes from the Hungarian Meteorological Service)',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Hungary',
};
const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};
const WIKI_FOREST: Source = {
  name: 'Wikipedia: Forestry in Hungary (National Forestry Database, black locust about a quarter of forest area)',
  url: 'https://en.wikipedia.org/wiki/Black_locust',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A landlocked basin ringed by the Carpathians and the Alps: a flat country where the Danube and the Tisza run south across the Great Plain.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure; the Factbook gives 93,028 km² (89,608 km² of land).' },
        {
          label: 'Neighbours',
          value: '7 countries',
          confidence: 'official',
          note: 'Slovakia (627 km), Romania (424 km), Croatia (348 km), Austria (321 km), Serbia (164 km), Ukraine (128 km) and Slovenia (94 km). Five are in the EU; Serbia and Ukraine are not.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '2,106 km',
          confidence: 'estimate',
          note: 'Factbook total for the seven neighbours. The borders were redrawn by the 1920 Treaty of Trianon, which left about a third of Hungarian speakers outside the country.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '0 km',
          confidence: 'official',
          note: 'Landlocked since 1920. Lake Balaton, the "Hungarian sea", has about 200 km of shore.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: 'None',
          confidence: 'official',
          note: 'Landlocked: no territorial sea or economic zone.',
          source: FACTBOOK,
        },
        {
          label: 'Highest point',
          value: '1,014 m',
          confidence: 'official',
          note: 'Kékes in the Mátra hills, north-east of Budapest.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '78 m',
          confidence: 'official',
          note: 'The Tisza river near Szeged, in the far south.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Danube, 2,850 km',
          confidence: 'estimate',
          note: 'Total length of Europe’s second-longest river; 417 km runs through or along Hungary, splitting Buda from Pest. Inside the country the Tisza is longer (about 597 km), the great river of the Plain. The figure for the Hungarian part is from memory of Hungarian water-agency data, not rechecked.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Continental: hot summers, cold winters and low rainfall, with a Mediterranean touch in the south. Droughts and heat waves are growing problems.',
      stats: [
        {
          label: 'Type',
          value: 'Humid continental',
          confidence: 'estimate',
          note: 'Warm to hot summers, cold cloudy winters. The Great Plain is the driest and most extreme part; the hills and the south-west are milder and wetter.',
          source: FACTBOOK,
        },
        {
          label: 'Mean temperature',
          value: '12.5 °C',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Annual mean at the Budapest station; the Wikipedia geography page gives about 10 °C for the whole country.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Rainfall',
          value: '526 mm',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Yearly average at the Budapest station (571 mm at Pestszentlőrinc); about 600 mm nationally, with the west and the Mátra wetter.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record high',
          value: '41.9 °C',
          year: '2007',
          confidence: 'estimate',
          note: 'Kiskunhalas, 20 July 2007. Recalled from the Hungarian Meteorological Service record and not rechecked against a primary page here.',
          source: WIKI_HU_CLIMATE,
        },
        {
          label: 'Record low',
          value: '−35.0 °C',
          year: '1940',
          confidence: 'estimate',
          note: 'Miskolc-Görömböly, 16 February 1940. Recalled from the Hungarian Meteorological Service record and not rechecked here.',
          source: WIKI_HU_CLIMATE,
        },
        {
          label: 'Main hazard',
          value: 'Floods',
          confidence: 'official',
          note: 'The Danube and Tisza flood regularly: the 2013 Danube flood set records at Budapest, and the 2010 red sludge spill at Ajka killed ten. Droughts and heat waves are rising risks on the Plain.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Mostly flat to rolling plains, with hills and low mountains along the northern border with Slovakia.',
      stats: [
        {
          label: 'Mean elevation',
          value: '143 m',
          confidence: 'official',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Great Plain (Alföld)', detail: 'The vast eastern lowland along the Tisza, once steppe and marsh, now farmland and the grazing puszta of Hortobágy.' },
        { name: 'Little Plain (Kisalföld)', detail: 'The north-western lowland between the Danube, the Alps’ foothills and Lake Fertő, a rich farming and industrial belt around Győr.' },
        { name: 'Transdanubian Hills', detail: 'Rolling hills and low mountains west of the Danube, with Lake Balaton, the Mecsek and the Bakony.' },
        { name: 'Northern Mountains', detail: 'The Mátra, Bükk, Zemplén and Cserhát ranges, wooded and volcanic, running along the border with Slovakia.' },
        { name: 'Danube Bend', detail: 'The river’s turn through the Visegrád hills north of Budapest, a medieval royal centre.' },
        { name: 'Karst & caves', detail: 'Limestone plateaus around Aggtelek and the Bükk hold one of Europe’s great cave systems.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'] },
        {
          label: 'Commonest tree',
          value: 'Black locust',
          confidence: 'estimate',
          note: 'The North American black locust ("acacia"), planted since the 18th century on sandy soils and now about a quarter of Hungarian forest by area. Oak, Turkey oak, hornbeam and poplar follow. The share is from memory and not rechecked.',
          source: WIKI_FOREST,
        },
        {
          label: 'Agricultural land',
          value: '55.7%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 45.4%, permanent pasture 8.6%, permanent crops 1.6%.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '22.2%',
          year: '2024',
          confidence: 'official',
          note: '20,691 km² under Natura 2000 or national protection, counted once.',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Fertile soil', detail: 'Black chernozem on the Plain makes wheat, maize and sunflower farming a major business.' },
        { name: 'Bauxite', detail: 'Mined in the Bakony hills and Transdanubia for aluminium; the Ajka alumina plant spilled red sludge in 2010.' },
        { name: 'Coal & lignite', detail: 'Lignite is burned at Mátra; hard-coal mining ended in the 2010s.' },
        { name: 'Natural gas & oil', detail: 'Small fields in the south-east and the Great Plain; Hungary imports most of its gas, largely from Russia by pipeline.' },
        { name: 'Thermal water', detail: 'The Pannonian basin sits on hot water used for spas, greenhouses and district heating.' },
        { name: 'Wine country', detail: 'Tokaj, Eger, Villány, Szekszárd and Balaton vineyards sit on volcanic and limestone soils.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Hortobágy puszta', detail: 'Europe’s largest natural grassland: grey cattle, racka sheep, horse herds and a World Heritage national park.' },
    { name: 'Lake Balaton', detail: 'Central Europe’s largest lake, shallow and warm, with a volcanic north shore and the Tihany peninsula.' },
    { name: 'Danube Bend', detail: 'Where the river cuts through the Visegrád and Börzsöny hills, with castles at Visegrád and Esztergom.' },
    { name: 'Tokaj hills', detail: 'Volcanic vine-covered hills at the meeting of the Bodrog and the Tisza.' },
    { name: 'Aggtelek karst', detail: 'The Baradla–Domica cave system, over 25 km long, one of Europe’s largest stalactite caves.' },
    { name: 'Bükk mountains', detail: 'Hungary’s largest forest national park, with beech woods, gorges and plateaus.' },
    { name: 'Tisza lake', detail: 'A man-made reservoir at Kisköre, the largest artificial lake in Hungary and a bird sanctuary.' },
    { name: 'Lake Fertő', detail: 'A steppe lake shared with Austria, ringed by reed beds that shelter huge flocks of birds.' },
  ],
  climateNormals: {
    city: 'Budapest',
    period: '1991–2020',
    source: WIKI_CLIMATE,
    highC: [4.7, 7.1, 12.3, 18.8, 23.1, 26.8, 28.8, 28.9, 23.1, 17.2, 10.6, 5.1],
    lowC: [-1.2, 0.1, 3.9, 9.1, 12.8, 16.3, 18.0, 17.7, 13.3, 8.7, 4.3, -0.2],
    rainMm: [33, 30.2, 31.2, 32.5, 57.3, 60, 53.7, 54.2, 46.1, 44.1, 46.2, 37.7],
  },
};
