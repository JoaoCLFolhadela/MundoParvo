import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Benin', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/bn.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A narrow country running north from the Gulf of Guinea to the Niger River.', stats: [
{ ...shared['Area'], note: 'World Bank figure.' },
{ label: 'Neighbours', value: '4 borders', note: 'Togo, Burkina Faso, Niger and Nigeria.', confidence: 'official', source: FB },
{ label: 'Land border', value: '2,123 km', note: 'The longest stretch, 809 km, is with Nigeria.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '121 km', note: 'A sandy shore backed by lagoons.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '35,600 km²', note: 'Exclusive economic zone in the Gulf of Guinea.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('BEN', 'In the hills of the north-west, near the Togo border.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Atlantic coast.', confidence: 'official', source: FB },
longestRiver('BEN', 'Full length; it forms the border with Niger.'),
] },
{ title: 'Climate', intro: 'Hot all year: two rainy seasons on the coast, one in the drier north.', stats: [
{ label: 'Type', value: 'Tropical savanna, Semi-arid', note: 'Savanna over almost all of the country, turning drier towards the far north.', confidence: 'estimate', source: FB },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No confirmed national record was found.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No confirmed national record was found.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Floods', note: 'Heavy rains flood the south; in 2010 whole districts were under water. The dusty harmattan wind blows in the north from December to March.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'A low sandy coast, then plateaus and plains rising to hills in the north-west.', stats: [
{ label: 'Mean elevation', value: '273 m', confidence: 'official', source: FB },
], items: [
{ name: 'Coastal strip', detail: 'Sandbars, lagoons and no natural harbour.' },
{ name: 'La Lama depression', detail: 'A marshy belt of heavy clay north of the coast.' },
{ name: 'Southern plateaus', detail: 'Red-soil farmland split by river valleys.' },
{ name: 'Central hills', detail: 'Rounded granite hills around Dassa.' },
{ name: 'Atakora range', detail: 'Old hills in the north-west with the highest ground.' },
{ name: 'Niger plains', detail: 'Land sloping down to the river in the north-east.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Much of it is open wooded savanna.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national tree count was found.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Cotton', detail: 'The leading cash crop, grown mostly in the north.' },
{ name: 'Oil palm', detail: 'Long the wealth of the southern plateaus.' },
{ name: 'Cashews', detail: 'A fast-growing crop of the centre.' },
{ name: 'Limestone', detail: 'Quarried for cement.' },
{ name: 'Marble', detail: 'Deposits in the centre of the country.' },
{ name: 'Offshore oil', detail: 'Small fields off the coast.' },
] },
], landscapes: [
{ name: 'Lake Nokoué', detail: 'Broad lagoon with the stilt village of Ganvié.' },
{ name: 'Pendjari', detail: 'Savanna park with elephants and lions.' },
{ name: 'Atakora hills', detail: 'Green ridges and mud tower houses.' },
{ name: 'Tanougou Falls', detail: 'Cascades and pools at the foot of the Atakora.' },
{ name: 'Dassa hills', detail: 'Granite domes rising from the plain.' },
{ name: 'Grand-Popo coast', detail: 'Palms, surf and the mouth of the Mono River.' },
{ name: 'Ouémé valley', detail: 'Floodplain of the longest river inside the country.' },
], climateNormals: { city: 'Cotonou', period: '1991–2020', source: { name: 'Wikipedia: Cotonou, climate table', url: 'https://en.wikipedia.org/wiki/Cotonou' },
highC: [31.6, 32.2, 32.3, 32.0, 31.3, 29.6, 28.5, 28.2, 29.0, 30.1, 31.6, 31.9],
lowC: [24.4, 26.0, 26.8, 26.3, 25.4, 24.5, 24.4, 24.1, 24.3, 24.5, 25.3, 24.9],
rainMm: [19, 38, 81, 126, 213, 333, 135, 39, 135, 165, 44, 12] } };
