import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Paraguay', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/pa.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Seventeen departments and the capital, split by the Paraguay River into a green east and the dry Chaco in the west.', stats: [
{ ...shared['Area'], note: 'World Bank figure.' },
{ label: 'Neighbours', value: '3 borders', note: 'Argentina, Brazil and Bolivia.', confidence: 'official', source: FB },
{ label: 'Land border', value: '4,655 km', note: 'The longest stretch, 2,531 km, is with Argentina.', confidence: 'official', source: FB },
{ label: 'Coastline', value: 'None', note: 'Landlocked. Rivers carry much of its trade to the Atlantic.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: 'None', note: 'No sea coast.', confidence: 'official', source: FB },
highestPoint('PRY', 'In the east of the country; surveys disagree on which hill is highest.'),
{ label: 'Lowest point', value: '46 m', note: 'Where the Paraguay River meets the Paraná.', confidence: 'official', source: FB },
longestRiver('PRY', 'Full length; it forms part of the eastern and southern borders.'),
] },
{ title: 'Climate', intro: 'Warm all year: humid in the east, much drier in the west, with sudden cold snaps in winter.', stats: [
{ label: 'Type', value: 'Subtropical, Tropical savanna, Semi-arid', note: 'Humid subtropical (Cfa) in the east, savanna in the centre and north, semi-arid in the far western Chaco.', confidence: 'estimate', source: { name: 'Wikipedia: Climate of Paraguay', url: 'https://en.wikipedia.org/wiki/Climate_of_Paraguay' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average over the whole country; the east gets far more than the west.' },
{ label: 'Record high', value: '46.4 °C', note: 'Mariscal Estigarribia, in the Chaco.', confidence: 'estimate', source: { name: 'Wikipedia: Mariscal Estigarribia', url: 'https://en.wikipedia.org/wiki/Mariscal_Estigarribia' } },
{ label: 'Record low', value: 'No comparable figure', note: 'No confirmed national record was found.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Floods', note: 'Rivers can stay high for months. Drought and fires strike the Chaco.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'Wooded hills and grassland in the east; a vast flat plain in the west.', stats: [
{ label: 'Mean elevation', value: '178 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Gran Chaco', detail: 'A flat plain of thorn forest and marsh covering most of the west.' },
{ name: 'Paraná Plateau', detail: 'Raised red-soil country in the far east.' },
{ name: 'Central hills', detail: 'Low wooded ranges such as the Ybytyruzú.' },
{ name: 'Amambay Range', detail: 'A low ridge along the Brazilian border in the northeast.' },
{ name: 'Ñeembucú wetlands', detail: 'Low, waterlogged plains in the southwest.' },
{ name: 'Paraguay River valley', detail: 'A broad flood plain that divides the country.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Much forest has been cleared for soybeans and cattle.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national count of tree species was found.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area, mostly pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Hydropower', detail: 'Itaipu and Yacyretá, both shared with a neighbour.' },
{ name: 'Fertile soil', detail: 'Red earth in the east grows soybeans and maize.' },
{ name: 'Pasture', detail: 'Cattle ranching supports a large beef trade.' },
{ name: 'Timber', detail: 'Hardwoods and newer eucalyptus plantations.' },
{ name: 'Limestone', detail: 'Quarried in the north for cement and lime.' },
{ name: 'Groundwater', detail: 'Part of the great Guarani Aquifer.' },
] },
], landscapes: [
{ name: 'Dry Chaco', detail: 'Thorn forest with bottle trees, peccaries and jaguars.' },
{ name: 'Pantanal', detail: 'A corner of the great wetland in the far north.' },
{ name: 'Atlantic Forest', detail: 'Rich eastern woodland, now much reduced.' },
{ name: 'Palm savanna', detail: 'Fan palms over wet grassland along the Paraguay River.' },
{ name: 'Monday Falls', detail: 'Waterfalls near Ciudad del Este.' },
{ name: 'Lake Ypacaraí', detail: 'A well-loved lake near Asunción, celebrated in song.' },
{ name: 'Cerro Corá', detail: 'Rocky hills and forest where the great war ended.' },
], climateNormals: { city: 'Asunción', period: '1991–2020', source: { name: 'WMO normals, via Wikipedia: Asunción', url: 'https://en.wikipedia.org/wiki/Asunci%C3%B3n' },
highC: [34.0, 33.0, 31.9, 29.2, 24.9, 23.5, 21.9, 26.2, 27.9, 30.1, 31.2, 32.8],
lowC: [23.1, 22.5, 21.5, 18.9, 15.5, 14.2, 13.6, 14.6, 16.5, 19.5, 20.3, 22.2],
rainMm: [132.6, 146.4, 131.3, 151.7, 134.1, 70.7, 48.2, 38.7, 79.2, 157.9, 195.0, 176.5] } };
