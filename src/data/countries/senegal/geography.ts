import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Senegal', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/sg.json' };
const DAKAR: Source = { name: 'NOAA 1991–2020 normals, via Wikipedia: Dakar', url: 'https://en.wikipedia.org/wiki/Dakar' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Fourteen regions at the western end of Africa, with The Gambia cutting deep into the south.', stats: [
{ ...shared['Area'], note: 'World Bank figure.' },
{ label: 'Neighbours', value: '5 borders', note: 'Mauritania, Mali, Guinea, Guinea-Bissau and The Gambia.', confidence: 'official', source: FB },
{ label: 'Land border', value: '2,684 km', note: 'The longest stretches are with The Gambia and Mauritania.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '531 km', note: 'All on the Atlantic.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '158,900 km²', note: 'Exclusive economic zone in the Atlantic, known for rich fishing.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('SEN', 'In the hills of the far southeast.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Atlantic coast.', confidence: 'official', source: FB },
longestRiver('SEN', 'Full length; only part of it touches Senegal.'),
] },
{ title: 'Climate', intro: 'Hot, with a single rainy season from about June to October that grows wetter southwards.', stats: [
{ label: 'Type', value: 'Semi-arid, Tropical savanna', note: 'Semi-arid (BSh) across the north and centre, savanna (Aw) in the south, and near desert in the far north.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Senegal', url: 'https://en.wikipedia.org/wiki/Geography_of_Senegal' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No checked national record was found.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No checked national record was found.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Drought', note: 'Low ground also floods in the rainy season, and the coast is eroding.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'Mostly low, rolling plains, rising to foothills in the southeast.', stats: [
{ label: 'Mean elevation', value: '69 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Cap-Vert peninsula', detail: 'A volcanic headland where Dakar stands.' },
{ name: 'Senegal River valley', detail: 'A green floodplain along the northern border.' },
{ name: 'Ferlo', detail: 'Dry grazing land in the north interior.' },
{ name: 'Groundnut basin', detail: 'Farmed plains of the west centre.' },
{ name: 'Casamance', detail: 'The wet, wooded south beyond The Gambia.' },
{ name: 'Southeastern foothills', detail: 'The only real high ground, near Guinea.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Much of it is open woodland.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No tree count by species was found. The baobab is the best known.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area, much of it pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Phosphates', detail: 'Mined for fertiliser, a long-standing export.' },
{ name: 'Gold', detail: 'Mined in the southeast.' },
{ name: 'Fish', detail: 'Rich Atlantic waters feed the country and supply exports.' },
{ name: 'Oil and gas', detail: 'New offshore fields began producing in 2024 and after.' },
{ name: 'Zircon', detail: 'Taken from mineral sands along the coast.' },
{ name: 'Iron ore', detail: 'Deposits in the southeast, not yet much mined.' },
] },
], landscapes: [
{ name: 'Sahel plains', detail: 'Thorny grassland of the north.' },
{ name: 'Baobab country', detail: 'Giant trees dotted over the western plains.' },
{ name: 'Saloum Delta', detail: 'Mangroves, creeks and shell islands.' },
{ name: 'Casamance', detail: 'Rice fields, palms and forest in the south.' },
{ name: 'Lompoul dunes', detail: 'A small sea of sand near the coast.' },
{ name: 'Pink Lake', detail: 'A salt lake behind dunes near Dakar.' },
{ name: 'Djoudj wetlands', detail: 'River-delta waters full of pelicans.' },
], climateNormals: { city: 'Dakar', period: '1991–2020', source: DAKAR,
highC: [25.9, 25.2, 25.2, 25.0, 26.2, 28.7, 30.1, 30.5, 30.9, 31.3, 30.1, 27.9],
lowC: [18.6, 18.0, 18.4, 19.1, 20.7, 23.6, 25.2, 25.4, 25.2, 25.5, 23.5, 21.0],
rainMm: [1, 0, 0, 0, 0, 7, 53, 166, 138, 26, 0, 0] } };
