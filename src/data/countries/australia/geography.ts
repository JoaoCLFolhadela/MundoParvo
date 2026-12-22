import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FACTBOOK: Source = { name: 'CIA World Factbook: Australia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/as.json' };
const BOM: Source = { name: 'Bureau of Meteorology, climate statements (1961–1990 average)', url: 'http://www.bom.gov.au/climate/' };
const EXTREMES: Source = { name: 'Wikipedia: List of extreme temperatures in Australia', url: 'https://en.wikipedia.org/wiki/List_of_extreme_temperatures_in_Australia' };
const SYDNEY: Source = { name: 'Wikipedia: Climate of Sydney (Observatory Hill, 1991–2020)', url: 'https://en.wikipedia.org/wiki/Climate_of_Sydney' };
const SOFR: Source = { name: 'ABARES, Australia’s State of the Forests Report', url: 'https://www.agriculture.gov.au/abares/forestsaustralia/sofr' };

export const geography: Geography = {
  sections: [
    {
      title: 'Territory',
      intro: 'The only country that covers a whole continent: six states, two mainland territories and several island territories between the Indian and Pacific oceans.',
      stats: [
        { ...shared['Area'], note: 'The sixth largest country in the world. Includes outlying islands such as Lord Howe and Macquarie.' },
        { label: 'Neighbours', value: 'None by land', confidence: 'official', note: 'Its closest neighbours across the sea are Papua New Guinea, Indonesia, Timor-Leste, the Solomon Islands, New Caledonia and New Zealand.', source: FACTBOOK },
        { label: 'Land border', value: 'None', confidence: 'official', note: 'The largest country with no land border.', source: FACTBOOK },
        { label: 'Coastline', value: '25,760 km', confidence: 'estimate', note: 'CIA figure. Coastline lengths depend heavily on how finely they are measured; Australian mapping agencies give much longer totals.', source: FACTBOOK },
        { label: 'Sea zone', value: '9.00M km²', confidence: 'computed', note: 'Waters up to 200 nautical miles from the coast and islands, one of the largest sea zones in the world.', source: { name: 'Marine Regions, Maritime Boundaries (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
        { label: 'Highest point', value: '2,228 m', confidence: 'official', note: 'Mount Kosciuszko in the Snowy Mountains, the highest on the mainland. Mawson Peak on remote Heard Island is higher, at about 2,745 m.', source: FACTBOOK },
        { label: 'Lowest point', value: '−15 m', confidence: 'official', note: 'Kati Thanda–Lake Eyre in South Australia, a salt lake that is usually dry.', source: FACTBOOK },
        { label: 'Longest river', value: 'Murray, 2,508 km', confidence: 'official', note: 'Rises in the Australian Alps and reaches the sea in South Australia. With its tributary the Darling it drains much of the south-east.', source: FACTBOOK },
      ],
    },
    {
      title: 'Climate',
      intro: 'The driest inhabited continent. Hot desert and dry plains fill the middle, the north has a wet and a dry season, and the populated south and east are milder.',
      stats: [
        { label: 'Type', value: 'Desert, Semi-arid, Subtropical', confidence: 'estimate', note: 'Köppen BW and BS across the interior, Cfa on the east coast; also tropical savanna in the north, Mediterranean in the south-west and oceanic in Tasmania and Victoria.', source: FACTBOOK },
        { label: 'Mean temperature', value: '21.8 °C', year: '1961–1990', confidence: 'estimate', note: 'National average used by the Bureau of Meteorology as its baseline. Recent years have run well above it.', source: BOM },
        { label: 'Rainfall', value: '534 mm', year: '2022', confidence: 'official', note: 'Long-term average over the whole country. The interior gets far less, the tropical north and Tasmania’s west far more.', source: { name: 'World Bank / FAO: average precipitation in depth', url: 'https://data.worldbank.org/indicator/AG.LND.PRCP.MM' } },
        { label: 'Record high', value: '50.7 °C', year: '2022', confidence: 'official', note: 'Onslow, Western Australia, 13 January 2022, equalling Oodnadatta, South Australia, 2 January 1960.', source: EXTREMES },
        { label: 'Record low', value: '−23.0 °C', year: '1994', confidence: 'official', note: 'Charlotte Pass, New South Wales, in the Snowy Mountains, 29 June 1994.', source: EXTREMES },
        { label: 'Main hazard', value: 'Bushfires', confidence: 'estimate', note: 'Together with drought, floods and coastal cyclones. The 2019–20 “Black Summer” fires burned millions of hectares.', source: FACTBOOK },
      ],
    },
    {
      title: 'Terrain',
      intro: 'Mostly low, flat and very old land, with one long mountain chain down the east.',
      stats: [{ label: 'Mean elevation', value: '330 m', confidence: 'estimate', note: 'The lowest and flattest of the inhabited continents.', source: FACTBOOK }],
      items: [
        { name: 'Western Plateau', detail: 'Ancient rock and desert covering much of the western two thirds.' },
        { name: 'Central Lowlands', detail: 'Flat basins around Lake Eyre and the Murray and Darling rivers.' },
        { name: 'Great Dividing Range', detail: 'The mountain chain running the length of the east coast.' },
        { name: 'Coastal plains', detail: 'Narrow fertile strips where most people live.' },
        { name: 'Australian Alps', detail: 'The snowy high country of New South Wales and Victoria.' },
        { name: 'Tasmanian highlands', detail: 'Glaciated plateaus, lakes and peaks on the island state.' },
      ],
    },
    {
      title: 'Land & resources',
      stats: [
        { ...shared['Forest cover'], note: 'Mostly open eucalypt woodland in the north, east and south-west.' },
        { label: 'Commonest tree', value: 'Eucalypts', confidence: 'official', note: 'Eucalypt forests make up about three quarters of native forest; hundreds of species, often called gum trees. Acacia forests come next.', source: SOFR },
        { label: 'Agricultural land', value: '47.3%', year: '2024', confidence: 'official', note: 'Most of it is rough grazing for cattle and sheep; only about 4% of the land is cropped.', source: { name: 'World Bank / FAO: agricultural land', url: 'https://data.worldbank.org/indicator/AG.LND.AGRI.ZS' } },
        { label: 'Protected land', value: '22%', year: '2025', confidence: 'official', note: 'National parks, reserves and Indigenous Protected Areas.', source: { name: 'Our World in Data: protected land', url: 'https://ourworldindata.org/grapher/terrestrial-protected-areas' } },
      ],
      items: [
        { name: 'Iron ore', detail: 'The Pilbara in Western Australia makes it the world’s biggest exporter.' },
        { name: 'Coal', detail: 'Large fields in Queensland and New South Wales.' },
        { name: 'Natural gas', detail: 'Shipped as liquefied gas from the north-west and Queensland.' },
        { name: 'Gold', detail: 'The Western Australian goldfields around Kalgoorlie lead output.' },
        { name: 'Lithium', detail: 'Among the world’s top producers, a key battery metal.' },
        { name: 'Uranium', detail: 'Some of the largest known reserves, exported but not used for power at home.' },
      ],
    },
  ],
  landscapes: [
    { name: 'Great Barrier Reef', detail: 'The world’s largest coral reef system, about 2,300 km along the Queensland coast.' },
    { name: 'The Outback', detail: 'Vast red desert, scrub and cattle stations far from the cities.' },
    { name: 'Uluru and Kata Tjuta', detail: 'A great sandstone monolith and domed rocks in the Red Centre, sacred to the Anangu people.' },
    { name: 'Daintree Rainforest', detail: 'Ancient tropical rainforest meeting the reef in north Queensland.' },
    { name: 'The Kimberley', detail: 'Gorges, waterfalls and huge tides in the far north-west.' },
    { name: 'Blue Mountains', detail: 'Sandstone cliffs and eucalypt valleys west of Sydney.' },
    { name: 'Tasmanian Wilderness', detail: 'Temperate rainforest, alpine lakes and peaks such as Cradle Mountain.' },
    { name: 'Nullarbor Plain', detail: 'A treeless limestone plain ending in sea cliffs on the Great Australian Bight.' },
  ],
  climateNormals: {
    city: 'Sydney (Observatory Hill)',
    period: '1991–2020',
    source: SYDNEY,
    highC: [27.0, 26.8, 25.7, 23.6, 20.9, 18.3, 17.9, 19.3, 21.6, 23.2, 24.2, 25.7],
    lowC: [20.0, 19.9, 18.4, 15.3, 12.3, 10.0, 8.9, 9.7, 12.3, 14.6, 16.6, 18.4],
    rainMm: [91, 132, 118, 114, 101, 142, 80, 75, 63, 68, 91, 73],
  },
};
