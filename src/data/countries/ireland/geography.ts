import type { Geography, Source } from '../../types';

const FACTBOOK: Source = {
  name: 'CIA World Factbook, Ireland (final edition, Jan 2026)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/ei.json',
};
const WB_AREA: Source = {
  name: 'World Bank (AG.SRF.TOTL.K2)',
  url: 'https://data.worldbank.org/indicator/AG.SRF.TOTL.K2?locations=IE',
};
const WB_FOREST: Source = {
  name: 'World Bank (AG.LND.FRST.ZS)',
  url: 'https://data.worldbank.org/indicator/AG.LND.FRST.ZS?locations=IE',
};
const WIKI_CLIMATE: Source = {
  name: 'Wikipedia: Climate of Ireland (Met Éireann records)',
  url: 'https://en.wikipedia.org/wiki/Climate_of_Ireland',
};
const WIKI_SHANNON: Source = {
  name: 'Wikipedia: River Shannon',
  url: 'https://en.wikipedia.org/wiki/River_Shannon',
};
const WIKI_CARRA: Source = {
  name: 'Wikipedia: Carrauntoohil (Ordnance Survey Ireland height)',
  url: 'https://en.wikipedia.org/wiki/Carrauntoohil',
};
const WIKI_FORESTRY: Source = {
  name: 'Wikipedia: Forestry in Ireland (National Forest Inventory 2022)',
  url: 'https://en.wikipedia.org/wiki/Forestry_in_Ireland',
};
const METEIREANN_2025: Source = {
  name: 'Met Éireann climate statement 2025, via Agriland (Jan 2026)',
  url: 'https://www.agriland.ie/farming-news/2025-was-second-warmest-year-on-record-for-ireland-met-eireann/',
};
const WIKI_EEZ: Source = {
  name: 'Wikipedia: Republic of Ireland',
  url: 'https://en.wikipedia.org/wiki/Republic_of_Ireland',
};
const DUBLIN_9120: Source = {
  name: 'Met Éireann 1991–2020 normals, Merrion Square, Dublin, via Wikipedia: Dublin',
  url: 'https://en.wikipedia.org/wiki/Dublin',
};
const NPWS: Source = {
  name: 'NPWS, Natura 2000 network in Ireland',
  url: 'https://www.npws.ie/protected-sites',
};

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro:
        'An island on the Atlantic edge of Europe: the Republic covers five-sixths of it, with a ring of coastal hills around a flat, boggy, lake-dotted middle.',
      stats: [
        {
          label: 'Total area',
          indicator: 'area',
          value: '70,280 km²',
          year: '2024',
          confidence: 'official',
          note: 'Including inland waters (1,390 km² in the Factbook). Northern Ireland, part of the United Kingdom, takes the rest of the island.',
          source: WB_AREA,
        },
        {
          label: 'Neighbours',
          value: '1 country',
          confidence: 'official',
          note: 'The United Kingdom, across the land border with Northern Ireland. Great Britain lies across the Irish Sea, and France is the nearest EU neighbour by sea.',
          source: FACTBOOK,
        },
        {
          label: 'Land border',
          value: '499 km',
          confidence: 'estimate',
          note: 'With Northern Ireland, open since 1998 with no checks. The Factbook also prints 490 km as the total, so measured lengths differ by source.',
          source: FACTBOOK,
        },
        {
          label: 'Coastline',
          value: '1,448 km',
          confidence: 'estimate',
          note: 'Factbook figure. Measured lengths vary a lot with method: detailed surveys that follow every inlet give several times more.',
          source: FACTBOOK,
        },
        {
          label: 'Sea zone (EEZ)',
          value: '410,310 km²',
          confidence: 'estimate',
          note: 'Exclusive economic zone, about six times the land area. Ireland’s wider maritime area, with its continental-shelf claims, is far larger; figure not re-checked against an official source.',
          source: WIKI_EEZ,
        },
        {
          label: 'Highest point',
          value: '1,039 m',
          confidence: 'official',
          note: 'Carrauntoohil, Macgillycuddy’s Reeks, Kerry, 1,038.6 m in Ordnance Survey Ireland data (the Factbook says 1,041 m).',
          source: WIKI_CARRA,
        },
        {
          label: 'Lowest point',
          value: '0 m',
          confidence: 'estimate',
          note: 'The Atlantic Ocean. Some inland bogs and polders lie slightly below sea level.',
          source: FACTBOOK,
        },
        {
          label: 'Longest river',
          value: 'Shannon, 360 km',
          confidence: 'estimate',
          note: 'The longest river in Ireland and the British Isles, 360.5 km from its source at the Shannon Pot in Cavan to the Atlantic at Limerick; older sources say 390 km.',
          source: WIKI_SHANNON,
        },
      ],
    },
    {
      title: 'Climate',
      intro:
        'Temperate and maritime: mild, damp and changeable, warmed by the North Atlantic Current. Few extremes, but much cloud, wind and rain, heaviest in the west.',
      stats: [
        {
          label: 'Köppen type',
          value: 'Cfb',
          confidence: 'estimate',
          note: 'Oceanic: cool summers, mild winters, rain all year. Mean daily temperatures run 4–7 °C in January and 14–16 °C in July.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Mean temperature',
          value: '11.14 °C',
          year: '2025',
          confidence: 'official',
          note: 'National mean, 1.59 °C above 1961–1990; second warmest year since 1900 after 2023 (11.21 °C). Spring and summer were the warmest on record.',
          source: METEIREANN_2025,
        },
        {
          label: 'Rainfall',
          value: '1,339 mm',
          year: '2025',
          confidence: 'official',
          note: 'Average over the Met Éireann stations (1,338.7 mm), provisionally the 15th wettest year since 1941. Wexford had its second wettest year on record.',
          source: METEIREANN_2025,
        },
        {
          label: 'Record high',
          value: '33.3 °C',
          year: '1887',
          confidence: 'estimate',
          note: 'Kilkenny Castle, 26 June 1887. A 2023 study questions the accuracy of that reading. Highest in recent years: 32.2 °C at Connemara National Park on 13 July 2025.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Record low',
          value: '−19.1 °C',
          year: '1881',
          confidence: 'estimate',
          note: 'Markree Castle, Sligo, 16 January 1881.',
          source: WIKI_CLIMATE,
        },
        {
          label: 'Main hazard',
          value: 'Storms & floods',
          year: '2025',
          confidence: 'official',
          note: 'Storm Éowyn on 24 January 2025 gave a gust of 184 km/h at Mace Head, Galway, the highest on Ireland’s digital record, and cut power to hundreds of thousands. Heavy rain floods rivers and towns such as Cork and Galway.',
          source: METEIREANN_2025,
        },
      ],
    },
    {
      title: 'Terrain',
      intro:
        'A shallow bowl: a low, bog-and-lake central plain ringed by coastal mountains, with sea cliffs and long peninsulas along the Atlantic coast.',
      stats: [
        {
          label: 'Mean elevation',
          value: '118 m',
          confidence: 'estimate',
          source: FACTBOOK,
        },
      ],
      items: [
        { name: 'Central Plain', detail: 'Low limestone lowland of farms, bogs, lakes and the Shannon; the heart of the island.' },
        { name: 'Macgillycuddy’s Reeks', detail: 'Highest range, in Kerry, topped by Carrauntoohil at 1,039 m.' },
        { name: 'Wicklow Mountains', detail: 'Granite uplands south of Dublin: Glendalough, Lough Tay and the largest national park.' },
        { name: 'Twelve Bens & Connemara', detail: 'Quartzite peaks above lakes and blanket bog in the west of Galway.' },
        { name: 'Atlantic peninsulas', detail: 'Long fingers of rock in Kerry and Cork, Dingle and Beara among them, ending in sea cliffs.' },
        { name: 'The Burren', detail: 'A bare grey karst plateau of limestone pavement, caves and rare flowers in Clare.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        {
          label: 'Forest cover',
          indicator: 'forest',
          value: '12.0%',
          year: '2024',
          confidence: 'official',
          note: 'About 808,848 ha in the National Forest Inventory 2022; it was 80% forest before human settlement. Among the lowest in the EU, but rising with state planting.',
          source: WB_FOREST,
        },
        {
          label: 'Commonest tree',
          value: 'Sitka spruce',
          year: '2022',
          confidence: 'estimate',
          note: 'A North American conifer planted for timber, mostly in state-owned Coillte forests; it makes about half of all forest by area. Native woodland (oak, birch, ash) is a small share.',
          source: WIKI_FORESTRY,
        },
        {
          label: 'Agricultural land',
          value: '60.8%',
          year: '2023',
          confidence: 'estimate',
          note: 'Arable 6.4%; permanent pasture 54.4%. Grass feeds the dairy and beef herds.',
          source: FACTBOOK,
        },
        {
          label: 'Protected land',
          value: '13.7%',
          year: '2024',
          confidence: 'estimate',
          note: 'Land under Natura 2000 (special areas of conservation and special protection areas), counted once; share quoted from memory of NPWS data and not re-checked. Ireland has six national parks.',
          source: NPWS,
        },
      ],
      items: [
        { name: 'Peat', detail: 'Bogs were cut for fuel and power for a century; Bord na Móna ended peat for electricity in 2020.' },
        { name: 'Natural gas', detail: 'Corrib field off Mayo supplies much of the country’s own gas; Kinsale Head is exhausted.' },
        { name: 'Zinc & lead', detail: 'Tara Mines at Navan is among Europe’s largest zinc mines.' },
        { name: 'Wind', detail: 'The Atlantic gives some of Europe’s best wind; it made 37% of electricity in 2024.' },
        { name: 'Grass', detail: 'Mild, wet weather grows grass most of the year, the basis of dairy, beef and exports of butter and cheese.' },
        { name: 'Fish & shellfish', detail: 'Atlantic waters yield mackerel, prawns (Dublin Bay), salmon and oysters.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Cliffs of Moher', detail: '8 km of sea cliffs up to 214 m in Clare, in the UNESCO-listed Burren and Cliffs of Moher Geopark.' },
    { name: 'The Burren', detail: 'Moon-like limestone pavement where Arctic and Mediterranean flowers grow side by side.' },
    { name: 'Wild Atlantic Way', detail: 'A 2,500 km coastal route from Donegal to Cork past cliffs, beaches and islands.' },
    { name: 'Connemara', detail: 'Boglands, lakes, mountains and white-sand beaches in west Galway.' },
    { name: 'Ring of Kerry & Dingle', detail: 'Peninsulas of mountains, lakes and wild coast in the south-west, with Killarney National Park.' },
    { name: 'Skellig Islands', detail: 'Two sea stacks off Kerry, one with a 7th-century monastery; also a gannet and puffin colony.' },
    { name: 'Wicklow Mountains', detail: 'Heather uplands and the monastic valley of Glendalough, an hour from Dublin.' },
    { name: 'River Shannon', detail: 'The longest river, spreading into loughs Derg and Ree and through peaceful midlands.' },
  ],
  climateNormals: {
    city: 'Dublin',
    period: '1991–2020',
    source: DUBLIN_9120,
    highC: [8.8, 9.1, 10.7, 12.6, 15.4, 18.1, 20.1, 19.6, 17.4, 14.2, 11.1, 9.2],
    lowC: [4.1, 4.2, 5.1, 6.6, 9.1, 11.7, 13.5, 13.3, 11.3, 8.9, 6.1, 4.4],
    rainMm: [61.2, 49.0, 50.0, 48.5, 53.6, 60.4, 57.9, 64.1, 60.6, 75.0, 80.6, 65.5],
  },
};
