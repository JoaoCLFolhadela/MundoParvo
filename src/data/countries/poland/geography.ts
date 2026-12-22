import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Poland',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/pl.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Poland',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Poland',
};
const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Warsaw, climate (Chopin Airport, 1991–2020 normals)',
  url: 'https://en.wikipedia.org/wiki/Warsaw#Climate',
};
const WIKI_CLIMATE_PL: Source = {
  name: 'Wikipedia: Climate of Poland (records from the Institute of Meteorology and Water Management)',
  url: 'https://en.wikipedia.org/wiki/Climate_of_Poland',
};
const WIKI_FLOODS: Source = {
  name: 'Wikipedia: 1997 Central European flood',
  url: 'https://en.wikipedia.org/wiki/1997_Central_European_flood',
};
const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};
const GUS_FOREST: Source = {
  name: 'Statistics Poland (GUS): Forestry 2023, area of forests by species',
  url: 'https://stat.gov.pl/en/topics/environment-energy/forestry/',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A broad plain in the middle of Europe, open to invasion from east and west: a Baltic coast in the north, lakes and rolling lowlands, then uplands and the Tatra mountains along the southern border.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure; the Factbook gives 312,685 km² (304,255 km² of land).' },
        {
          label: 'Neighbours',
          value: '7 countries',
          confidence: 'official',
          note: 'Czechia (699 km), Germany (467 km), Slovakia (517 km), Ukraine (498 km), Belarus (375 km), Lithuania (100 km) and Russia’s Kaliningrad exclave (209 km). Six are in the EU or NATO; Belarus and Russia are not.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '2,865 km',
          confidence: 'estimate',
          note: 'Factbook total for the seven neighbours. About 580 km of it, with Belarus and Russia, is the EU and NATO’s eastern frontier.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '440 km',
          confidence: 'estimate',
          note: 'A smooth Baltic coast of sandy beaches, dunes and lagoons, from the Szczecin Lagoon to the Gulf of Gdańsk, with the Hel Peninsula and the moving dunes of Łeba.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '29,800 km²',
          confidence: 'computed',
          note: 'Includes the 12-mile territorial sea. The southern Baltic is shared with Germany, Denmark, Sweden, Lithuania and Russia by treaty lines.',
          source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' },
        },
        {
          label: 'Highest point',
          value: '2,499 m',
          confidence: 'estimate',
          note: 'Rysy in the High Tatras on the Slovak border: the Polish side of the ridge is 2,499 m, while the true summit, 2,503 m, is in Slovakia.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '−2 m',
          confidence: 'estimate',
          note: 'Near Raczki Elbląskie in the Vistula delta (Żuławy), a polder below sea level.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Vistula, 1,047 km',
          confidence: 'estimate',
          note: 'From the Beskids to the Gulf of Gdańsk, running through Kraków and Warsaw; it is the longest river in the Baltic basin and flows entirely in Poland. The Oder is 854 km, of which 742 km are in Poland.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'A temperate climate between oceanic and continental: the north-west is milder, the east colder and drier, winters have snow and frost, and summers are warm with thunderstorms. Heat waves and droughts are increasing.',
      stats: [
        {
          label: 'Type',
          value: 'Temperate, humid continental',
          confidence: 'estimate',
          note: 'Warm, humid-continental across most of the country and oceanic influence in the north-west; the Tatras have a mountain climate.',
          source: WIKI_GEO,
        },
        {
          label: 'Mean temperature',
          value: '9.0 °C',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Daily mean at Warsaw (Chopin Airport), the reference station. January is −1.5 °C and July 19.7 °C.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Rainfall',
          value: '550 mm',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Yearly average at Warsaw; most falls in summer. The Tatras get over 1,500 mm.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record high',
          value: '40.2 °C',
          year: '1921',
          confidence: 'official',
          note: 'Prószków, near Opole, 8 July 1921, the highest ever measured in Poland. Recent summers have come within a degree or two.',
          source: WIKI_CLIMATE_PL,
        },
        {
          label: 'Record low',
          value: '−41.0 °C',
          year: '1940',
          confidence: 'official',
          note: 'Siedlce, east of Warsaw, 11 January 1940.',
          source: WIKI_CLIMATE_PL,
        },
        {
          label: 'Main hazard',
          value: 'Floods',
          year: '1997',
          confidence: 'official',
          note: 'The “flood of the millennium” in July 1997 on the Oder and Vistula killed 56 people in Poland and flooded Wrocław. In September 2024 Storm Boris flooded towns in the Kłodzko Valley and Opole region. Droughts and heat are a growing risk.',
          source: WIKI_FLOODS,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Land rises gently from the Baltic in the north to the uplands and the Carpathians in the south. About 91% lies below 300 m.',
      stats: [
        {
          label: 'Mean elevation',
          value: '173 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Baltic coast', detail: 'Sandy beaches, dunes, lagoons and sea cliffs, with the Hel Peninsula and Słowiński National Park’s moving dunes.' },
        { name: 'Lakelands', detail: 'Pomeranian, Greater Poland and Masurian lakes left by the last glaciation: more than 9,000 lakes over 1 hectare, mostly in the north.' },
        { name: 'Central lowlands', detail: 'Flat, sandy glacial plains drained by the Vistula and Oder, the heart of farming and of the old Polish state.' },
        { name: 'Silesian and Lesser Poland uplands', detail: 'Rolling hills, limestone ridges and the Kraków–Częstochowa Jura, home to coal basins and heavy industry.' },
        { name: 'Sudetes', detail: 'Old, eroded mountains on the Czech border, with the Karkonosze (Giant Mountains) reaching 1,603 m.' },
        { name: 'Carpathians & Tatras', detail: 'The Beskids and Bieszczady in the south-east, and the alpine Tatras: the only high mountains in Poland.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'] },
        {
          label: 'Commonest tree',
          value: 'Scots pine',
          year: '2023',
          confidence: 'estimate',
          note: 'Pine makes up well over half of the forest area (about 58% in Statistics Poland’s forest inventories), mostly in sandy lowland stands; oak, birch and beech follow. The exact share was not rechecked, hence the estimate.',
          source: GUS_FOREST,
        },
        {
          label: 'Agricultural land',
          value: '47.6%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 36.6%, permanent pasture 9.8%, permanent crops 1.1%.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '39.6%',
          year: '2024',
          confidence: 'official',
          note: '123,510 km² under Natura 2000 or national protection, counted once. Poland has 23 national parks, including the Białowieża primeval forest.',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Hard coal', detail: 'Mined in Upper Silesia and Lublin; Poland is the EU’s largest coal producer, but output is falling.' },
        { name: 'Lignite', detail: 'Open-pit mines at Bełchatów and Turów supply nearby power stations.' },
        { name: 'Copper & silver', detail: 'Lower Silesian deposits near Lubin and Głogów make Poland one of the world’s top silver producers.' },
        { name: 'Sulphur & salt', detail: 'Sulphur from Tarnobrzeg and rock salt from Kłodawa and Wieliczka; salt has been mined since the Middle Ages.' },
        { name: 'Amber', detail: 'Baltic amber washes up on the Gdańsk coast, and the Polish trade in it is among the world’s largest.' },
        { name: 'Farmland', detail: 'Rye, wheat, potatoes, sugar beet, apples and berries; Poland is the EU’s biggest apple producer.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Tatra Mountains', detail: 'Jagged granite peaks around Zakopane and the lake Morskie Oko, the only alpine range in Poland.' },
    { name: 'Masurian Lakeland', detail: 'Thousands of lakes, forests and sailing villages in the north-east.' },
    { name: 'Baltic dunes', detail: 'Słowiński National Park’s moving sand dunes near Łeba, and the long beach of the Hel Peninsula.' },
    { name: 'Białowieża Forest', detail: 'The last primeval lowland forest in Europe, home of the European bison, on the Belarus border.' },
    { name: 'Bieszczady', detail: 'Wild, sparsely settled grassy ridges (połoniny) in the far south-east, with bears, wolves and lynx.' },
    { name: 'Biebrza Marshes', detail: 'Europe’s largest intact wetlands, a vast sedge fen for birds and elk in the north-east.' },
    { name: 'Table Mountains', detail: 'Sandstone plateaus and rock mazes in the Sudetes near the Czech border.' },
    { name: 'Ojców and the Eagle’s Nests', detail: 'Limestone gorges and castles on the Kraków–Częstochowa Jura.' },
  ],
  climateNormals: {
    city: 'Warsaw',
    period: '1991–2020',
    source: WIKI_CLIMATE,
    highC: [1.0, 2.6, 7.4, 14.6, 19.8, 23.1, 25.2, 24.7, 19.1, 12.9, 6.5, 2.3],
    lowC: [-4.0, -3.3, -0.6, 4.0, 8.8, 12.4, 14.5, 13.8, 9.5, 5.0, 1.3, -2.5],
    rainMm: [31.0, 29.8, 29.0, 35.1, 55.5, 63.9, 82.2, 60.6, 50.4, 40.2, 36.0, 36.1],
  },
};
