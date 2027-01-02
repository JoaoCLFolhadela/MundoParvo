import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Haiti', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/ha.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'The western end of Hispaniola, with two long peninsulas around the Gulf of Gonâve.', stats: [
{ ...shared['Area'], note: 'Includes Gonâve, Tortuga and other islands.' },
{ label: 'Neighbours', value: '1 border', note: 'The Dominican Republic.', confidence: 'official', source: FB },
{ label: 'Land border', value: '376 km', confidence: 'official', source: FB },
{ label: 'Coastline', value: '1,771 km', note: 'On the Atlantic and the Caribbean.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '103,800 km²', note: 'Exclusive economic zone.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('HTI', 'In the Massif de la Selle, in the southeast.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the coast.', confidence: 'official', source: FB },
longestRiver('HTI', 'It rises in the Dominican Republic and reaches the sea in Haiti.'),
] },
{ title: 'Climate', intro: 'Tropical, with rainy seasons in spring and autumn. Mountains make some valleys and coasts much drier.', stats: [
{ label: 'Type', value: 'Tropical savanna, Semi-arid, Tropical monsoon', note: 'Savanna over much of the country, drier in the northwest and in rain shadows, wetter on some mountain slopes and in the far southwest.', confidence: 'estimate', source: FB },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No reliable national record was found.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No reliable national record was found.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Hurricanes', note: 'The season runs from June to November. Earthquakes, floods and landslides also strike.', confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'Steep mountain ranges divided by valleys and coastal plains.', stats: [
{ label: 'Mean elevation', value: '470 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Massif du Nord', detail: 'The range behind the northern coast.' },
{ name: 'Northern Plain', detail: 'Farmland around Cap-Haïtien.' },
{ name: 'Artibonite Valley', detail: 'The main rice-growing land.' },
{ name: 'Central Plateau', detail: 'Upland country near the Dominican border.' },
{ name: 'Cul-de-Sac Plain', detail: 'The lowland next to Port-au-Prince.' },
{ name: 'Massif de la Hotte', detail: 'Wet, rugged mountains of the southwest.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Much forest has been cut for farming and charcoal.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national tree count was found.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area.' },
{ ...shared['Protected land'], note: 'Share of land under protection.' },
], items: [
{ name: 'Gold', detail: 'Deposits in the north, not mined on a large scale.' },
{ name: 'Copper', detail: 'Deposits in the north.' },
{ name: 'Bauxite', detail: 'Mined in the south until the early 1980s.' },
{ name: 'Limestone and marble', detail: 'Used mainly for building.' },
{ name: 'Hydropower', detail: 'The Péligre dam on the Artibonite.' },
{ name: 'Arable land', detail: 'Small farms grow most food.' },
] },
], landscapes: [
{ name: 'Citadelle heights', detail: 'A fortress on a peak above the northern plain.' },
{ name: 'Pic Macaya', detail: 'Cloud forest rich in rare frogs.' },
{ name: 'La Visite', detail: 'Pine forest and cliffs in the Massif de la Selle.' },
{ name: 'Bassin-Bleu', detail: 'Blue pools and waterfalls near Jacmel.' },
{ name: 'Lake Azuéi', detail: 'A large salty lake near the Dominican border.' },
{ name: 'Gonâve Island', detail: 'The largest offshore island.' },
{ name: 'Tortuga', detail: 'The old pirate island off the north coast.' },
], climateNormals: { city: 'Port-au-Prince', period: '1991–2020', source: { name: 'Wikipedia: Port-au-Prince climate table', url: 'https://en.wikipedia.org/wiki/Port-au-Prince' },
highC: [30.6, 30.8, 31.7, 32.2, 32.8, 33.9, 34.4, 34.2, 33.3, 32.5, 31.7, 31.1],
lowC: [20.6, 20.8, 21.1, 21.7, 22.2, 22.8, 23.3, 23.1, 22.8, 22.5, 22.2, 21.1],
rainMm: [25, 33, 58, 121, 214, 111, 122, 155, 188, 165, 71, 32] } };
