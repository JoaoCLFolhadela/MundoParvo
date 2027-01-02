import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Angola', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ao.json' };
const LUANDA: Source = { name: 'Wikipedia: Luanda, climate table', url: 'https://en.wikipedia.org/wiki/Luanda' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Twenty-one provinces on the Atlantic side of southern Africa, one of them, Cabinda, cut off from the rest.', stats: [
{ ...shared['Area'], note: 'World Bank figure. About twice the size of France.' },
{ label: 'Neighbours', value: '4 borders', note: 'DR Congo, Republic of the Congo, Zambia and Namibia.', confidence: 'official', source: FB },
{ label: 'Land border', value: '5,369 km', note: 'The longest stretch, 2,646 km, is with DR Congo.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '1,600 km', note: 'All on the Atlantic.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '497,800 km²', note: 'Exclusive economic zone in the Atlantic.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('AGO', 'In the central highlands.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Atlantic coast.', confidence: 'official', source: FB },
longestRiver('AGO', 'Whole length; it does not all lie in Angola.'),
] },
{ title: 'Climate', intro: 'Tropical, with a rainy and a dry season, drier along the cold-current coast and cooler on the plateau.', stats: [
{ label: 'Type', value: 'Tropical savanna, Semi-arid, Oceanic', note: 'Savanna (Aw) over much of the north and east, semi-arid (BS) on the coast and in the south, mild highland climate (Cwb) on the central plateau, and desert in the far south-west.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Angola', url: 'https://en.wikipedia.org/wiki/Geography_of_Angola' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average over the whole country: wet in the north, very dry in the south-west.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No reliable national record was found.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No reliable national record was found.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Floods', note: 'Heavy rain floods towns and the plateau. Drought hits the south hard.', confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'A narrow coastal plain rises sharply to a vast inland plateau.', stats: [
{ label: 'Mean elevation', value: '1,112 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Coastal plain', detail: 'A low, narrow strip holding Luanda and Benguela.' },
{ name: 'Great escarpment', detail: 'The steep step up from the coast, sheerest in the south-west.' },
{ name: 'Central plateau', detail: 'Cool highlands around Huambo and Bié.' },
{ name: 'Namib Desert', detail: 'Its northern end reaches into Namibe province.' },
{ name: 'Congo basin fringe', detail: 'River valleys and forest in the north.' },
{ name: 'Eastern plains', detail: 'Sandy lowlands draining to the Zambezi and Okavango.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Much of it is open miombo woodland.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national tree count was found; miombo woodland trees dominate.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area, mostly pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection.' },
], items: [
{ name: 'Oil', detail: 'Mostly offshore fields, including off Cabinda.' },
{ name: 'Diamonds', detail: 'Rich deposits in the Lunda provinces.' },
{ name: 'Natural gas', detail: 'Liquefied for export at Soyo.' },
{ name: 'Iron ore', detail: 'Old mines in the south and centre.' },
{ name: 'Rivers', detail: 'Great potential for hydropower and irrigation.' },
{ name: 'Fisheries', detail: 'The cold Benguela Current feeds rich southern waters.' },
] },
], landscapes: [
{ name: 'Central plateau', detail: 'Rolling highlands where many rivers rise.' },
{ name: 'Kalandula Falls', detail: 'A broad curtain of water in Malanje province.' },
{ name: 'Tundavala Gap', detail: 'A sheer cliff at the edge of the escarpment near Lubango.' },
{ name: 'Serra da Leba', detail: 'A road winding in hairpins down the escarpment.' },
{ name: 'Miradouro da Lua', detail: 'Eroded ochre cliffs on the coast south of Luanda.' },
{ name: 'Iona desert', detail: 'Dunes, gravel plains and welwitschia in the far south-west.' },
{ name: 'Maiombe forest', detail: 'Dense rainforest in Cabinda.' },
{ name: 'Black Rocks of Pungo Andongo', detail: 'Huge dark rock towers rising from the savanna.' },
], climateNormals: { city: 'Luanda', period: '2001–2025', source: LUANDA,
highC: [30.0, 30.6, 31.0, 30.6, 29.1, 26.1, 24.6, 24.6, 26.0, 27.7, 29.0, 29.3],
lowC: [24.6, 25.1, 25.3, 24.9, 24.0, 21.1, 19.4, 19.4, 20.9, 22.9, 24.2, 24.6],
rainMm: [30, 36, 114, 136, 16, 0, 0, 1, 2, 7, 32, 31] } };
