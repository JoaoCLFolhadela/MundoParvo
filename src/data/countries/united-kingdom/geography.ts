import type { Geography, Source } from '../../types';

const FACTBOOK: Source = {
  name: 'CIA World Factbook, United Kingdom (final edition, Jan 2026)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/uk.json',
};

const WIKI_EEZ: Source = {
  name: 'Wikipedia: Exclusive economic zone of the United Kingdom (Sea Around Us)',
  url: 'https://en.wikipedia.org/wiki/Exclusive_economic_zone_of_the_United_Kingdom',
};

const WIKI_SEVERN: Source = {
  name: 'Wikipedia: River Severn',
  url: 'https://en.wikipedia.org/wiki/River_Severn',
};

const WIKI_BEN_NEVIS: Source = {
  name: 'Wikipedia: Ben Nevis',
  url: 'https://en.wikipedia.org/wiki/Ben_Nevis',
};

const WIKI_HOLME_FEN: Source = {
  name: 'Wikipedia: Holme Fen',
  url: 'https://en.wikipedia.org/wiki/Holme_Fen',
};

const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Climate of the United Kingdom (Met Office data)',
  url: 'https://en.wikipedia.org/wiki/Climate_of_the_United_Kingdom',
};

const MET_2025: Source = {
  name: 'Met Office, 2025 is a double record breaker (Jan 2026)',
  url: 'https://www.metoffice.gov.uk/about-us/news-and-media/media-centre/weather-and-climate-news/2026/2025-is-double-record-breaker-uks-warmest-and-sunniest-year-on-record',
};

const MET_ENGLAND: Source = {
  name: 'Met Office, England climate series 1991–2020 (via Wikipedia)',
  url: 'https://en.wikipedia.org/wiki/Climate_of_the_United_Kingdom',
};

const WB_FOREST: Source = {
  name: 'World Bank, forest area (AG.LND.FRST.ZS)',
  url: 'https://data.worldbank.org/indicator/AG.LND.FRST.ZS?locations=GB',
};

const WB_PROTECTED: Source = {
  name: 'World Bank / UNEP-WCMC, terrestrial protected areas (ER.LND.PTLD.ZS)',
  url: 'https://data.worldbank.org/indicator/ER.LND.PTLD.ZS?locations=GB',
};

const WIKI_FORESTRY: Source = {
  name: 'Wikipedia: Forestry in the United Kingdom',
  url: 'https://en.wikipedia.org/wiki/Forestry_in_the_United_Kingdom',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'An archipelago off north-west Europe: Great Britain and the north-east of Ireland, with 12,000 km of coast and a single land border, on the island of Ireland.',
      stats: [
        {
          label: 'Total area',
          indicator: 'area',
          value: '243,610 km²',
          year: '2025',
          confidence: 'estimate',
          note: 'Land 241,930 km² and water 1,680 km². England covers 53%, Scotland 32%, Wales 9% and Northern Ireland 6%. Includes Rockall and the Shetland Islands.',
          source: FACTBOOK,
        },
        {
          label: 'Neighbours',
          value: '1 country',
          confidence: 'official',
          note: 'Only the Republic of Ireland, across the land border in Northern Ireland. By sea it faces France (35 km across the Channel, joined by the Channel Tunnel), Belgium, the Netherlands, Norway and Denmark.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '499 km',
          confidence: 'estimate',
          note: 'With Ireland, between Northern Ireland and the Republic. It is the UK’s only land border and the EU’s external frontier since Brexit, under the special Windsor Framework arrangements.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '12,429 km',
          confidence: 'estimate',
          note: 'Indented coast: nowhere in the UK is more than 125 km from tidal water. Measured lengths vary a lot with method.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone (EEZ)',
          value: '773,676 km²',
          confidence: 'estimate',
          note: 'The UK’s own waters in Europe, more than three times its land area. Counting the overseas territories and Crown dependencies, the UK’s EEZ is 6.8 million km², the fifth largest in the world.',
          source: WIKI_EEZ,
        },
        {
          label: 'Highest point',
          value: '1,345 m',
          confidence: 'estimate',
          note: 'Ben Nevis, in the Scottish Highlands: the highest mountain in the British Isles. Wales’s highest is Snowdon (1,085 m); England’s Scafell Pike (978 m).',
          source: WIKI_BEN_NEVIS,
        },
        {
          label: 'Lowest point',
          value: '−2.75 m',
          confidence: 'estimate',
          note: 'Holme Fen, Cambridgeshire, drained peat fen whose ground level has sunk since the 1850s. The Factbook gives the Fens at −4 m.',
          source: WIKI_HOLME_FEN,
        },
        {
          label: 'Longest river',
          value: 'Severn, 354 km',
          confidence: 'estimate',
          note: 'From the Welsh hills to the Bristol Channel. The Thames (346 km) is the longest river wholly in England.',
          source: WIKI_SEVERN,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Mild, wet and changeable: an oceanic climate warmed by the North Atlantic Current, wetter and cooler in the north and west, drier and warmer in the south-east. More than half the days are overcast.',
      stats: [
        {
          label: 'Köppen type',
          value: 'Cfb',
          confidence: 'estimate',
          note: 'Temperate oceanic: mild winters, cool summers, no dry season. The Scottish Highlands are cooler still.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Mean temperature',
          value: '10.1 °C',
          year: '2025',
          confidence: 'official',
          note: 'The UK’s warmest year in the record, 0.95 °C above the 1991–2020 average. Summer 2025 (17.2 °C) was the warmest on record, until summer 2026 beat it.',
          source: MET_2025,
        },
        {
          label: 'Rainfall',
          value: '1,041 mm',
          year: '2025',
          confidence: 'official',
          note: '90% of the 1991–2020 average. Also the sunniest year in the record: 1,648 hours, 118% of average.',
          source: MET_2025,
        },
        {
          label: 'Record high',
          value: '40.3 °C',
          year: '2022',
          confidence: 'official',
          note: 'Coningsby, Lincolnshire, 19 July 2022: the first time the UK passed 40 °C. Summer 2026 was the hottest on record, with June and May records broken, but the peak (38.1 °C) stayed below this.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record low',
          value: '−27.2 °C',
          year: '1982',
          confidence: 'estimate',
          note: 'Scotland: Braemar (1895 and 10 January 1982) and Altnaharra (30 December 1995) share the record.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Main hazard',
          value: 'Floods and storms',
          confidence: 'estimate',
          note: 'Winter windstorms and floods are the main natural hazards (CIA Factbook). Heatwaves and drought are growing as the climate warms.',
          source: FACTBOOK,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'Highland Britain lies in the north and west, lowland Britain in the south and east: a line from the River Exe to the Tees roughly divides them.',
      stats: [
        {
          label: 'Mean elevation',
          value: '162 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Scottish Highlands', detail: 'The UK’s highest ground: Ben Nevis, the Cairngorms and ancient glens, cut by the Great Glen fault.' },
        { name: 'Southern Uplands', detail: 'Rolling hills between the Scottish lowlands and the English border.' },
        { name: 'Pennines', detail: 'The "backbone of England": moorland ridge from the Peak District to the Scottish border.' },
        { name: 'Lake District', detail: 'England’s highest peaks (Scafell Pike) around deep glacial lakes.' },
        { name: 'Welsh mountains', detail: 'Snowdonia in the north and the Brecon Beacons in the south.' },
        { name: 'Fens and the south-east', detail: 'Flat, low farmland, the Thames basin and chalk downs of lowland England.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        {
          label: 'Forest cover',
          indicator: 'forest',
          value: '13.5%',
          year: '2024',
          confidence: 'official',
          note: 'Low by European standards (EU average about 39%); the forest fell below 5% of Britain in 1919 and has recovered by planting. The government plans 30,000 ha of new trees a year.',
          source: WB_FOREST,
        },
        {
          label: 'Commonest tree',
          value: 'Sitka spruce',
          confidence: 'estimate',
          note: 'A North American conifer planted widely for timber, mainly in Scotland. Conifers cover 51% of UK woodland (about 74% in Scotland, 26% in England). Oak and birch lead among native trees.',
          source: WIKI_FORESTRY,
        },
        {
          label: 'Agricultural land',
          value: '70.3%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable land 25%, permanent crops 0.2% and permanent pasture 45.2%: grazing for sheep and cattle dominates, especially in the uplands.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '28.4%',
          year: '2025',
          confidence: 'official',
          note: 'Share of land in terrestrial protected areas (national parks, Areas of Outstanding Natural Beauty, SSSIs and others), as reported to the World Database on Protected Areas.',
          source: WB_PROTECTED,
        },
      ],
      items: [
        { name: 'Oil & gas', detail: 'The North Sea fields made the UK a net energy exporter from the 1970s; output is now in long decline.' },
        { name: 'Wind', detail: 'Offshore wind farms off the English east coast and Scotland make the UK one of the biggest wind producers; wind was the second source of power in 2024.' },
        { name: 'Coal', detail: 'Once the engine of industry, with the last deep mine closed in 2015 and the last coal power plant in 2024.' },
        { name: 'Chalk, limestone & aggregates', detail: 'Quarried across England and Wales for cement and construction.' },
        { name: 'China clay & tin', detail: 'Cornwall and Devon: Cornish tin mining began in the Bronze Age and ended in 1998; china clay is still worked.' },
        { name: 'Timber & farmland', detail: 'Conifer plantations and 70% farmland; arable land on the dry east, pasture in the wet west.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Scottish Highlands', detail: 'Glens, lochs and the Cairngorms, Britain’s largest national park.' },
    { name: 'Lake District', detail: 'Glacial lakes and fells in Cumbria; UNESCO World Heritage cultural landscape.' },
    { name: 'Snowdonia', detail: 'Rugged mountains of north Wales around Yr Wyddfa (Snowdon).' },
    { name: 'Jurassic Coast', detail: 'A 155 km stretch of Dorset and Devon cliffs that records 185 million years of rock; UNESCO natural site.' },
    { name: 'Giant’s Causeway', detail: 'About 40,000 basalt columns on the Antrim coast of Northern Ireland.' },
    { name: 'Peak District', detail: 'Britain’s first national park (1951), gritstone edges and limestone dales.' },
    { name: 'Cotswolds', detail: 'Honey-coloured limestone villages and rolling wolds in south-west England.' },
    { name: 'Flow Country', detail: 'Vast blanket bogs of Caithness and Sutherland, a UNESCO site since 2024.' },
  ],
  climateNormals: {
    city: 'England',
    period: '1991–2020',
    source: MET_ENGLAND,
    highC: [7.2, 7.8, 10.1, 13.1, 16.2, 19.1, 21.7, 21.1, 18.1, 14.1, 10.2, 7.6],
    lowC: [1.5, 1.2, 2.7, 4.3, 7.0, 9.8, 11.9, 11.8, 9.7, 7.0, 4.0, 1.9],
    rainMm: [75.7, 66.1, 59.5, 58.8, 54.5, 75.1, 62.2, 65.1, 63.5, 78.7, 84.7, 86.9],
  },
};
