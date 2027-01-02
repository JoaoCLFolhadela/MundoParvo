import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Chad', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cd.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Twenty-three provinces, from the Sahara in the north to savanna in the south.', stats: [
{ ...shared['Area'], note: 'World Bank figure. The largest landlocked country in Africa.' },
{ label: 'Neighbours', value: '6 borders', note: 'Libya, Sudan, the Central African Republic, Cameroon, Nigeria and Niger.', confidence: 'official', source: FB },
{ label: 'Land border', value: '6,406 km', note: 'The longest stretch, 1,556 km, is with the Central African Republic.', confidence: 'official', source: FB },
{ label: 'Coastline', value: 'None', note: 'Landlocked; the nearest sea is over 1,000 km away.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: 'None', note: 'Landlocked countries have no sea zone.', confidence: 'official', source: FB },
highestPoint('TCD', 'A volcano in the Tibesti.'),
{ label: 'Lowest point', value: '160 m', note: 'In the Djurab hollow.', confidence: 'official', source: FB },
longestRiver('TCD', 'Full length. It feeds Lake Chad.'),
] },
{ title: 'Climate', intro: 'Desert in the north, the semi-arid Sahel in the middle and wetter savanna in the south.', stats: [
{ label: 'Type', value: 'Desert, Semi-arid, Tropical savanna', note: 'Desert (BWh) in the north, semi-arid (BSh) across the Sahel, savanna (Aw) in the far south.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Chad', url: 'https://en.wikipedia.org/wiki/Geography_of_Chad' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average over the whole country; the north gets almost none.' },
{ label: 'Record high', value: '47.6 °C', year: '2010', note: 'Faya-Largeau, June 2010.', confidence: 'estimate', source: { name: 'Wikipedia: 2010 Northern Hemisphere heatwaves', url: 'https://en.wikipedia.org/wiki/2010_Northern_Hemisphere_heatwaves' } },
{ label: 'Record low', value: 'No comparable figure', note: 'No reliable national record is published.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Floods, drought', note: 'The 2024 floods hit nearly two million people; droughts return often.', confidence: 'estimate', source: { name: 'Wikipedia: 2024 Chad floods', url: 'https://en.wikipedia.org/wiki/2024_Chad_floods' } },
] },
{ title: 'Terrain', intro: 'A broad shallow basin around Lake Chad, ringed by mountains and plateaus.', stats: [
{ label: 'Mean elevation', value: '543 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Tibesti', detail: 'Volcanic mountains in the far north.' },
{ name: 'Ennedi', detail: 'Sandstone plateau cut by canyons.' },
{ name: 'Ouaddaï', detail: 'Highlands along the eastern border.' },
{ name: 'Guéra', detail: 'Granite hills in the centre.' },
{ name: 'Lake Chad basin', detail: 'Flat lowland around the lake.' },
{ name: 'Southern plains', detail: 'River plains of the Chari and Logone.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Mostly in the south.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national tree count was found. Acacias are widespread in the Sahel.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area, nearly all of it pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Oil', detail: 'Pumped from the south since 2003 and piped to Cameroon.' },
{ name: 'Gold', detail: 'Much of it dug by hand, especially in the north.' },
{ name: 'Livestock', detail: 'Huge herds of cattle, camels, sheep and goats.' },
{ name: 'Gum arabic', detail: 'Sap of acacia trees, sold abroad.' },
{ name: 'Natron', detail: 'Soda collected around Lake Chad.' },
{ name: 'Fish', detail: 'Caught in Lake Chad and the southern rivers.' },
] },
], landscapes: [
{ name: 'Tibesti Mountains', detail: 'Black volcanoes in the middle of the Sahara.' },
{ name: 'Ennedi Plateau', detail: 'Arches, pillars and painted rock shelters.' },
{ name: 'Lakes of Ounianga', detail: 'Coloured lakes among dunes and palms.' },
{ name: 'Bodélé hollow', detail: 'The bed of an ancient lake, now a dust bowl.' },
{ name: 'Lake Chad', detail: 'Shallow water, reed beds and floating islands.' },
{ name: 'Zakouma', detail: 'Savanna and pools crowded with wildlife.' },
], climateNormals: { city: 'N’Djamena', period: '1991–2020', source: { name: 'Climate normals, via Wikipedia: N’Djamena', url: 'https://en.wikipedia.org/wiki/N%27Djamena' },
highC: [32.7, 36.1, 39.9, 42.0, 41.2, 38.2, 34.1, 31.8, 34.0, 37.6, 37.1, 33.8],
lowC: [14.8, 17.7, 22.7, 26.1, 27.0, 25.7, 23.7, 22.9, 23.4, 22.9, 19.3, 15.6],
rainMm: [0, 0, 0.3, 10.3, 25.8, 51, 143.8, 174.4, 84.3, 20.3, 0.1, 0] } };
