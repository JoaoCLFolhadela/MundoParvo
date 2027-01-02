import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Madagascar', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ma.json' };
const WIKI: Source = { name: 'Wikipedia: Geography of Madagascar', url: 'https://en.wikipedia.org/wiki/Geography_of_Madagascar' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'The world’s fourth-largest island, across the Mozambique Channel from Africa.', stats: [
{ ...shared['Area'], note: 'World Bank figure.' },
{ label: 'Neighbours', value: 'None', note: 'An island. Mozambique, the Comoros, Mauritius and French Réunion are across the sea.', confidence: 'official', source: FB },
{ label: 'Land border', value: '0 km', confidence: 'official', source: FB },
{ label: 'Coastline', value: '4,828 km', note: 'On the Indian Ocean and the Mozambique Channel.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '1.20M km²', note: 'Exclusive economic zone.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('MDG', 'In the Tsaratanana mountains of the north.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the coast.', confidence: 'official', source: FB },
longestRiver('MDG', 'Flows into the Mozambique Channel.'),
] },
{ title: 'Climate', intro: 'A warm, wet season from November to April and a cooler, dry one from May to October.', stats: [
{ label: 'Type', value: 'Tropical savanna, Tropical rainforest, Semi-arid', note: 'Savanna in the west, rainforest along the east, dry steppe in the south. The central highlands are much milder.', confidence: 'estimate', source: WIKI },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average over the whole island; the east is far wetter than the south.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No reliable national record was found.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No reliable national record was found. The highlands can see frost.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Cyclones', note: 'They arrive from the Indian Ocean in the wet season. Drought and locusts also strike.', confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'A high central spine, a steep drop to a narrow east coast and broad plains sloping west.', stats: [
{ label: 'Mean elevation', value: '615 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Central Highlands', detail: 'Hills, rice valleys and red soil.' },
{ name: 'Tsaratanana Massif', detail: 'The highest mountains, in the north.' },
{ name: 'East coast', detail: 'A narrow wet strip below a steep escarpment.' },
{ name: 'Western plains', detail: 'Wide lowlands and river deltas.' },
{ name: 'Southern plateau', detail: 'Dry country with thorny vegetation.' },
{ name: 'Ankaratra', detail: 'An old volcanic massif south of the capital.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Much has been cleared by burning for farming and by charcoal making.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national count was found. The traveller’s tree is a national symbol.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Mostly permanent pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection.' },
], items: [
{ name: 'Nickel and cobalt', detail: 'Mined and refined by the Ambatovy project.' },
{ name: 'Graphite', detail: 'A long-standing export.' },
{ name: 'Chromite', detail: 'Ore used in stainless steel.' },
{ name: 'Gemstones', detail: 'Sapphires and many other stones.' },
{ name: 'Vanilla', detail: 'Grown mainly in the northeast.' },
{ name: 'Fish and shrimp', detail: 'From long coasts and shallow seas.' },
] },
], landscapes: [
{ name: 'Tsingy of Bemaraha', detail: 'A forest of razor-sharp limestone pinnacles.' },
{ name: 'Avenue of the Baobabs', detail: 'Giant trees lining a dirt road near Morondava.' },
{ name: 'Spiny forest', detail: 'Thorny, water-storing plants found in the dry southwest.' },
{ name: 'Eastern rainforest', detail: 'Steep green forest, home to many lemurs.' },
{ name: 'Isalo', detail: 'Sandstone canyons and grassland.' },
{ name: 'Highland rice terraces', detail: 'Stepped paddies around hill villages.' },
{ name: 'Nosy Be', detail: 'An island of beaches and crater lakes off the northwest.' },
{ name: 'Pangalanes Canal', detail: 'A chain of lagoons and channels along the east coast.' },
], climateNormals: { city: 'Antananarivo', period: '1991–2020', source: { name: 'Wikipedia: Antananarivo', url: 'https://en.wikipedia.org/wiki/Antananarivo' },
highC: [26.4, 26.3, 26.2, 25.5, 23.5, 21.3, 20.4, 21.6, 23.9, 26.0, 27.1, 27.1],
lowC: [17.4, 17.5, 17.2, 15.9, 14.0, 11.6, 10.7, 10.9, 12.2, 14.3, 15.9, 17.1],
rainMm: [312, 237, 156, 45, 15, 6, 6, 5, 8, 39, 117, 226] } };
