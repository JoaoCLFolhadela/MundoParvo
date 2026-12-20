import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Latvia',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/lg.json',
};
const WIKI_GEO: Source = {
  name: 'Wikipedia: Geography of Latvia',
  url: 'https://en.wikipedia.org/wiki/Geography_of_Latvia',
};
const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Climate of Latvia (Riga, 1991–2020 normals)',
  url: 'https://en.wikipedia.org/wiki/Climate_of_Latvia',
};
const MARINE_REGIONS: Source = {
  name: 'Marine Regions, Exclusive Economic Zones v11 (CC BY 4.0)',
  url: 'https://www.marineregions.org/',
};
const LSM_RECORD: Source = {
  name: 'LSM (Latvian public media): Latvia on an all-time high (4 Aug 2014)',
  url: 'https://eng.lsm.lv/article/weather/weather/latvia-on-an-all-time-high.a93560/',
};
const LVGMC: Source = {
  name: 'Latvian Environment, Geology and Meteorology Centre (LVĢMC), climate pages; figure not re-checked against the primary table',
  url: 'https://videscentrs.lvgmc.lv/',
};
const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};
const WIKI_FORESTRY: Source = {
  name: 'Wikipedia: Forestry in Latvia (national forest inventory shares)',
  url: 'https://en.wikipedia.org/wiki/Forestry_in_Latvia',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'The middle Baltic state: a low, wet, forested plain on the eastern Baltic coast, cut by the Daugava and Gauja and open to the Gulf of Riga.',
      stats: [
        { ...shared['Area'], note: 'World Bank figure; the Factbook gives 64,589 km² (62,249 km² of land and 2,340 km² of water).' },
        {
          label: 'Neighbours',
          value: '4 countries',
          confidence: 'official',
          note: 'Lithuania (544 km), Estonia (333 km), Russia (332 km) and Belarus (161 km). Lithuania and Estonia are in the EU; the Russian and Belarusian borders are the EU’s and NATO’s eastern frontier.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '1,370 km',
          confidence: 'estimate',
          note: 'Factbook total for the four neighbours. The Russian and Belarusian sections are being fortified under the Baltic Defence Line plan announced in 2023.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '498 km',
          confidence: 'estimate',
          note: 'Sandy beaches and dunes on the open Baltic and the Gulf of Riga, with the ports of Riga, Ventspils and Liepāja and the resort of Jūrmala.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone',
          value: '28,200 km²',
          confidence: 'official',
          note: 'Exclusive Economic Zone in the Baltic Sea and Gulf of Riga, shared by agreed lines with Estonia, Lithuania, Sweden and Russia.',
          source: MARINE_REGIONS,
        },
        {
          label: 'Highest point',
          value: '312 m',
          confidence: 'estimate',
          note: 'Gaiziņkalns in the Vidzeme Upland, east of Riga. Latvia has no mountains.',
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
          value: 'Daugava, 1,020 km',
          confidence: 'estimate',
          note: 'Total length from the Valdai Hills in Russia through Belarus to the Gulf of Riga; 352 km run through Latvia. The Gauja (452 km) is the longest river entirely inside Latvia.',
          source: WIKI_GEO,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Between maritime and continental: cool, damp summers, snowy winters and short springs. The sea softens the west coast; the east is colder.',
      stats: [
        {
          label: 'Type',
          value: 'Humid continental',
          confidence: 'estimate',
          note: 'Köppen Dfb over most of the country, a transition between oceanic and continental; the coast is milder and wetter.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Mean temperature',
          value: '8.0 °C',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Daily mean at Riga. January averages about −2.3 °C and July about 19 °C.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Rainfall',
          value: '675 mm',
          year: '1991–2020',
          confidence: 'estimate',
          note: 'Yearly average at Riga, with a wet summer and autumn; the uplands get more. The article text gives 633 mm for an earlier period.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record high',
          value: '37.8 °C',
          year: '2014',
          confidence: 'official',
          note: 'Ventspils, 4 August 2014, a day after the previous record of 36.9 °C at the same station.',
          source: LSM_RECORD,
        },
        {
          label: 'Record low',
          value: '−43.2 °C',
          year: '1956',
          confidence: 'estimate',
          note: 'Daugavpils, 8 February 1956, as widely quoted for the national record. We could not re-check the primary table, hence the estimate.',
          source: LVGMC,
        },
        {
          label: 'Main hazard',
          value: 'Floods & storms',
          confidence: 'estimate',
          note: 'Spring ice-jam floods on the Daugava and Lielupe, and Baltic storm surges: the storm of January 2005 flooded parts of Riga and Jūrmala. The Factbook also notes that wet farmland needs drainage.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'A glacial plain of moraine hills, lowlands and lakes; no height reaches 320 m.',
      stats: [
        {
          label: 'Mean elevation',
          value: '87 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Coastal lowland', detail: 'A strip of dunes, beaches and wet meadows along the Baltic and the Gulf of Riga.' },
        { name: 'Zemgale plain', detail: 'Flat, fertile farmland south of Riga along the Lielupe, the country’s breadbasket.' },
        { name: 'Kurzeme Upland', detail: 'Low hills and forests in the west, behind the Baltic coast and the Venta valley, with the Ventas Rumba waterfall at Kuldīga.' },
        { name: 'Vidzeme Upland', detail: 'Rolling moraine hills in the north-east with the highest point, Gaiziņkalns, and the Gauja valley.' },
        { name: 'Latgale Upland', detail: 'Hills and thousands of lakes in the south-east, the poorest and most Slavic-speaking region.' },
        { name: 'Daugava valley', detail: 'A broad river valley crossing the country from the south-east to Riga, with the power-station reservoirs.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'], note: 'About 3.4 million hectares of forest, among the highest shares in the EU after Finland and Sweden. Roughly half is state or municipal land.' },
        {
          label: 'Commonest tree',
          value: 'Scots pine',
          year: '2020',
          confidence: 'estimate',
          note: 'Pine covers about a third of the forest area, ahead of birch and Norway spruce. The ranking comes from the national forest inventory as summarised on Wikipedia; not checked against the primary table.',
          source: WIKI_FORESTRY,
        },
        {
          label: 'Agricultural land',
          value: '31.7%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 21.9%, permanent pasture 9.7%, permanent crops 0.2%. About 85% of farmland is drained.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '18.7%',
          year: '2024',
          confidence: 'official',
          note: '12,097 km² of land under Natura 2000 or national protection, counted once.',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Timber', detail: 'Forests supply sawmills, pellets and paper; sawn wood is among the top exports.' },
        { name: 'Peat', detail: 'Bogs cover about a tenth of the country; peat is dug for fuel and garden compost.' },
        { name: 'Limestone & dolomite', detail: 'Quarried for cement, lime and building stone, mostly in Zemgale and Vidzeme.' },
        { name: 'Amber', detail: 'Baltic amber washes up on the beaches between Liepāja and Ventspils after storms.' },
        { name: 'Hydropower', detail: 'Three big stations on the Daugava make half the electricity.' },
        { name: 'Farmland', detail: 'Wheat, rapeseed, potatoes and dairy on the Zemgale plain.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Baltic coast', detail: 'Pale sandy beaches and pine-clad dunes from Liepāja to Saulkrasti, plus the cliffs of Vidzeme at Veczemju Klintis.' },
    { name: 'Gauja National Park', detail: 'The oldest national park (1973): a sandstone river valley with caves, castles and the towns of Sigulda and Cēsis.' },
    { name: 'Kemeri National Park', detail: 'Bogs, boardwalks and sulphur springs west of Riga, once a spa resort.' },
    { name: 'Slītere', detail: 'A national park at Cape Kolka, where the Gulf of Riga meets the open Baltic.' },
    { name: 'Ventas Rumba', detail: 'At Kuldīga: the widest waterfall in Europe, 249 m across, but only about 2 m high.' },
    { name: 'Latgale lakes', detail: 'The south-east holds hundreds of lakes; Rāzna National Park protects Lake Rāzna, one of the largest.' },
    { name: 'Lubāns wetland', detail: 'Around Lake Lubāns, Latvia’s largest lake: a wet meadow and bird reserve in the east.' },
    { name: 'Gulf of Riga', detail: 'A shallow, low-salt bay where Kolka, Jūrmala and the Estonian island of Saaremaa face each other.' },
  ],
  climateNormals: {
    city: 'Riga',
    period: '1991–2020',
    source: WIKI_CLIMATE,
    highC: [-0.1, 0.3, 4.8, 11.9, 17.8, 21.3, 23.8, 22.7, 17.3, 10.5, 4.8, 1.4],
    lowC: [-4.5, -4.6, -1.7, 2.9, 8.2, 12.4, 14.9, 14.1, 9.8, 4.9, 1.1, -2.4],
    rainMm: [46.5, 40.1, 34.1, 35.0, 47.5, 65.0, 79.5, 77.9, 67.1, 75.6, 56.3, 50.2],
  },
};
