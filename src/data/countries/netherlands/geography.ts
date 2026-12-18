import type { Geography, Source } from '../../types';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026), Netherlands',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/nl.json',
};

const WIKI_EEZ: Source = {
  name: 'Wikipedia: Exclusive economic zone, list by area (Sea Around Us data)',
  url: 'https://en.wikipedia.org/wiki/Exclusive_economic_zone',
};

const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Climate of the Netherlands (KNMI normals 1991–2020, De Bilt; national records)',
  url: 'https://en.wikipedia.org/wiki/Climate_of_the_Netherlands',
};

const WIKI_MOUNTAINS: Source = {
  name: 'Wikipedia: Vaalserberg; Mount Scenery',
  url: 'https://en.wikipedia.org/wiki/Vaalserberg',
};

const KOPPEN: Source = {
  name: 'Climate-Data.org, Netherlands',
  url: 'https://en.climate-data.org/europe/the-netherlands-17/',
};

const KNMI_NORMALS: Source = {
  name: 'KNMI climate normals 1991–2020, De Bilt, via Wikipedia',
  url: 'https://en.wikipedia.org/wiki/Climate_of_the_Netherlands',
};

const EUROSTAT_PROTECTED: Source = {
  name: 'Eurostat, protected areas (env_bio4), 2024',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/env_bio4/default/table',
};

const PROBOS: Source = {
  name: 'Probos, Dutch forest statistics (not re-checked; see note)',
  url: 'https://www.probos.nl',
};

const FLOOD_1953: Source = {
  name: 'Delta Works: the 1953 North Sea flood and the Delta Plan',
  url: 'https://www.deltaworks.org/about-the-delta-works/history',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'A low delta on the North Sea where the Rhine, Meuse and Scheldt meet: about a quarter of the land lies below sea level, and much of it was won from water as polders. Figures are for the European Netherlands; the Caribbean islands of Bonaire, Sint Eustatius and Saba belong to it too.',
      stats: [
        {
          label: 'Total area',
          indicator: 'area',
          value: '41,543 km²',
          year: '2025',
          confidence: 'estimate',
          note: 'Land 33,893 km² and inland and coastal water 7,650 km² (Factbook). Excludes the Caribbean Netherlands and the other countries of the Kingdom.',
          source: FACTBOOK,
        },
        {
          label: 'Neighbours',
          value: '2 countries',
          confidence: 'official',
          note: 'Belgium (south) and Germany (east) on land; the North Sea to the west and north, with the United Kingdom across it.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '1,053 km',
          confidence: 'estimate',
          note: 'Germany 575 km and Belgium 478 km.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '451 km',
          confidence: 'estimate',
          note: 'North Sea and Wadden Sea mainland coast. Measured length varies a lot with method, as with the islands and Delta estuaries.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone (EEZ)',
          value: '64,292 km²',
          confidence: 'estimate',
          note: 'The Dutch part of the North Sea beyond the 12-nautical-mile territorial sea, from the Sea Around Us list; larger than the country itself. Caribbean zones are not counted.',
          source: WIKI_EEZ,
        },
        {
          label: 'Highest point',
          value: '323 m',
          confidence: 'estimate',
          note: 'Vaalserberg (322.7 m) in the south-east of Limburg, where the borders of Belgium, Germany and the Netherlands meet. Higher is Mount Scenery on Saba in the Caribbean, 887 m (the Factbook gives 862 m).',
          source: WIKI_MOUNTAINS,
        },
        {
          label: 'Lowest point',
          value: '−7 m',
          confidence: 'estimate',
          note: 'Zuidplaspolder near Gouda, a drained lake bed in South Holland.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Rhine, 1,233 km',
          confidence: 'estimate',
          note: 'Total length, from the Swiss Alps to the North Sea; the Dutch stretch splits into the Waal, Lek, IJssel and others. The Meuse (Maas) runs through the south and east, the Scheldt through Zeeland.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Temperate and oceanic: mild winters, cool summers, rain all year and plenty of wind. The North Sea keeps extremes in check, though the 2019 heat wave broke the national record.',
      stats: [
        {
          label: 'Köppen type',
          value: 'Cfb',
          confidence: 'estimate',
          note: 'Marine west-coast (oceanic) climate throughout.',
          source: KOPPEN,
        },
        {
          label: 'Mean temperature',
          value: '10.5 °C',
          year: '1991–2020',
          confidence: 'official',
          note: 'Daily mean at De Bilt, the reference station; the average high is 14.5 °C and the average low 6.0 °C.',
          source: KNMI_NORMALS,
        },
        {
          label: 'Rainfall',
          value: '855 mm',
          year: '1991–2020',
          confidence: 'official',
          note: 'Yearly total at De Bilt, spread through the year with slightly more in autumn and winter.',
          source: KNMI_NORMALS,
        },
        {
          label: 'Record high',
          value: '40.7 °C',
          year: '2019',
          confidence: 'official',
          note: 'Gilze-Rijen (North Brabant), 25 July 2019.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record low',
          value: '−27.4 °C',
          year: '1942',
          confidence: 'official',
          note: 'Winterswijk (Gelderland), 27 January 1942.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Main hazard',
          value: 'Floods',
          year: '1953',
          confidence: 'official',
          note: 'The North Sea flood of 31 January 1953 killed 1,836 people in Zeeland and South Holland and led to the Delta Works. Sea-level rise and river floods (Limburg, July 2021) remain the main risks.',
          source: FLOOD_1953,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Flat almost everywhere: coastal dunes, river clay and reclaimed polders in the west and north, sandy ridges in the centre and east, and the only real hills in the far south.',
      stats: [
        {
          label: 'Mean elevation',
          value: '30 m',
          confidence: 'estimate',
          note: 'Only about half the land is more than 1 m above sea level.',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'North Sea dunes', detail: 'A coastal dune belt from Zeeland to the Wadden islands, the first line of sea defence.' },
        { name: 'Polders', detail: 'Land drained from lakes, bays and seas, such as Flevoland, reclaimed from the IJsselmeer in the 1950s–60s.' },
        { name: 'Rhine–Meuse delta', detail: 'Wide river branches, dikes and clay lowland across the middle of the country.' },
        { name: 'Veluwe', detail: 'The largest ice-age push-moraine ridge, a heath and forest plateau around 100 m high.' },
        { name: 'Peat lowlands', detail: 'The Green Heart between the four big cities, where drained peat is sinking.' },
        { name: 'South Limburg hills', detail: 'Loess plateau with the Vaalserberg and the Meuse valley, the Netherlands’ only hill country.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        {
          label: 'Forest cover',
          indicator: 'forest',
          value: '10.9%',
          year: '2023',
          confidence: 'estimate',
          note: 'One of the lowest in Europe; most woods are on the sandy soils of the Veluwe and the south-east.',
          source: FACTBOOK,
        },
        {
          label: 'Commonest tree',
          value: 'Scots pine',
          confidence: 'estimate',
          note: 'Pine plantations on the sandy soils were planted in the 19th and 20th centuries and still cover the largest forest area, followed by oak and beech. Not checked against the most recent national forest inventory.',
          source: PROBOS,
        },
        {
          label: 'Agricultural land',
          value: '53.5%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 30%, permanent pasture 22.5% and permanent crops 1.1%. Most of the rest is built-up land, water and nature; the Netherlands is the world’s second-largest farm exporter.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '26.5%',
          year: '2024',
          confidence: 'official',
          note: 'Share of land under Natura 2000 or national protection, counted once. At sea the protected share is 31.6% (2023).',
          source: EUROSTAT_PROTECTED,
        },
      ],
      items: [
        { name: 'Natural gas', detail: 'The giant Groningen field, found in 1959, once supplied much of Europe; its quake damage ended production, and it was closed permanently in 2024.' },
        { name: 'Wind', detail: 'Wind gave 27.4% of electricity in 2024, with offshore farms in the North Sea.' },
        { name: 'Salt', detail: 'Thick Zechstein salt in the north-east and the Twente region, mined by brine.' },
        { name: 'Sand & gravel', detail: 'Dredged from rivers and the sea for building and for raising land, along with clay and limestone in the south.' },
        { name: 'Peat', detail: 'Cut for fuel in the Middle Ages; the drained peat soils now cause the land to sink.' },
        { name: 'Fertile soil', detail: 'River clay and polders make an intensive farm sector for dairy, vegetables, flowers and bulbs.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Wadden Sea', detail: 'Tidal mudflats and sandbars between the mainland and the Frisian islands; UNESCO World Heritage shared with Germany and Denmark.' },
    { name: 'Bulb fields', detail: 'Tulip, hyacinth and daffodil fields between Haarlem and Leiden each April, around Keukenhof.' },
    { name: 'Veluwe', detail: 'Heath, drift sand and forest at De Hoge Veluwe, home to red deer and wild boar.' },
    { name: 'Delta Works', detail: 'Storm-surge barriers and dams across the Zeeland estuaries, finished in 1986 with the Oosterschelde barrier.' },
    { name: 'Biesbosch', detail: 'A freshwater tidal wetland of creeks and willow woods in the Rhine–Meuse delta, formed by a flood in 1421.' },
    { name: 'Kinderdijk polders', detail: 'Nineteen windmills along a polder channel, a symbol of water management.' },
    { name: 'Dune coast', detail: 'The broad white beaches and dunes of Zandvoort, Kennemerland and Texel.' },
    { name: 'South Limburg', detail: 'Rolling hills, orchards and sunken lanes around the Geul valley and Vaalserberg.' },
  ],
  climateNormals: {
    city: 'De Bilt',
    period: '1991–2020',
    source: KNMI_NORMALS,
    highC: [6.1, 7.0, 10.5, 14.8, 18.3, 20.9, 23.1, 22.9, 19.5, 14.8, 9.9, 6.7],
    lowC: [0.9, 0.7, 2.4, 4.5, 8.0, 10.8, 13.0, 12.5, 10.0, 7.1, 3.9, 1.6],
    rainMm: [70.8, 63.1, 57.8, 41.6, 59.3, 70.5, 85.2, 83.6, 77.9, 81.1, 80.0, 83.8],
  },
};
