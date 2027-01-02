import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Malawi', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mi.json' };
const none = 'No comparable figure';

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A long, narrow country in the Great Rift Valley, much of it lake.', stats: [
{ ...shared['Area'], note: 'About a fifth of it is water.' },
{ label: 'Neighbours', value: '3 borders', note: 'Mozambique, Tanzania and Zambia.', confidence: 'official', source: FB },
{ label: 'Land border', value: '2,857 km', note: 'The longest stretch, 1,498 km, is with Mozambique.', confidence: 'official', source: FB },
{ label: 'Coastline', value: 'None', note: 'Landlocked, though it has a long lake shore.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: 'None', note: 'No sea coast.', confidence: 'official', source: FB },
highestPoint('MWI', 'On the Mulanje massif in the south.'),
{ label: 'Lowest point', value: '37 m', note: 'On the Shire River at the Mozambique border.', confidence: 'official', source: FB },
longestRiver('MWI', 'It drains Lake Malawi south to the Zambezi.'),
] },
{ title: 'Climate', intro: 'A rainy season from November to April and a long dry one, cooler on the high ground.', stats: [
{ label: 'Type', value: 'Tropical savanna, Subtropical', note: 'Savanna (Aw) on the low ground and lake shore; milder Cwa on the plateaus.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Malawi', url: 'https://en.wikipedia.org/wiki/Geography_of_Malawi' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: none, note: 'No checked national record was found.', confidence: 'unavailable' },
{ label: 'Record low', value: none, note: 'No checked national record was found.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Floods', note: 'Cyclone Freddy brought deadly floods and landslides to the south in 2023. Droughts also strike.', confidence: 'estimate', source: { name: 'Wikipedia: Cyclone Freddy', url: 'https://en.wikipedia.org/wiki/Cyclone_Freddy' } },
] },
{ title: 'Terrain', intro: 'Plateaus and mountains above the Rift Valley floor.', stats: [
{ label: 'Mean elevation', value: '779 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Rift Valley', detail: 'The trough holding the lake and the Shire River.' },
{ name: 'Central plateau', detail: 'Rolling farmland around Lilongwe.' },
{ name: 'Nyika Plateau', detail: 'High, cool grassland in the north.' },
{ name: 'Mulanje massif', detail: 'Granite peaks rising sharply from the plain.' },
{ name: 'Zomba Plateau', detail: 'A forested tableland above the old capital.' },
{ name: 'Lower Shire', detail: 'Hot, low floodplain in the far south.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Shrinking as land is cleared for farming and charcoal.' },
{ label: 'Commonest tree', value: 'Miombo trees', note: 'Brachystegia and related trees of the miombo woodland. No national tree count exists.', confidence: 'estimate', source: { name: 'Wikipedia: Miombo', url: 'https://en.wikipedia.org/wiki/Miombo' } },
{ ...shared['Agricultural land'], note: 'Share of land area, much of it small family plots.' },
{ ...shared['Protected land'], note: 'National parks, game and forest reserves.' },
], items: [
{ name: 'Fresh water', detail: 'Lake Malawi and the Shire River, for fish and power.' },
{ name: 'Arable land', detail: 'The base of the economy.' },
{ name: 'Limestone', detail: 'Used for cement.' },
{ name: 'Uranium', detail: 'Deposits in the north, mined at Kayelekera.' },
{ name: 'Coal', detail: 'Small deposits, mostly in the north.' },
{ name: 'Bauxite', detail: 'Unworked deposits on Mulanje.' },
] },
], landscapes: [
{ name: 'Lake Malawi', detail: 'A vast, clear rift lake with hundreds of kinds of cichlid fish.' },
{ name: 'Mount Mulanje', detail: 'A great granite massif with its own cedar.' },
{ name: 'Nyika Plateau', detail: 'Rolling montane grassland with antelope and wild flowers.' },
{ name: 'Zomba Plateau', detail: 'Pine slopes, streams and wide views.' },
{ name: 'Liwonde', detail: 'River country on the Shire, with elephants and hippos.' },
{ name: 'Lake Chilwa', detail: 'A shallow, salty lake ringed by wetland.' },
{ name: 'Dedza hills', detail: 'Wooded granite hills with painted rock shelters.' },
], climateNormals: { city: 'Lilongwe', period: '1991–2020', source: { name: 'Wikipedia: Lilongwe', url: 'https://en.wikipedia.org/wiki/Lilongwe' },
highC: [26.2, 26.3, 26.3, 25.9, 25.5, 23.5, 22.5, 24.5, 27.2, 29.5, 29.3, 27.7],
lowC: [17.9, 17.5, 17.1, 14.9, 11.9, 9.2, 8.6, 10.3, 13.3, 16.3, 17.9, 18.0],
rainMm: [223, 187, 128, 44, 12, 1, 0, 0, 1, 10, 63, 199] } };
