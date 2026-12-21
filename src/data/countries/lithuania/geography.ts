import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Lithuania',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/lh.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Lithuania',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Lithuania',
};
const WIKI_NEMAN: Source = {
  name: 'Wikipedia: Neman River',
  url: 'https://en.wikipedia.org/wiki/Neman_(river)',
};
const LHMT_NORMALS: Source = {
  name: 'Lithuanian Hydrometeorological Service: standard climate normals 1991–2020',
  url: 'https://meteo.lt/en/climate/lithuanian-climate/standard-climate-normals',
};
const LHMT_EXTREMES: Source = {
  name: 'Lithuanian Hydrometeorological Service: extreme events',
  url: 'https://meteo.lt/en/climate/extreme-events',
};
const WIKI_VILNIUS: Source = {
  name: 'Wikipedia: Vilnius (1991–2020 normals from the Lithuanian Hydrometeorological Service)',
  url: 'https://en.wikipedia.org/wiki/Vilnius',
};
const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};
const WIKI_FORESTS: Source = {
  name: 'Wikipedia: Forests in Lithuania',
  url: 'https://en.wikipedia.org/wiki/Forests_in_Lithuania',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A flat, glaciated lowland on the south-eastern shore of the Baltic Sea: a short sandy coast, thousands of lakes and low morainic hills, with forest and farmland in between.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure; the Factbook gives 65,300 km² (62,680 km² of land).' },
        {
          label: 'Neighbours',
          value: '4 countries',
          confidence: 'official',
          note: 'Belarus (640 km), Latvia (544 km), Russia (Kaliningrad Oblast, 261 km) and Poland (100 km). Poland and Latvia are in the EU; the borders with Belarus and Russia are the EU and NATO’s eastern edge.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '1,545 km',
          confidence: 'estimate',
          note: 'Factbook total for the four neighbours.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '90 km',
          confidence: 'estimate',
          note: 'The Baltic sea coast, from the Latvian border past Palanga and Klaipėda to the Curonian Spit, whose dunes shield a large lagoon. Other sources count 262 km when the lagoon shore is added.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '7,031 km²',
          confidence: 'estimate',
          note: 'Exclusive economic zone in the Baltic Sea, including a 12-nautical-mile territorial sea. Small, shared with Sweden, Latvia, Poland and Russia, and crowded with shipping to Klaipėda.',
          source: WIKI_GEO,
        },
        {
          label: 'Highest point',
          value: '294 m',
          confidence: 'estimate',
          note: 'Aukštojas Hill in the eastern highlands near Medininkai, east of Vilnius. One source gives 297.84 m.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '0 m',
          confidence: 'estimate',
          note: 'The Baltic Sea.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Nemunas, 937 km',
          confidence: 'estimate',
          note: 'Total length from its source in Belarus to the Curonian Lagoon; about half runs through Lithuania, and its lower reach forms the border with Kaliningrad. Some sources give 917 km. Kaunas lies where the Neris joins it.',
          source: WIKI_NEMAN,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Between maritime and continental: cold, snowy winters, warm summers, and rain in every month, with the Baltic keeping the west milder.',
      stats: [
        {
          label: 'Type',
          value: 'Humid continental',
          confidence: 'estimate',
          note: 'Köppen Dfb (warm summer, no dry season) over most of the country; the coast is milder and more maritime.',
          source: FACTBOOK,
        },
        {
          label: 'Mean temperature',
          value: '7.4 °C',
          year: '1991–2020',
          confidence: 'official',
          note: 'National mean air temperature, from about −2.9 °C in January to 18.3 °C in July. Recent years, including 2019 and 2024, were the warmest on record.',
          source: LHMT_NORMALS,
        },
        {
          label: 'Rainfall',
          value: '695 mm',
          year: '1991–2020',
          confidence: 'official',
          note: 'National yearly average, with a summer peak and more on the western uplands than in the lowlands.',
          source: LHMT_NORMALS,
        },
        {
          label: 'Record high',
          value: '37.5 °C',
          year: '1994',
          confidence: 'official',
          note: 'Zarasai, 30 July 1994. In June 2026 the country set a new June record of 36.3 °C.',
          source: LHMT_EXTREMES,
        },
        {
          label: 'Record low',
          value: '−42.9 °C',
          year: '1956',
          confidence: 'official',
          note: 'Utena, 1 February 1956.',
          source: LHMT_EXTREMES,
        },
        {
          label: 'Main hazard',
          value: 'Floods and storms',
          confidence: 'estimate',
          note: 'The CIA Factbook lists occasional floods and droughts. Spring floods follow snowmelt on the Nemunas delta and Šilutė lowlands, and summer storms and heat waves are becoming more frequent.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Ice Age ice sheets left a low, rolling plain of moraines, lakes and sandy plains; nowhere does the land rise above 300 m.',
      stats: [
        {
          label: 'Mean elevation',
          value: '110 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Coastal lowland', detail: 'A narrow belt of dunes, pine forest and the Nemunas delta along the Baltic and the Curonian Lagoon.' },
        { name: 'Middle Lithuanian lowland', detail: 'Flat, fertile clay plain around Panevėžys and Šiauliai, the country’s bread basket.' },
        { name: 'Samogitian upland', detail: 'Low hills and lakes in the west, up to about 230 m.' },
        { name: 'Eastern highlands', detail: 'Hilly moraine landscape around Vilnius and Aukštaitija with the country’s highest point.' },
        { name: 'Dzūkija sandy plain', detail: 'Pine forests on sandy outwash soil in the south-east, poor farmland but rich in berries and mushrooms.' },
        { name: 'Lake districts', detail: 'About 2,800 lakes, most in the east around Molėtai, Ignalina and Zarasai.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'] },
        {
          label: 'Commonest tree',
          value: 'Scots pine',
          confidence: 'estimate',
          note: 'About 42% of forest area, followed by Norway spruce (22.8%) and birch. The year of the figures is not stated.',
          source: WIKI_FORESTS,
        },
        {
          label: 'Agricultural land',
          value: '45.9%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 36.8%, permanent pasture 8.6%, permanent crops 0.5%.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '18%',
          year: '2024',
          confidence: 'official',
          note: '11,693 km² under Natura 2000 or national protection, counted once, including sea areas.',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Peat', detail: 'Bogs across the country supply fuel, garden peat and horticulture exports.' },
        { name: 'Amber', detail: 'Baltic amber washes up on the beaches; the "gold of the north" is the national gemstone and a major craft.' },
        { name: 'Limestone, clay & sand', detail: 'Quarried in Akmenė, Biržai and the north for cement, bricks and glass.' },
        { name: 'Farmland', detail: 'Arable land is 37% of the country, with wheat, rapeseed, sugar beet and potatoes.' },
        { name: 'Timber', detail: 'Pine and spruce supply a large furniture, wood-house and pellet industry.' },
        { name: 'Oil (small)', detail: 'Minor onshore oil fields in the west; nearly all fuel is imported and refined at Mažeikiai.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Curonian Spit', detail: 'A 98 km sand spit shared with Russia, with moving white dunes up to 60 m, pine forest and fishing villages such as Nida.' },
    { name: 'Nemunas delta', detail: 'Wetlands and meadows at the river mouth, a birdwatching and floodplain region around Rusnė.' },
    { name: 'Žemaitija National Park', detail: 'Hills, lakes and mixed forest in the western highlands, around Plateliai Lake.' },
    { name: 'Aukštaitija National Park', detail: 'The oldest national park (1974): hundreds of lakes, pine ridges and old villages in the north-east.' },
    { name: 'Dzūkija National Park', detail: 'The largest forest area in the south-east, with sandy pine woods, bogs and traditional villages.' },
    { name: 'Trakai Historical National Park', detail: 'A lake-studded landscape west of Vilnius with a medieval island castle.' },
    { name: 'Hill of Crosses', detail: 'A pilgrimage hillock near Šiauliai covered by hundreds of thousands of crosses.' },
    { name: 'Baltic coast', detail: 'Sandy beaches and dunes at Palanga and Karklė, with pine woods behind.' },
  ],
  climateNormals: {
    city: 'Vilnius',
    period: '1991–2020',
    source: WIKI_VILNIUS,
    highC: [-1.5, -0.4, 4.5, 12.7, 18.5, 21.8, 23.8, 23.1, 17.4, 10.3, 3.9, -0.1],
    lowC: [-6.0, -5.6, -2.7, 2.6, 7.5, 11.2, 13.6, 12.7, 8.5, 3.8, -0.1, -4.1],
    rainMm: [48, 42, 41, 43, 56, 65, 92, 76, 57, 60, 47, 51],
  },
};
