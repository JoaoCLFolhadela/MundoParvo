import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Nicaragua', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/nu.json' };
const MGA: Source = { name: 'Wikipedia: Managua', url: 'https://en.wikipedia.org/wiki/Managua' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'The largest country in Central America, between the Pacific and the Caribbean, with two great lakes.', stats: [
{ ...shared['Area'], note: 'World Bank figure, including lakes.' },
{ label: 'Neighbours', value: '2 borders', note: 'Honduras and Costa Rica.', confidence: 'official', source: FB },
{ label: 'Land border', value: '1,253 km', note: 'Most of it, 940 km, is with Honduras.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '910 km', note: 'On the Pacific and the Caribbean.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '214,600 km²', note: 'Exclusive economic zone.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('NIC', 'In the north, on the Honduran border.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the coast.', confidence: 'official', source: FB },
longestRiver('NIC', 'Also called the Wangki; it forms part of the border with Honduras.'),
] },
{ title: 'Climate', intro: 'Hot in the lowlands and milder in the highlands, with a dry Pacific side from about November to April.', stats: [
{ label: 'Type', value: 'Tropical savanna, Tropical rainforest, Tropical monsoon', note: 'Savanna (Aw) on the Pacific side, rainforest and monsoon towards the Caribbean.', confidence: 'estimate', source: FB },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average over the whole country; the Caribbean side is far wetter.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No verified national record. Managua’s airport has reached 40.0 °C.', confidence: 'unavailable', source: MGA },
{ label: 'Record low', value: 'No comparable figure', note: 'No verified national record. The northern highlands are far cooler than Managua.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Hurricanes', note: 'Earthquakes, eruptions and landslides also strike. Hurricanes Eta and Iota hit in 2020.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'A narrow Pacific plain with a chain of volcanoes, central mountains, and a wide Caribbean lowland.', stats: [
{ label: 'Mean elevation', value: '298 m', confidence: 'official', source: FB },
], items: [
{ name: 'Pacific lowland', detail: 'Fertile plain where most people live.' },
{ name: 'Volcanic chain', detail: 'A line of volcanoes near the Pacific, several active.' },
{ name: 'Great Lakes basin', detail: 'Lake Nicaragua and Lake Managua.' },
{ name: 'Central highlands', detail: 'Mountains and valleys where much coffee grows.' },
{ name: 'Caribbean lowland', detail: 'Rainforest, rivers and pine savanna.' },
{ name: 'Mosquito Coast', detail: 'Lagoons, reefs and cays along the Caribbean.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Share of land area; clearing for cattle is a serious pressure.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national count by species was found.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area, mostly pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Gold', detail: 'A leading export, mined in the centre and north.' },
{ name: 'Silver', detail: 'Mined along with gold.' },
{ name: 'Timber', detail: 'Tropical hardwoods and Caribbean pine.' },
{ name: 'Volcanic soil', detail: 'Rich farmland on the Pacific side.' },
{ name: 'Geothermal heat', detail: 'Volcanic steam used to make electricity.' },
{ name: 'Fish', detail: 'Lobster and shrimp from both coasts.' },
] },
], landscapes: [
{ name: 'Lake Nicaragua', detail: 'The largest lake in Central America.' },
{ name: 'Ometepe', detail: 'An island made of two volcanoes.' },
{ name: 'Masaya Volcano', detail: 'A crater that can be seen up close.' },
{ name: 'Cerro Negro', detail: 'A young black cinder cone.' },
{ name: 'Bosawás', detail: 'A vast rainforest reserve in the north.' },
{ name: 'Indio Maíz', detail: 'Wild forest along the San Juan River.' },
{ name: 'Corn Islands', detail: 'Small Caribbean islands with reefs.' },
{ name: 'Apoyo Lagoon', detail: 'A clear lake in an old crater.' },
], climateNormals: { city: 'Managua', period: '1991–2020', source: MGA,
highC: [31.8, 32.9, 34.3, 35.1, 34.1, 32.3, 32.1, 32.4, 32.1, 31.6, 31.4, 31.4],
lowC: [21.2, 21.5, 22.3, 23.5, 23.7, 23.3, 22.9, 22.8, 22.5, 22.2, 21.8, 21.2],
rainMm: [1, 2, 4, 5, 85, 208, 126, 135, 245, 282, 48, 8] } };
