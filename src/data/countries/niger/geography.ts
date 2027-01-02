import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Niger', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ng.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A large landlocked country: desert in the north, savanna along the southern edge.', stats: [
{ ...shared['Area'], note: 'World Bank figure. The largest country in West Africa.' },
{ label: 'Neighbours', value: '7 borders', note: 'Algeria, Libya, Chad, Nigeria, Benin, Burkina Faso and Mali.', confidence: 'official', source: FB },
{ label: 'Land border', value: '5,834 km', note: 'The longest stretch, 1,608 km, is with Nigeria.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '0 km', note: 'Landlocked.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: 'None', note: 'It has no sea coast.', confidence: 'official', source: FB },
highestPoint('NER', 'In the Aïr Mountains.'),
{ label: 'Lowest point', value: '200 m', note: 'On the Niger River.', confidence: 'official', source: FB },
longestRiver('NER', 'Full length, from Guinea to the sea in Nigeria; it crosses only the southwest.'),
] },
{ title: 'Climate', intro: 'Hot and dry, with a short rainy season in the south from about June to September.', stats: [
{ label: 'Type', value: 'Desert, Semi-arid', note: 'Hot desert (BWh) over most of the country, semi-arid (BSh) in the south.', confidence: 'estimate', source: FB },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average over the whole country; the far south gets much more.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No confirmed national record was found. Hot-season afternoons often pass 45 °C.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No confirmed national record was found. Desert winter nights can be near freezing.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Drought', note: 'Failed rains bring hunger; floods and dust storms also strike.', confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'Mostly desert plains and dunes, with rugged mountains in the north.', stats: [
{ label: 'Mean elevation', value: '474 m', confidence: 'official', source: FB },
], items: [
{ name: 'Aïr Mountains', detail: 'Granite massifs rising out of the desert.' },
{ name: 'Ténéré', detail: 'A vast sea of sand and gravel.' },
{ name: 'Djado Plateau', detail: 'Remote sandstone tableland in the northeast.' },
{ name: 'Niger valley', detail: 'A green river corridor in the southwest.' },
{ name: 'Southern plains', detail: 'Flat to rolling savanna where most people live.' },
{ name: 'Lake Chad basin', detail: 'Low ground in the far southeast.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Very little; farmers also protect trees in their fields.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national tree count by species was found.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area, mostly grazing land.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Uranium', detail: 'Mined around Arlit since the 1970s.' },
{ name: 'Oil', detail: 'Pumped at Agadem and sent by pipeline to Benin.' },
{ name: 'Gold', detail: 'Industrial and small hand-dug mines.' },
{ name: 'Coal', detail: 'Mined near Tchirozérine to make power.' },
{ name: 'Salt', detail: 'Still gathered from desert pans at Bilma.' },
{ name: 'Phosphates and gypsum', detail: 'Deposits used little so far.' },
] },
], landscapes: [
{ name: 'Ténéré desert', detail: 'Dunes and empty plains crossed by salt caravans.' },
{ name: 'Aïr Mountains', detail: 'Dark peaks, gorges and oases.' },
{ name: 'Blue Mountains of Izouzaouène', detail: 'Pale marble ridges half buried in sand.' },
{ name: 'W National Park', detail: 'River-bend savanna with elephants and antelope.' },
{ name: 'Kaouar oases', detail: 'Date palms and salt pans around Bilma.' },
{ name: 'Lake Chad shores', detail: 'Shallow water and islands whose size changes with the rains.' },
], climateNormals: { city: 'Niamey', period: '1961–1990', source: { name: 'Climate normals, via Wikipedia: Niamey', url: 'https://en.wikipedia.org/wiki/Niamey' },
highC: [32.5, 35.7, 39.1, 40.9, 40.2, 37.2, 34.0, 33.0, 34.4, 37.8, 36.2, 33.3],
lowC: [16.1, 19.0, 22.9, 25.8, 27.7, 25.7, 24.1, 23.2, 23.9, 24.2, 19.5, 16.7],
rainMm: [0, 0, 4, 6, 35, 69, 154, 171, 92, 10, 1, 0] } };
