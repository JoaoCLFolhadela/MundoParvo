import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Dominican Republic', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/dr.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'The eastern part of Hispaniola, with 31 provinces and a capital district.', stats: [
{ ...shared['Area'], note: 'World Bank surface figure. The second largest country in the Caribbean, after Cuba.' },
{ label: 'Neighbours', value: '1 border', note: 'Haiti, to the west.', confidence: 'official', source: FB },
{ label: 'Land border', value: '376 km', note: 'All with Haiti.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '1,288 km', note: 'Atlantic to the north, Caribbean Sea to the south.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '351,800 km²', note: 'Exclusive economic zone.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('DOM', 'In the Cordillera Central.'),
{ label: 'Lowest point', value: '−46 m', note: 'Lake Enriquillo, a salt lake in the southwest.', confidence: 'official', source: FB },
longestRiver('DOM', 'Full length. It rises in the Dominican mountains and runs mostly through Haiti.'),
] },
{ title: 'Climate', intro: 'Warm all year, with rain that varies greatly between the wet northeast and the dry southwest.', stats: [
{ label: 'Type', value: 'Tropical savanna, Tropical rainforest, Tropical monsoon', note: 'Savanna (Aw) over much of the land, rainforest and monsoon in the northeast; dry valleys in the southwest and cool highlands.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of the Dominican Republic', url: 'https://en.wikipedia.org/wiki/Geography_of_the_Dominican_Republic#Climate' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: '43.0 °C', year: '1954', note: 'Mao, in the northwest, 31 August 1954.', confidence: 'official', source: { name: 'Diario Libre, citing Onamet', url: 'https://www.diariolibre.com/actualidad/medioambiente/conoce-donde-se-han-dado-las-temperaturas-mas-calurosas-y-mas-frias-del-pais-MK10835180' } },
{ label: 'Record low', value: '−7.0 °C', note: 'Valle Nuevo, a high plateau. Official town records are milder.', confidence: 'estimate', source: { name: 'Wikipedia: Valle Nuevo National Park', url: 'https://en.wikipedia.org/wiki/Valle_Nuevo_National_Park' } },
{ label: 'Main hazard', value: 'Hurricanes', note: 'The season runs from June to November. Floods, droughts and earthquakes also strike.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'Parallel mountain ranges with fertile and dry valleys between them.', stats: [
{ label: 'Mean elevation', value: '424 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Cordillera Central', detail: 'The great spine of the island, with the highest peaks.' },
{ name: 'Cibao Valley', detail: 'Broad farmland in the north, around Santiago.' },
{ name: 'Northern range', detail: 'The Cordillera Septentrional along the Atlantic side.' },
{ name: 'Enriquillo basin', detail: 'A sunken, dry trough below sea level.' },
{ name: 'Eastern plains', detail: 'Low flat land of cane fields and resorts.' },
{ name: 'Samaná peninsula', detail: 'A green, hilly arm reaching into the Atlantic.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'From rainforest to pine woods and dry scrub.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national count of trees by species was found. Hispaniolan pine dominates the high mountains.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Crops and pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Gold', detail: 'Mined mainly at Pueblo Viejo.' },
{ name: 'Silver', detail: 'Recovered along with the gold.' },
{ name: 'Nickel', detail: 'Ferronickel deposits near Bonao.' },
{ name: 'Larimar', detail: 'A blue stone from Barahona.' },
{ name: 'Amber', detail: 'Fossil resin from the northern hills.' },
{ name: 'Farmland', detail: 'Sugar cane, cocoa, tobacco, bananas and rice.' },
] },
], landscapes: [
{ name: 'Pico Duarte', detail: 'Pine-clad summit reached on foot or by mule.' },
{ name: 'Lake Enriquillo', detail: 'Salt lake with crocodiles and iguanas.' },
{ name: 'Valle Nuevo', detail: 'Cold high plateau where frost forms.' },
{ name: 'Los Haitises', detail: 'Forested limestone knobs rising from a bay with mangroves.' },
{ name: 'Samaná Bay', detail: 'Winter gathering place of humpback whales.' },
{ name: 'Bahía de las Águilas', detail: 'A long empty beach in the far southwest.' },
{ name: 'Saona Island', detail: 'Palm beaches and shallows off the southeast.' },
{ name: 'Constanza', detail: 'A cool mountain valley of vegetable fields.' },
], climateNormals: { city: 'Santo Domingo', period: '1991–2020', source: { name: 'NOAA normals, via Wikipedia: Santo Domingo', url: 'https://en.wikipedia.org/wiki/Santo_Domingo' },
highC: [30.0, 30.0, 30.5, 30.9, 31.3, 31.9, 32.2, 32.3, 32.4, 32.0, 31.3, 30.6],
lowC: [21.2, 21.2, 21.7, 22.5, 23.5, 24.2, 24.2, 24.3, 24.1, 23.8, 22.9, 21.9],
rainMm: [68, 59, 54, 86, 151, 119, 157, 195, 192, 177, 148, 77] } };
