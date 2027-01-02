import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Zambia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/za.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A landlocked plateau in southern Africa, divided into ten provinces.', stats: [
{ ...shared['Area'], note: 'World Bank figure.' },
{ label: 'Neighbours', value: '8 borders', note: 'DR Congo, Tanzania, Malawi, Mozambique, Zimbabwe, Botswana, Namibia and Angola.', confidence: 'official', source: FB },
{ label: 'Land border', value: '6,043 km', note: 'The longest stretch, 2,332 km, is with DR Congo. The one with Botswana is only about 150 metres.', confidence: 'official', source: FB },
{ label: 'Coastline', value: 'None', note: 'Zambia is landlocked.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: 'None', note: 'No sea waters.', confidence: 'official', source: FB },
highestPoint('ZMB', 'In the Mafinga Hills on the Malawi border.'),
{ label: 'Lowest point', value: '329 m', note: 'On the Zambezi River.', confidence: 'official', source: FB },
longestRiver('ZMB', 'Full length to the Atlantic; its headwaters rise in Zambia. The Zambezi is the country’s best-known river.'),
] },
{ title: 'Climate', intro: 'Tropical, cooled by height, with rains from about October to April and a dry winter.', stats: [
{ label: 'Type', value: 'Subtropical, Tropical savanna, Semi-arid', note: 'Highland humid subtropical (Cwa) over much of the country, savanna (Aw) in places and drier ground in the southern valleys.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Zambia', url: 'https://en.wikipedia.org/wiki/Geography_of_Zambia' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall. The north is much wetter than the south.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No confirmed national record was found. The hottest places are the low Zambezi and Luangwa valleys.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No confirmed national record was found. Frost can occur on cold dry-season nights.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Drought', note: 'The 2024 drought was declared a national disaster. Floods also strike.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'Mostly high plateau, cut by the deep valleys of the Zambezi and Luangwa.', stats: [
{ label: 'Mean elevation', value: '1,138 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Central plateau', detail: 'Wide high ground covered in woodland.' },
{ name: 'Zambezi valley', detail: 'A hot, low trench along the southern border.' },
{ name: 'Luangwa valley', detail: 'A rift valley rich in wildlife.' },
{ name: 'Muchinga escarpment', detail: 'A long steep edge above the Luangwa.' },
{ name: 'Barotse floodplain', detail: 'Flat western land flooded each year.' },
{ name: 'Mafinga Hills', detail: 'Highlands on the Malawi border.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Largely open miombo woodland.' },
{ label: 'Commonest tree', value: 'Miombo trees', note: 'Brachystegia and related trees dominate the woodland; no single species has been counted as the commonest.', confidence: 'estimate', source: { name: 'Wikipedia: Miombo woodlands', url: 'https://en.wikipedia.org/wiki/Miombo' } },
{ ...shared['Agricultural land'], note: 'Share of land area, mostly pasture.' },
{ ...shared['Protected land'], note: 'National parks and the game areas around them.' },
], items: [
{ name: 'Copper', detail: 'Among Africa’s largest producers.' },
{ name: 'Cobalt', detail: 'Mined together with copper.' },
{ name: 'Emeralds', detail: 'Major mines near Kitwe.' },
{ name: 'Water', detail: 'Large rivers, lakes and dams.' },
{ name: 'Coal', detail: 'Mined in the south.' },
{ name: 'Gold', detail: 'Found and mined in several areas.' },
] },
], landscapes: [
{ name: 'Victoria Falls', detail: 'A curtain of water more than 1.7 km wide.' },
{ name: 'South Luangwa', detail: 'River lagoons crowded with animals.' },
{ name: 'Kafue plains', detail: 'Vast grassland and woodland in the national park.' },
{ name: 'Bangweulu wetlands', detail: 'Swamps and flooded grassland, home to the shoebill.' },
{ name: 'Lake Kariba', detail: 'An inland sea behind a great dam.' },
{ name: 'Liuwa Plain', detail: 'Open western plains with herds of wildebeest.' },
{ name: 'Kalambo Falls', detail: 'A slender drop into a deep gorge.' },
], climateNormals: { city: 'Lusaka', period: '1991–2020', source: { name: 'NOAA normals, via Wikipedia: Lusaka', url: 'https://en.wikipedia.org/wiki/Lusaka' },
highC: [26.9, 26.8, 27.2, 26.7, 25.4, 23.6, 26.1, 29.8, 31.5, 31.5, 30.4, 27.6],
lowC: [17.3, 17.0, 16.9, 15.3, 13.0, 10.9, 10.5, 12.7, 15.8, 18.1, 18.3, 17.5],
rainMm: [210, 169, 88, 21, 3, 0, 0, 0, 0, 11, 78, 179] } };
