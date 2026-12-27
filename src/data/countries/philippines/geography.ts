import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Philippines', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/rp.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'An archipelago in three great groups: Luzon, the Visayas and Mindanao.', stats: [
{ ...shared['Area'], note: 'World Bank figure, spread over thousands of islands.' },
{ label: 'Neighbours', value: 'None', note: 'No land borders. Taiwan lies to the north, Malaysia and Indonesia to the south.', confidence: 'official', source: FB },
{ label: 'Land border', value: '0 km', confidence: 'official', source: FB },
{ label: 'Coastline', value: '36,289 km', note: 'One of the longest in the world.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '1.98M km²', note: 'Exclusive economic zone. Parts of the South China Sea are disputed, above all with China.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('PHL', 'On Mindanao, near Davao.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the coasts.', confidence: 'official', source: FB },
longestRiver('PHL', 'It flows north through the Cagayan Valley of Luzon.'),
] },
{ title: 'Climate', intro: 'Hot and humid all year, with monsoon rains and a yearly run of typhoons.', stats: [
{ label: 'Type', value: 'Tropical rainforest, Tropical monsoon, Tropical savanna', note: 'Which one depends on whether a coast faces the summer or the winter monsoon.', confidence: 'estimate', source: { name: 'Wikipedia: Climate of the Philippines', url: 'https://en.wikipedia.org/wiki/Climate_of_the_Philippines' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: '42.2 °C', year: '1969', note: 'Tuguegarao, in northern Luzon, May 1969.', confidence: 'official', source: { name: 'Wikipedia: Tuguegarao', url: 'https://en.wikipedia.org/wiki/Tuguegarao' } },
{ label: 'Record low', value: '6.3 °C', year: '1961', note: 'Baguio, in the mountains of Luzon, January 1961.', confidence: 'official', source: { name: 'Manila Bulletin: Baguio’s record chill', url: 'https://mb.com.ph/2021/01/18/60-years-ago-baguio-citys-chill-at-its-lowest-at-6-3-degrees-celsius' } },
{ label: 'Main hazard', value: 'Typhoons', note: 'Floods, landslides, earthquakes and volcanic eruptions also strike.', confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'Mountainous islands, many volcanic, with narrow coastal lowlands.', stats: [
{ label: 'Mean elevation', value: '442 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Cordillera Central', detail: 'The high, rugged spine of northern Luzon.' },
{ name: 'Sierra Madre', detail: 'A long forested range along eastern Luzon.' },
{ name: 'Central Luzon plain', detail: 'The great rice-growing lowland north of Manila.' },
{ name: 'Cagayan Valley', detail: 'A broad river valley between two ranges.' },
{ name: 'Volcanoes', detail: 'Mayon, Taal, Pinatubo and others are active.' },
{ name: 'Deep seas', detail: 'The Philippine Trench runs off the east coast.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Much old forest was logged in the last century.' },
{ label: 'Commonest tree', value: 'Coconut palm', note: 'Grown in hundreds of millions on farms. No count of wild trees compares.', confidence: 'estimate', source: { name: 'Wikipedia: Coconut production in the Philippines', url: 'https://en.wikipedia.org/wiki/Coconut_production_in_the_Philippines' } },
{ ...shared['Agricultural land'], note: 'Share of land area, much of it rice, maize and coconut.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Nickel', detail: 'Among the largest miners in the world.' },
{ name: 'Copper and gold', detail: 'Large deposits on Luzon and Mindanao.' },
{ name: 'Geothermal heat', detail: 'Volcanic heat runs large power plants.' },
{ name: 'Fish', detail: 'Rich but heavily fished seas.' },
{ name: 'Timber', detail: 'Tropical forests, now much reduced.' },
{ name: 'Gas', detail: 'The Malampaya field off Palawan.' },
] },
], landscapes: [
{ name: 'Banaue and Batad', detail: 'Rice terraces stepping down steep mountainsides.' },
{ name: 'Chocolate Hills', detail: 'Hundreds of rounded mounds on Bohol.' },
{ name: 'Mayon', detail: 'A volcano with an almost perfect cone.' },
{ name: 'El Nido', detail: 'Limestone cliffs and lagoons in northern Palawan.' },
{ name: 'Taal Lake', detail: 'A volcano island in a lake, south of Manila.' },
{ name: 'Tubbataha', detail: 'Remote coral atolls in the Sulu Sea.' },
], climateNormals: { city: 'Manila', period: '1991–2020', source: { name: 'PAGASA normals, via Wikipedia: Manila', url: 'https://en.wikipedia.org/wiki/Manila' },
highC: [29.9, 30.7, 32.1, 33.8, 33.6, 32.8, 31.5, 31.0, 31.2, 31.4, 31.3, 30.3],
lowC: [23.9, 24.3, 25.3, 26.7, 27.0, 26.5, 25.9, 25.9, 25.7, 25.7, 25.3, 24.6],
rainMm: [19, 22, 22, 23, 159, 253, 432, 476, 396, 221, 120, 99] } };
