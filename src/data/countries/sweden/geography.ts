import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Sweden',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/sw.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Sweden',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Sweden',
};
const WIKI_STOCKHOLM: Source = {
  name: 'Wikipedia: Stockholm (Observatorielunden station, SMHI 1991–2020 normals)',
  url: 'https://en.wikipedia.org/wiki/Stockholm',
};
const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};
const SKOGSSTYRELSEN: Source = {
  name: 'Swedish Forest Agency / SLU National Forest Inventory: Swedish Statistical Yearbook of Forestry',
  url: 'https://www.slu.se/en/Collaborative-Centres-and-Projects/the-swedish-national-forest-inventory/',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A long Nordic country on the Scandinavian peninsula: low, lake-studded plains and farmland in the south, vast forests in the middle and the Scandinavian mountains and Arctic tundra in the north-west.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure; the Factbook gives 450,295 km² (410,335 km² of land and 39,960 km² of water). The fourth largest country in the EU.' },
        {
          label: 'Neighbours',
          value: '2 countries',
          confidence: 'official',
          note: 'Norway (1,666 km) and Finland (545 km). Denmark is a sea neighbour, linked by the Öresund Bridge, and is not counted as a land border.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '2,211 km',
          confidence: 'estimate',
          note: 'Factbook total for the two neighbours.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '3,218 km',
          confidence: 'estimate',
          note: 'Along the Baltic Sea, the Gulf of Bothnia, the Kattegat and the Skagerrak. Including islands the shoreline is far longer, with some 267,000 islands.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '155,100 km²',
          confidence: 'computed',
          note: 'Mostly in the Baltic Sea and the Gulf of Bothnia; boundaries are agreed with neighbours or follow the midline.',
          source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' },
        },
        {
          label: 'Highest point',
          value: '2,100 m',
          confidence: 'estimate',
          note: 'Kebnekaise South in Lapland. The summit is a glacier that melts, so the height changes from year to year and has dropped by several metres since the 1990s.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '−2.4 m',
          confidence: 'estimate',
          note: 'The drained bay of Lake Hammarsjön, near Kristianstad in Scania.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Klarälven–Göta älv, 720 km',
          confidence: 'estimate',
          note: 'It rises in Norway as the Trysilelva, flows south as the Klarälven to Lake Vänern and leaves it as the Göta älv at Gothenburg. Other lengths depend on whether a river is counted with its Norwegian or Finnish source or border stretch.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Temperate in the south with cold, cloudy winters and cool summers; subarctic in the north with long winters, the midnight sun in summer and polar night in winter.',
      stats: [
        {
          label: 'Type',
          value: 'Temperate south, subarctic north',
          confidence: 'estimate',
          note: 'The Gulf Stream keeps the south and the coast milder than other places at this latitude. The north (Lapland) has a subarctic climate and the mountains tundra.',
          source: FACTBOOK,
        },
        {
          label: 'Mean temperature',
          value: '8.2 °C',
          year: '1991–2020',
          confidence: 'computed',
          note: 'Average of the monthly mean daily highs and lows at Stockholm Observatory (11.3 and 5.0 °C). The national average is lower: Kiruna in the north is near −1.7 °C.',
          source: WIKI_STOCKHOLM,
        },
        {
          label: 'Rainfall',
          value: '546 mm',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Yearly average at Stockholm Observatory; most of Sweden gets 500 to 800 mm and the west and the mountains more.',
          source: WIKI_STOCKHOLM,
        },
        {
          label: 'Record high',
          value: '38.0 °C',
          year: '1947',
          confidence: 'official',
          note: 'Målilla (Småland), 29 June 1947, shared with Ultuna near Uppsala in July 1933.',
          source: WIKI_GEO,
        },
        {
          label: 'Record low',
          value: '−52.6 °C',
          year: '1966',
          confidence: 'official',
          note: 'Vuoggatjålme (Lapland), 2 February 1966.',
          source: WIKI_GEO,
        },
        {
          label: 'Main hazard',
          value: 'Wildfires and floods',
          confidence: 'estimate',
          note: 'Sweden has few natural disasters. Forest fires in dry summers (2014, 2018) and spring floods of the northern rivers are the main risks, with sea ice in the Gulf of Bothnia hampering shipping in winter.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Mostly flat or gently rolling lowlands, with mountains in the west along the Norwegian border.',
      stats: [
        {
          label: 'Mean elevation',
          value: '320 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Scanian plain', detail: 'The southern tip: flat, fertile farmland that is Sweden’s breadbasket.' },
        { name: 'Småland highlands', detail: 'Rocky upland of forest, lakes and moraine in the south, poor for farming.' },
        { name: 'Central lowlands', detail: 'The lake belt around Vänern, Vättern and Mälaren, home to Stockholm and Gothenburg.' },
        { name: 'Norrland', detail: 'The northern two-thirds of the land: forests and rivers running to the Gulf of Bothnia.' },
        { name: 'Scandinavian mountains', detail: 'The Kjölen range along the Norwegian border, with Kebnekaise and Sarek.' },
        { name: 'Archipelagos', detail: 'The Stockholm and Gothenburg skerries, and the islands of Gotland and Öland in the Baltic.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'] },
        {
          label: 'Commonest tree',
          value: 'Norway spruce',
          confidence: 'estimate',
          note: 'Spruce and Scots pine each make roughly two-fifths of the standing timber volume, with birch a distant third. The two are close and the ranking was not re-checked against the latest inventory, hence the estimate.',
          source: SKOGSSTYRELSEN,
        },
        {
          label: 'Agricultural land',
          value: '7.3%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 6.2% and permanent pasture 1.1% in the Factbook split. Other sources count a larger share, about 7.5% as arable and pasture in FAO terms.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '15.7%',
          year: '2024',
          confidence: 'official',
          note: '70,442 km² under Natura 2000 or national protection, counted once. Includes national parks such as Sarek and Abisko.',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Timber', detail: 'Forestry is a pillar of exports: sawn wood, pulp and paper.' },
        { name: 'Iron ore', detail: 'Mined at Kiruna and Malmberget in the north, the EU’s largest iron mine.' },
        { name: 'Copper, zinc & lead', detail: 'The Boliden belt (Skellefte field) in the north supplies base metals and gold.' },
        { name: 'Hydropower', detail: 'The big northern rivers, such as the Lule and Ume, produce more than a third of electricity.' },
        { name: 'Uranium', detail: 'Present, but Swedish law since 2018 bars uranium mining; the ban is under review.' },
        { name: 'Fresh water', detail: 'About 95,700 lakes and large reserves of drinking water.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Stockholm archipelago', detail: 'About 30,000 islands and skerries stretch east of the capital into the Baltic.' },
    { name: 'Lapland', detail: 'Arctic taiga and mountains with the midnight sun in summer and the northern lights in winter; the Laponian Area is a World Heritage site.' },
    { name: 'High Coast', detail: 'A rising coastline of steep forested hills and islands on the Gulf of Bothnia, still rising out of the sea after the ice age.' },
    { name: 'Gotland and Öland', detail: 'Limestone islands in the Baltic with sea stacks (raukar), orchid meadows and old windmills.' },
    { name: 'Lakes Vänern and Vättern', detail: 'Two of Europe’s biggest lakes; Vänern, at 5,648 km², is the largest lake in the EU.' },
    { name: 'Småland forests', detail: 'Red cottages, mossy boulders and thousands of small lakes.' },
    { name: 'Scanian farmland', detail: 'Flat rapeseed and wheat fields, beech woods and a white-sand coast in the far south.' },
    { name: 'Sarek and Abisko', detail: 'National parks of glaciated peaks, wild rivers and the long hiking trail Kungsleden.' },
  ],
  climateNormals: {
    city: 'Stockholm (Observatorielunden)',
    period: '1991–2020',
    source: WIKI_STOCKHOLM,
    highC: [1.0, 1.2, 4.7, 10.7, 16.5, 20.8, 23.6, 22.1, 16.6, 10.1, 5.4, 2.5],
    lowC: [-2.9, -3.2, -1.1, 2.6, 7.1, 11.6, 14.8, 14.2, 10.2, 5.5, 1.9, -1.2],
    rainMm: [37.0, 29.4, 27.3, 29.2, 34.0, 61.7, 61.5, 66.2, 53.3, 51.4, 47.6, 47.8],
  },
};
