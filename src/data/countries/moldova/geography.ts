import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Moldova',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/md.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Moldova',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Moldova',
};
const WIKI_CHISINAU: Source = {
  name: 'Wikipedia: Chișinău (climate table, 1991–2020 normals, Moldova State Hydrometeorological Service)',
  url: 'https://en.wikipedia.org/wiki/Chi%C8%99in%C4%83u',
};
const WB_PROTECTED: Source = {
  name: 'World Bank (ER.LND.PTLD.ZS), terrestrial protected areas, from the World Database on Protected Areas',
  url: 'https://data.worldbank.org/indicator/ER.LND.PTLD.ZS',
};
const WB_AGRI: Source = {
  name: 'World Bank (AG.LND.AGRI.ZS), agricultural land',
  url: 'https://data.worldbank.org/indicator/AG.LND.AGRI.ZS',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A small landlocked country of rolling hills between the Prut and the Dniester, squeezed between Romania and Ukraine. The area figure includes the Transnistrian region on the left bank of the Dniester, an internationally recognised part of Moldova that its de facto authorities run on their own.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure for the whole internationally recognised territory. The Factbook gives 33,851 km² (32,891 km² of land and 960 km² of water). The Transnistrian region covers about 4,200 km² of it.' },
        {
          label: 'Neighbours',
          value: '2 countries',
          confidence: 'official',
          note: 'Romania (683 km) to the west, along the Prut, and Ukraine (1,202 km) to the north, east and south. The border with Romania is the EU’s external frontier; Ukraine’s eastern section runs along the Transnistrian region, outside Chișinău’s control.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '1,885 km',
          confidence: 'estimate',
          note: 'Factbook total: 683 km with Romania and 1,202 km with Ukraine. Moldova has no sea coast, but a 480 m stretch of the Danube at Giurgiulești gives it a port on the river.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '0 km',
          confidence: 'estimate',
          note: 'Landlocked. The nearest sea, the Black Sea, is reached through the Danube port of Giurgiulești or Ukraine’s ports.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: 'None (landlocked)',
          confidence: 'official',
          note: 'No territorial sea or exclusive economic zone.',
          source: FACTBOOK,
        },
        {
          label: 'Highest point',
          value: '430 m',
          confidence: 'estimate',
          note: 'Bălănești Hill (Dealul Bălănești) in the central Codri hills, one of the lowest national high points in Europe.',
          source: FACTBOOK,
        },
        {
          label: 'Lowest point',
          value: '2 m',
          confidence: 'estimate',
          note: 'The Dniester (Nistru) in the far south-east, where it leaves the country.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Dniester, 1,411 km',
          confidence: 'estimate',
          note: 'Total length, rising in Ukraine and entering the Black Sea near Odesa (Factbook; other sources give 1,362 km). Roughly 660 km flow through or along Moldova. The Prut, a tributary of the Danube, forms the whole western border with Romania.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Temperate continental: warm to hot summers, cold winters with a few weeks of snow, and rain concentrated in early summer. Droughts are common and have become more severe, and summer storms cause erosion and floods.',
      stats: [
        {
          label: 'Type',
          value: 'Humid continental',
          confidence: 'estimate',
          note: 'Warm summers and moderate winters (Factbook); the south is drier and warmer, almost steppe, and the northern hills cooler and wetter.',
          source: FACTBOOK,
        },
        {
          label: 'Mean temperature',
          value: '10.7 °C',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Annual mean in Chișinău. The south is a degree or two warmer.',
          source: WIKI_CHISINAU,
        },
        {
          label: 'Rainfall',
          value: '555 mm',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Yearly average in Chișinău. The north is wetter and the south drier.',
          source: WIKI_CHISINAU,
        },
        {
          label: 'Record high',
          value: '42.4 °C',
          year: '2012',
          confidence: 'estimate',
          note: 'Fălești, 7 August 2012, as listed by Wikipedia.',
          source: WIKI_GEO,
        },
        {
          label: 'Record low',
          value: '−35.5 °C',
          year: '1963',
          confidence: 'estimate',
          note: 'Brătușeni, 20 January 1963, as listed by Wikipedia.',
          source: WIKI_GEO,
        },
        {
          label: 'Main hazard',
          value: 'Drought and floods',
          confidence: 'estimate',
          note: 'The Factbook names landslides on the slopes; long dry spells and heavy summer downpours that wash away topsoil, and flash floods on the Dniester and Prut, are the larger risks in practice. Severe droughts, such as 2007 and 2012, have cut harvests sharply.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Gentle hills and plateaus cut by deep river valleys and gullies. No point is above 430 m, but erosion makes the slopes steep, and rich black earth (chernozem) covers about three quarters of the land.',
      stats: [
        {
          label: 'Mean elevation',
          value: '139 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Northern plateau', detail: 'Rolling uplands up to about 300 m around Bălți and the Bălți Steppe: wheat, sunflowers and sugar beet.' },
        { name: 'Codri', detail: 'The central hills, up to 430 m, covered with oak, hornbeam and linden forest, and the heart of the wine country.' },
        { name: 'Dniester plateau', detail: 'Steep limestone ridges and gorges on the right bank of the Dniester, with Orhei and Soroca on its edge.' },
        { name: 'Southern plain', detail: 'The dry, warm Bugeac steppe plain around Cahul and Comrat, mostly farmed.' },
        { name: 'Prut valley', detail: 'A broad floodplain along the Romanian border, ending in lakes and reed beds at the Danube.' },
        { name: 'Left bank', detail: 'The strip of lowland and low hills east of the Dniester that makes up the Transnistrian region.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'], note: 'World Bank figure; Wikipedia counts about 12.5% of the land as forest. Forests are concentrated in the Codri hills, where cover reaches 27%.' },
        {
          label: 'Commonest tree',
          value: 'Oak',
          year: '2024',
          confidence: 'estimate',
          note: 'Oaks and hornbeam dominate the old Codri forests, but a large share of the country’s tree cover is planted black locust (robinia). No national ranking table was found, so this is an estimate.',
          source: WIKI_GEO,
        },
        {
          label: 'Agricultural land',
          value: '73.2%',
          year: '2024',
          confidence: 'official',
          note: 'Arable land 56.8%, permanent pasture 9.4% and permanent crops 8.1% in the Factbook split (74.1% in 2023). One of the highest shares in Europe.',
          source: WB_AGRI,
        },
        {
          label: 'Protected land',
          value: '11.5%',
          year: '2025',
          confidence: 'official',
          note: 'Terrestrial protected areas as a share of land, from the World Database on Protected Areas. The national list is short: five scientific reserves (about 19,400 ha) and Orhei National Park.',
          source: WB_PROTECTED,
        },
      ],
      items: [
        { name: 'Black earth', detail: 'Chernozem soils cover about three quarters of the land and underpin farming.' },
        { name: 'Limestone & building stone', detail: 'Quarried across the country; the Cricova and Mileștii Mici wine cellars are former limestone mines.' },
        { name: 'Gypsum & sand', detail: 'Gypsum, sand and gravel are the main minerals mined; the Factbook lists lignite and phosphorites as small deposits.' },
        { name: 'Springs & groundwater', detail: 'About 2,200 natural springs; groundwater supplies much of the drinking water, though many rural wells fail quality norms.' },
        { name: 'Hydropower', detail: 'The Dubăsari dam on the Dniester gives a small share of the country’s electricity (5.3% in 2024).' },
        { name: 'Vineyards & orchards', detail: 'Orchards and vineyards cover a large part of the farmland; wine is the best-known export.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Old Orhei', detail: 'A bend of the Răut river cut into limestone cliffs, with cave monasteries dug into the rock by monks from the 13th century.' },
    { name: 'Codri forests', detail: 'Rolling central hills of oak and linden, with Codru and Plaiul Fagului scientific reserves.' },
    { name: 'Dniester canyon', detail: 'Cliffs and gorges above the river between Soroca and Naslavcea, a long border with Ukraine.' },
    { name: 'Lower Prut', detail: 'Wetlands and lakes where the Prut meets the Danube, a bird refuge in the south-west.' },
    { name: 'Saharna and Țipova', detail: 'Waterfalls, limestone ridges and rock-cut monasteries in the Rezina area.' },
    { name: 'Toltre ridges', detail: 'Reef-like limestone ridges in the north, the remains of a Miocene sea, around Fălești and Ocnița.' },
    { name: 'Steppe plains', detail: 'The open Bălți and Bugeac steppes, now almost entirely under wheat and sunflower.' },
    { name: 'Vineyard hills', detail: 'Rows of vines around Purcari, Cricova and Cahul, with some of the largest wine cellars in the world.' },
  ],
  climateNormals: {
    city: 'Chișinău',
    period: '1991–2020',
    source: WIKI_CHISINAU,
    highC: [1.1, 3.4, 9.2, 16.4, 22.3, 26.1, 28.4, 28.3, 22.3, 15.5, 8.1, 2.7],
    lowC: [-4.2, -3.0, 0.7, 6.3, 11.8, 15.9, 17.9, 17.5, 12.5, 7.1, 2.1, -2.5],
    rainMm: [36, 31, 35, 39, 54, 65, 67, 49, 48, 47, 43, 41],
  },
};
