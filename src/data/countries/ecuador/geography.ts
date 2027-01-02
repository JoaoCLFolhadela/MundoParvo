import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Ecuador', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ec.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Twenty-four provinces across coast, Andes, Amazon and the Galápagos.', stats: [
{ ...shared['Area'], note: 'World Bank figure. Other counts, with all islands, are higher.' },
{ label: 'Neighbours', value: '2 borders', note: 'Colombia and Peru.', confidence: 'official', source: FB },
{ label: 'Land border', value: '2,237 km', note: 'Mostly with Peru, 1,529 km.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '2,237 km', note: 'All on the Pacific.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '1.08M km²', note: 'Exclusive economic zone in the Pacific, much of it around the Galápagos.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('ECU', 'Because the Earth bulges at the equator, its summit is the farthest point from the planet’s centre.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Pacific coast.', confidence: 'official', source: FB },
longestRiver('ECU', 'Full length. It forms part of the border with Colombia and Peru.'),
] },
{ title: 'Climate', intro: 'Hot and wet in the lowlands, spring-like in the mountain valleys, cold on the high peaks.', stats: [
{ label: 'Type', value: 'Tropical rainforest, Tropical savanna, Oceanic', note: 'Rainforest (Af) in the Amazon and north coast, savanna and drier land in the southwest, mild highland climate (Cfb) in the Andes.', confidence: 'estimate', source: { name: 'Wikipedia: Climate of Ecuador', url: 'https://en.wikipedia.org/wiki/Climate_of_Ecuador' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No confirmed national record was found.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No confirmed national record was found.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Earthquakes', note: 'A quake in 2016 killed more than 600 people on the coast. Volcanoes, floods and landslides also strike.', confidence: 'estimate', source: { name: 'Wikipedia: 2016 Ecuador earthquake', url: 'https://en.wikipedia.org/wiki/2016_Ecuador_earthquake' } },
] },
{ title: 'Terrain', intro: 'A coastal plain, two chains of the Andes with valleys between, and the Amazon lowland.', stats: [
{ label: 'Mean elevation', value: '1,117 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Coastal plain', detail: 'Farmland, mangroves and dry hills by the Pacific.' },
{ name: 'Western Cordillera', detail: 'The range that holds Chimborazo.' },
{ name: 'Eastern Cordillera', detail: 'The range of Cotopaxi and Cayambe.' },
{ name: 'Inter-Andean valleys', detail: 'High basins where Quito and Cuenca lie.' },
{ name: 'Oriente', detail: 'The rainforest lowland of the Amazon basin.' },
{ name: 'Galápagos', detail: 'Volcanic islands far out in the Pacific.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Most of it is in the Amazon.' },
{ label: 'Commonest tree', value: 'Walking palm', note: 'Iriartea deltoidea, often the most numerous tree in Ecuador’s Amazon forest. It stands on stilt roots.', confidence: 'estimate', source: { name: 'Wikipedia: Iriartea', url: 'https://en.wikipedia.org/wiki/Iriartea' } },
{ ...shared['Agricultural land'], note: 'Share of land area, much of it pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Oil', detail: 'Amazon fields, the main source of state income from the ground.' },
{ name: 'Gold', detail: 'The Fruta del Norte mine, and much illegal digging.' },
{ name: 'Copper', detail: 'The Mirador open pit in the southeast.' },
{ name: 'Fish and shrimp', detail: 'Tuna fleets and coastal shrimp ponds.' },
{ name: 'Timber', detail: 'Balsa and tropical woods.' },
{ name: 'Rivers', detail: 'Steep Andean rivers drive the power stations.' },
] },
], landscapes: [
{ name: 'Galápagos Islands', detail: 'Black lava, turquoise bays and tame wildlife.' },
{ name: 'Cotopaxi', detail: 'A near-perfect snowy cone above high grassland.' },
{ name: 'Quilotoa', detail: 'A green lake filling a volcanic crater.' },
{ name: 'Yasuní', detail: 'Amazon forest of extraordinary variety.' },
{ name: 'Mindo cloud forest', detail: 'Misty slopes full of hummingbirds.' },
{ name: 'Páramo', detail: 'Cold, wet Andean moorland that stores water.' },
{ name: 'Cuyabeno', detail: 'Flooded forest and lagoons with river dolphins.' },
{ name: 'Pailón del Diablo', detail: 'A thundering waterfall near Baños.' },
], climateNormals: { city: 'Quito', period: '1991–2020', source: { name: 'Normals via Wikipedia: Quito', url: 'https://en.wikipedia.org/wiki/Quito' },
highC: [20.3, 20.2, 20.4, 20.3, 20.5, 20.9, 21.3, 21.6, 21.4, 20.8, 20.1, 20.2],
lowC: [8.6, 8.7, 8.8, 9.0, 9.0, 8.5, 8.2, 8.1, 8.4, 8.6, 8.5, 8.6],
rainMm: [81, 109, 142, 168, 121, 41, 22, 32, 69, 112, 109, 94] } };
