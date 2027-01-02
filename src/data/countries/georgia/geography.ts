import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Georgia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/gg.json' };
const TB: Source = { name: 'Wikipedia: Tbilisi', url: 'https://en.wikipedia.org/wiki/Tbilisi' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A mountain country between the Black Sea and the Caspian side of the Caucasus. About a fifth of it, Abkhazia and South Ossetia, is outside government control.', stats: [
{ ...shared['Area'], note: 'Includes Abkhazia and South Ossetia.' },
{ label: 'Neighbours', value: '4 borders', note: 'Russia, Azerbaijan, Armenia and Turkey.', confidence: 'official', source: FB },
{ label: 'Land border', value: '1,814 km', note: 'The longest stretch, 894 km, is with Russia.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '310 km', note: 'All on the Black Sea.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '22,900 km²', note: 'Exclusive economic zone in the Black Sea, including the waters off Abkhazia.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('GEO', 'On the Russian border, in Svaneti.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Black Sea coast.', confidence: 'official', source: FB },
longestRiver('GEO', 'Full length, from Turkey to the Caspian Sea; it is called the Mtkvari in Georgia.'),
] },
{ title: 'Climate', intro: 'Mild and very wet by the Black Sea, drier with hot summers in the east, and cold in the high mountains.', stats: [
{ label: 'Type', value: 'Subtropical, Continental, Mountain', note: 'Humid subtropical in the west, drier and more continental in the east, alpine in the Caucasus.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Georgia', url: 'https://en.wikipedia.org/wiki/Geography_of_Georgia_(country)' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory, mountains included.' },
{ ...shared['Rainfall'], note: 'Average over the whole country; the western coast gets far more.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No checked national record was found. Tbilisi has reached 42.0 °C.', confidence: 'unavailable', source: TB },
{ label: 'Record low', value: 'No comparable figure', note: 'No checked national record was found. Tbilisi has fallen to −24.4 °C.', confidence: 'unavailable', source: TB },
{ label: 'Main hazard', value: 'Earthquakes', note: 'Floods, landslides and avalanches also strike the mountain valleys.', confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'The Greater Caucasus in the north, the Lesser Caucasus in the south and lowlands between.', stats: [
{ label: 'Mean elevation', value: '1,432 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Greater Caucasus', detail: 'High peaks and glaciers along the Russian border.' },
{ name: 'Lesser Caucasus', detail: 'Lower ranges across the south.' },
{ name: 'Colchis lowland', detail: 'Wet plain opening to the Black Sea.' },
{ name: 'Kura valley', detail: 'The eastern river basin, home to Tbilisi.' },
{ name: 'Likhi Range', detail: 'The ridge that divides west from east.' },
{ name: 'Javakheti plateau', detail: 'A high volcanic tableland with lakes.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Mostly on mountain slopes.' },
{ label: 'Commonest tree', value: 'Oriental beech', note: 'Beech forests are the most widespread.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Georgia', url: 'https://en.wikipedia.org/wiki/Geography_of_Georgia_(country)' } },
{ ...shared['Agricultural land'], note: 'Share of land area, mostly pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Water power', detail: 'Fast mountain rivers drive most of the electricity.' },
{ name: 'Manganese', detail: 'Mined around Chiatura since the 19th century.' },
{ name: 'Copper and gold', detail: 'Mined in the Bolnisi district.' },
{ name: 'Timber', detail: 'Large natural mountain forests.' },
{ name: 'Mineral water', detail: 'Springs such as Borjomi.' },
{ name: 'Fertile valleys', detail: 'Vines, citrus, hazelnuts and tea.' },
] },
], landscapes: [
{ name: 'Svaneti', detail: 'Glaciers, peaks and stone towers.' },
{ name: 'Kazbegi', detail: 'A church on a hill below the great cone of Mount Kazbek.' },
{ name: 'Kakheti vineyards', detail: 'The main wine country, facing the Caucasus.' },
{ name: 'Colchic forests', detail: 'Ancient rainforest and wetlands by the Black Sea.' },
{ name: 'David Gareja', detail: 'Bare, banded hills of the semi-desert east.' },
{ name: 'Tusheti', detail: 'Remote high villages reached by a steep pass.' },
{ name: 'Martvili Canyon', detail: 'A green gorge with turquoise water.' },
], climateNormals: { city: 'Tbilisi', period: '1991–2020', source: TB,
highC: [6.9, 8.4, 13.2, 18.6, 23.7, 28.5, 31.5, 31.9, 26.2, 20.0, 12.6, 8.1],
lowC: [-0.6, 0.2, 4.0, 8.4, 13.2, 17.3, 20.4, 20.3, 15.9, 11.0, 4.7, 1.2],
rainMm: [16, 18, 29, 64, 83, 84, 42, 39, 35, 46, 34, 21] } };
