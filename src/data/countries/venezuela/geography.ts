import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Twenty-three states, a capital district and Caribbean islands, on the north coast of South America.', stats: [
{ ...shared["Area"], note: "World Bank figure." },
{ label: "Neighbours", value: "3 borders", note: "Colombia, Brazil and Guyana.", confidence: 'official', source: { name: "CIA World Factbook: Venezuela", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ve.json" }, },
{ label: "Land border", value: "5,267 km", note: "The longest stretch, 2,341 km, is with Colombia. The border with Guyana is disputed: Venezuela claims the Essequibo region.", confidence: 'official', source: { name: "CIA World Factbook: Venezuela", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ve.json" }, },
{ label: "Coastline", value: "2,800 km", note: "On the Caribbean Sea and the Atlantic.", confidence: 'official', source: { name: "CIA World Factbook: Venezuela", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ve.json" }, },
{ label: "Sea zone", value: "474,400 km²", note: "Exclusive economic zone, including waters around Caribbean islands.", confidence: 'computed', source: { name: "Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)", url: "https://www.marineregions.org/" }, },
highestPoint('VEN', 'In the Andes of Mérida.'),
{ label: "Lowest point", value: "0 m", note: "Sea level on the Caribbean coast.", confidence: 'official', source: { name: "CIA World Factbook: Venezuela", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ve.json" }, },
longestRiver('VEN', 'Full length; it rises in Colombia and ends in Brazil. The Orinoco is the main river at home.'),
] },
{ title: 'Climate', intro: 'Tropical, hot and humid in the lowlands, with cooler highlands and a dry north-west.', stats: [
{ label: "Type", value: "Tropical savanna, Tropical rainforest, Semi-arid", note: "Savanna (Aw) on the plains, rainforest in the south, dry country along parts of the northern coast.", confidence: 'estimate', source: { name: "Wikipedia: Climate of Venezuela", url: "https://en.wikipedia.org/wiki/Climate_of_Venezuela" }, },
{ ...shared["Mean temperature"], note: "Average over the whole territory." },
{ ...shared["Rainfall"], note: "Average annual rainfall over the whole country." },
{ label: "Record high", value: "42.0 °C", note: "Machiques, in the Maracaibo lowlands.", confidence: 'estimate', source: { name: "Wikipedia: Climate of Venezuela", url: "https://en.wikipedia.org/wiki/Climate_of_Venezuela" }, },
{ label: "Record low", value: "−11.0 °C", note: "Páramo de Piedras Blancas, high in the Andes.", confidence: 'estimate', source: { name: "Wikipedia: Climate of Venezuela", url: "https://en.wikipedia.org/wiki/Climate_of_Venezuela" }, },
{ label: "Main hazard", value: "Floods", note: "Floods and mudslides in Vargas in 1999 killed thousands. Droughts also strike.", confidence: 'estimate', source: { name: "CIA World Factbook: Venezuela", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ve.json" }, },
] },
{ title: 'Terrain', intro: 'Andes in the west, wide plains in the middle and ancient highlands in the south.', stats: [
{ label: "Mean elevation", value: "450 m", confidence: 'estimate', source: { name: "CIA World Factbook: Venezuela", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ve.json" }, },
], items: [
{ name: "Andes", detail: "The high range of the north-west." },
{ name: "Maracaibo lowlands", detail: "A hot basin around a great lake." },
{ name: "Coastal ranges", detail: "Mountains behind the Caribbean shore, around Caracas." },
{ name: "Llanos", detail: "Vast grassy plains that flood each year." },
{ name: "Guiana Highlands", detail: "Old rock and table mountains south of the Orinoco." },
{ name: "Orinoco delta", detail: "A maze of channels and swamp forest on the Atlantic." },
] },
{ title: 'Land & resources', stats: [
{ ...shared["Forest cover"], note: "Mostly south of the Orinoco." },
{ label: "Commonest tree", value: "No comparable figure", note: "No reliable national count of trees by species was found.", confidence: 'unavailable', },
{ ...shared["Agricultural land"], note: "Share of land area, mostly pasture." },
{ ...shared["Protected land"], note: "Share of land under protection, as reported to international databases." },
], items: [
{ name: "Oil", detail: "The largest proven reserves in the world, mostly heavy crude of the Orinoco Belt." },
{ name: "Natural gas", detail: "Large reserves, much of it found with oil." },
{ name: "Iron ore", detail: "Mined in Bolívar state and used in local steel." },
{ name: "Gold", detail: "Mined in the south, often illegally and with heavy damage." },
{ name: "Bauxite", detail: "Deposits that have fed aluminium works on the Orinoco." },
{ name: "Water power", detail: "Great dams on the Caroní River." },
] },
], landscapes: [
{ name: "Angel Falls", detail: "The highest uninterrupted waterfall in the world." },
{ name: "Tepuis", detail: "Sheer table mountains with their own plants and animals." },
{ name: "Llanos", detail: "Flat plains of cattle, caimans and capybaras." },
{ name: "Los Roques", detail: "A coral archipelago with clear shallow water." },
{ name: "Sierra Nevada de Mérida", detail: "Andean peaks and high moorland." },
{ name: "Médanos de Coro", detail: "Sand dunes beside the Caribbean." },
{ name: "Lake Maracaibo", detail: "A great brackish lake famous for lightning." },
{ name: "Orinoco Delta", detail: "Rivers and forest, home of the Warao people." },
], climateNormals: { city: 'Caracas', period: '1991–2020', source: { name: "Climate normals, via Wikipedia: Caracas", url: "https://en.wikipedia.org/wiki/Caracas" },
highC: [27.1, 27.6, 28.6, 29.3, 29.4, 28.5, 28.0, 28.3, 28.8, 28.6, 28.1, 27.1],
lowC: [17.3, 17.7, 18.5, 20.0, 21.2, 21.0, 20.5, 20.8, 20.9, 20.8, 20.3, 18.6],
rainMm: [56, 42, 21, 48, 70, 113, 121, 133, 118, 144, 130, 107] } };
