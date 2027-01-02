import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Colombia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/co.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Thirty-two departments and the capital district, from two seas to the Amazon.', stats: [
{ ...shared['Area'], note: 'World Bank figure.' },
{ label: 'Neighbours', value: '5 borders', note: 'Venezuela, Brazil, Peru, Ecuador and Panama.', confidence: 'official', source: FB },
{ label: 'Land border', value: '6,672 km', note: 'The longest stretch, 2,341 km, is with Venezuela.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '3,208 km', note: 'On the Caribbean and the Pacific.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '730,800 km²', note: 'Exclusive economic zone in both seas, including waters around offshore islands.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('COL', 'In the Sierra Nevada de Santa Marta, near the Caribbean.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the coasts.', confidence: 'official', source: FB },
longestRiver('COL', 'Full length; only a short stretch borders Colombia, at Leticia.'),
] },
{ title: 'Climate', intro: 'Height matters more than season: hot lowlands, mild valleys and cold high moorland.', stats: [
{ label: 'Type', value: 'Tropical rainforest, Tropical savanna, Oceanic', note: 'Rainforest (Af) on the Pacific and in the Amazon, savanna (Aw) on the plains and the Caribbean side, mild highland climates (Cfb) in the Andes.', confidence: 'estimate', source: { name: 'Wikipedia: Climate of Colombia', url: 'https://en.wikipedia.org/wiki/Climate_of_Colombia' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Among the wettest countries in the world.' },
{ label: 'Record high', value: '45.0 °C', year: '2015', note: 'Puerto Salgar, in the Magdalena valley, December 2015.', confidence: 'estimate', source: { name: 'Wikipedia: Puerto Salgar', url: 'https://en.wikipedia.org/wiki/Puerto_Salgar' } },
{ label: 'Record low', value: 'No comparable figure', note: 'No confirmed national record was found; high peaks are below freezing but have no long record.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Earthquakes', note: 'Volcanoes, floods and landslides also strike. The 1985 eruption of Nevado del Ruiz killed about 23,000 people.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'Three Andean ranges in the west and wide lowlands in the east.', stats: [
{ label: 'Mean elevation', value: '593 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Andes', detail: 'Three ranges fanning north, home to most people.' },
{ name: 'Magdalena valley', detail: 'The long, hot trough between two ranges.' },
{ name: 'Llanos', detail: 'Flat grassy plains towards Venezuela.' },
{ name: 'Amazon lowland', detail: 'Rainforest across the south.' },
{ name: 'Caribbean lowland', detail: 'Coastal plains, marshes and dry country.' },
{ name: 'Pacific lowland', detail: 'Very wet forest along the western coast.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Much of it in the Amazon and along the Pacific.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'The forests are so varied that no national tree count names a clear leader.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area, mostly pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Oil', detail: 'Mostly from the eastern plains.' },
{ name: 'Coal', detail: 'Large open mines in the north.' },
{ name: 'Emeralds', detail: 'Among the best known in the world.' },
{ name: 'Gold', detail: 'Mined since before the Spanish, often illegally today.' },
{ name: 'Nickel', detail: 'Mined and smelted in Córdoba.' },
{ name: 'Water', detail: 'Heavy rain and many rivers drive the dams.' },
] },
], landscapes: [
{ name: 'Cocora Valley', detail: 'Giant wax palms in green misty hills.' },
{ name: 'Páramo', detail: 'Cold, wet high moorland that feeds the rivers.' },
{ name: 'Tayrona coast', detail: 'Forest and boulders meeting Caribbean beaches.' },
{ name: 'Tatacoa Desert', detail: 'Eroded red and grey dry land in Huila.' },
{ name: 'Chiribiquete', detail: 'Table mountains rising out of the rainforest.' },
{ name: 'Caño Cristales', detail: 'A river coloured by its water plants.' },
{ name: 'Llanos', detail: 'Plains that flood and dry with the year.' },
{ name: 'La Guajira', detail: 'Desert running down to the sea.' },
], climateNormals: { city: 'Bogotá', period: '1991–2020', source: { name: 'IDEAM normals, via Wikipedia: Bogotá', url: 'https://en.wikipedia.org/wiki/Bogot%C3%A1' },
highC: [20.1, 20.2, 19.8, 19.5, 19.4, 18.9, 18.5, 18.8, 19.2, 19.4, 19.4, 19.8],
lowC: [6.4, 7.6, 8.6, 9.6, 9.6, 9.1, 8.6, 8.4, 7.8, 8.3, 8.6, 7.5],
rainMm: [33, 51, 83, 117, 109, 57, 49, 44, 57, 108, 107, 61] } };
