import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FB: Source = { name: 'CIA World Factbook (final edition): China', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/ch.json' };
const CLIMATE: Source = { name: 'Wikipedia: Climate of China', url: 'https://en.wikipedia.org/wiki/Climate_of_China' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'The mainland stretches from the Pacific coast to the high ground of Central Asia, with Hainan the largest island under its control. Figures here do not include Taiwan.', stats: [
{ ...shared['Area'], note: 'World Bank figure. China is among the four largest countries in the world; sources differ on its exact rank because of how water and disputed land are counted.' },
{ label: 'Neighbours', value: '14 countries', note: 'Afghanistan, Bhutan, India, Kazakhstan, Kyrgyzstan, Laos, Mongolia, Myanmar, Nepal, North Korea, Pakistan, Russia, Tajikistan and Vietnam. Parts of the border with India and Bhutan are disputed, as are islands in the East and South China Seas.', confidence: 'official', source: FB },
{ label: 'Land border', value: '22,457 km', note: 'Factbook figure, the longest total of any country. China gives about 22,000 km.', confidence: 'estimate', source: FB },
{ label: 'Coastline', value: '14,500 km', note: 'Factbook figure for the mainland coast. Counting island shores, Chinese sources give about 32,000 km.', confidence: 'estimate', source: FB },
{ label: 'Sea zone', value: '1.31M km²', note: 'Exclusive economic zone as drawn by Marine Regions, without the areas China disputes. China claims far more, about 3 million km², including most of the South China Sea; neighbours reject this, and a 2016 arbitration tribunal ruled against its historic-rights claim.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
{ label: 'Highest point', value: '8,849 m', note: 'Mount Everest (Qomolangma), on the border with Nepal; height agreed by both countries in 2020.', confidence: 'official', source: FB },
{ label: 'Lowest point', value: '−154 m', note: 'Turpan Depression, Xinjiang.', confidence: 'official', source: FB },
{ label: 'Longest river', value: 'Yangtze, 6,300 km', note: 'Rises on the Tibetan Plateau and reaches the sea at Shanghai, wholly inside China.', confidence: 'official', source: FB },
] },
{ title: 'Climate', intro: 'From tropical Hainan to the subarctic far north. The summer monsoon soaks the south and east, while the northwest stays dry.', stats: [
{ label: 'Type', value: 'Subtropical, Continental, Desert', note: 'Humid subtropical over much of the south and east, continental in the north and northeast, desert in the northwest. The Tibetan Plateau has a cold mountain climate and large areas are semi-arid.', confidence: 'estimate', source: CLIMATE },
{ label: 'Mean temperature', value: '7.6 °C', year: '1991–2020', note: 'National average over the whole territory, from gridded data (World Bank and Climatic Research Unit). The high west pulls it down: Beijing averages about 13 °C.', confidence: 'estimate', source: { name: 'Wikipedia: List of countries by average yearly temperature', url: 'https://en.wikipedia.org/wiki/List_of_countries_by_average_yearly_temperature' } },
{ label: 'Rainfall', value: '645 mm', year: '2022', note: 'Average annual precipitation over the whole country; it ranges from under 50 mm in western deserts to well over 1,500 mm in the southeast.', confidence: 'official', source: { name: 'World Bank / FAO AQUASTAT: average precipitation in depth', url: 'https://data.worldbank.org/indicator/AG.LND.PRCP.MM' } },
{ label: 'Record high', value: '52.2 °C', year: '2023', note: 'Sanbao township in the Turpan Depression, 16 July 2023.', confidence: 'official', source: CLIMATE },
{ label: 'Record low', value: '−53.0 °C', year: '2023', note: 'Mohe, Heilongjiang, 22 January 2023.', confidence: 'official', source: CLIMATE },
{ label: 'Main hazard', value: 'Floods', note: 'River and city flooding recurs every summer. Earthquakes, typhoons, droughts and landslides are also serious; the 2008 Sichuan earthquake left about 87,000 dead or missing.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'The land falls in three great steps from the Tibetan Plateau through basins and uplands to the eastern plains, where most people live.', stats: [
{ label: 'Mean elevation', value: '1,840 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Tibetan Plateau', detail: 'The highest and largest plateau in the world, source of many of Asia’s great rivers.' },
{ name: 'North China Plain', detail: 'The flat farmland of the lower Yellow River, one of the most crowded regions on Earth.' },
{ name: 'Sichuan Basin', detail: 'A warm, fertile bowl ringed by mountains, home to Chengdu and Chongqing.' },
{ name: 'Tarim Basin and Taklamakan', detail: 'A vast dry basin filled by shifting sand, between high ranges.' },
{ name: 'Loess Plateau', detail: 'Deep wind-blown soil cut by gullies, which gives the Yellow River its colour.' },
{ name: 'Northeast Plain', detail: 'Wide black-soil country that grows maize, soybeans and rice.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Forest area has grown for decades through large planting programmes.' },
{ label: 'Commonest tree', value: 'Chinese fir', note: 'The most widely planted timber tree of the south. In natural forests oaks are very widespread, so this is not a count of every tree.', confidence: 'estimate', source: { name: 'Wikipedia: Cunninghamia', url: 'https://en.wikipedia.org/wiki/Cunninghamia' } },
{ label: 'Agricultural land', value: '41.7%', year: '2024', note: 'Share of land area, mostly pasture in the west. Only about an eighth of the land is cropland.', confidence: 'official', source: { name: 'World Bank (AG.LND.AGRI.ZS)', url: 'https://data.worldbank.org/indicator/AG.LND.AGRI.ZS' } },
{ label: 'Protected land', value: '15.6%', year: '2025', note: 'As reported to international databases. China says its protected areas cover about 18% of the land.', confidence: 'official', source: { name: 'World Bank (ER.LND.PTLD.ZS)', url: 'https://data.worldbank.org/indicator/ER.LND.PTLD.ZS' } },
], items: [
{ name: 'Coal', detail: 'Huge reserves, mined above all in Shanxi, Inner Mongolia and Shaanxi.' },
{ name: 'Rare earths', detail: 'The world’s largest reserves and output, centred on Inner Mongolia.' },
{ name: 'Water power', detail: 'The great rivers give the largest hydropower potential in the world.' },
{ name: 'Metals', detail: 'Leading output of tungsten, antimony, tin and many others.' },
{ name: 'Oil and gas', detail: 'Large fields in the northeast, west and offshore, yet far less than the country uses.' },
{ name: 'Lithium', detail: 'Salt lakes in Qinghai and Tibet and hard-rock mines feed the battery industry.' },
] },
], landscapes: [
{ name: 'Li River karst', detail: 'Steep limestone peaks along the river near Guilin and Yangshuo.' },
{ name: 'Zhangjiajie', detail: 'Thousands of slender sandstone pillars rising from forest in Hunan.' },
{ name: 'Jiuzhaigou', detail: 'A Sichuan valley of turquoise lakes and waterfalls.' },
{ name: 'Huangshan', detail: 'Granite peaks, twisted pines and seas of cloud.' },
{ name: 'Gobi Desert', detail: 'A cold desert of gravel and sand shared with Mongolia.' },
{ name: 'Yangtze Gorges', detail: 'Deep river gorges, partly flooded by the Three Gorges reservoir.' },
{ name: 'Tiger Leaping Gorge', detail: 'One of the deepest gorges in the world, on the upper Yangtze in Yunnan.' },
{ name: 'West Lake', detail: 'A lake in Hangzhou with causeways and pagodas, long praised by poets.' },
], climateNormals: { city: 'Beijing (Haidian)', period: '1991–2020', source: { name: 'China Meteorological Administration normals, via Wikipedia: Beijing', url: 'https://en.wikipedia.org/wiki/Beijing' },
highC: [2.7, 6.5, 13.4, 21.3, 27.6, 31.0, 32.0, 31.2, 26.8, 19.5, 10.6, 4.0],
lowC: [-7.1, -4.3, 1.8, 8.8, 14.8, 19.7, 22.6, 21.6, 15.9, 8.3, 0.3, -5.2],
rainMm: [2, 6, 10, 22, 35, 85, 210, 120, 53, 28, 15, 3] } };
