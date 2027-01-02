import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Ethiopia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/et.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A high, mountainous land in the Horn of Africa, without a coast since Eritrea became independent in 1993.', stats: [
{ ...shared['Area'], note: 'World Bank figure. Part of the border with Somalia has never been fixed.' },
{ label: 'Neighbours', value: '6 borders', note: 'Eritrea, Djibouti, Somalia, Kenya, South Sudan and Sudan.', confidence: 'official', source: FB },
{ label: 'Land border', value: '5,925 km', note: 'The longest stretch, 1,640 km, is with Somalia.', confidence: 'official', source: FB },
{ label: 'Coastline', value: 'None', note: 'Most sea trade passes through Djibouti.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: 'None', note: 'Landlocked.', confidence: 'official', source: FB },
highestPoint('ETH', 'In the Simien Mountains.'),
{ label: 'Lowest point', value: '−125 m', note: 'In the Danakil Depression, below sea level.', confidence: 'official', source: FB },
longestRiver('ETH', 'Full length; it rises in Ethiopia and runs into Somalia.'),
] },
{ title: 'Climate', intro: 'Height rules the weather: mild highlands, hot lowlands, and rains that peak in the northern summer.', stats: [
{ label: 'Type', value: 'Tropical savanna, Oceanic, Semi-arid', note: 'Savanna (Aw) in the west, mild highland climate (Cwb) in the centre, dry steppe and desert in the east and northeast.', confidence: 'estimate', source: { name: 'Wikipedia: Climate of Ethiopia', url: 'https://en.wikipedia.org/wiki/Climate_of_Ethiopia' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No verified national record is published.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No verified national record is published.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Drought', note: 'Repeated droughts hit farmers and herders. Floods, earthquakes and volcanoes also occur.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'A great plateau split in two by the Rift Valley.', stats: [
{ label: 'Mean elevation', value: '1,330 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Western highlands', detail: 'High plateaus cut by deep gorges, including that of the Blue Nile.' },
{ name: 'Eastern highlands', detail: 'The Bale and Harar uplands, east of the rift.' },
{ name: 'Great Rift Valley', detail: 'A long trough with a chain of lakes.' },
{ name: 'Danakil Depression', detail: 'Salt flats and volcanoes, among the hottest places lived in.' },
{ name: 'Ogaden lowlands', detail: 'Dry plains sloping towards Somalia.' },
{ name: 'Western lowlands', detail: 'Warm, wet country along the Sudanese borders.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Highland forests have shrunk over centuries of farming.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national tree count by species was found.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area, about half of it pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Water', detail: 'The highlands feed the Blue Nile and many other rivers.' },
{ name: 'Gold', detail: 'A leading mineral export.' },
{ name: 'Potash', detail: 'Deposits in the Danakil Depression.' },
{ name: 'Natural gas', detail: 'Reserves in the Ogaden.' },
{ name: 'Coffee forests', detail: 'Wild Arabica coffee still grows in the southwest.' },
{ name: 'Geothermal heat', detail: 'Hot ground along the Rift Valley.' },
] },
], landscapes: [
{ name: 'Simien Mountains', detail: 'Cliffs and peaks where geladas graze.' },
{ name: 'Bale Mountains', detail: 'High moorland, home of the Ethiopian wolf.' },
{ name: 'Lake Tana', detail: 'The large lake where the Blue Nile starts, with island monasteries.' },
{ name: 'Blue Nile Falls', detail: 'A broad fall below Lake Tana.' },
{ name: 'Danakil', detail: 'Coloured hot springs at Dallol and the lava of Erta Ale.' },
{ name: 'Omo Valley', detail: 'A river valley of many peoples and early human fossils.' },
], climateNormals: { city: 'Addis Ababa', period: '1991–2020', source: { name: 'Météo Climat normals, via Wikipedia: Addis Ababa', url: 'https://en.wikipedia.org/wiki/Addis_Ababa' },
highC: [23.9, 25.3, 25.8, 25.4, 25.3, 23.6, 21.2, 20.9, 21.9, 23.3, 23.3, 23.1],
lowC: [8.6, 9.9, 11.6, 12.2, 12.2, 11.7, 11.9, 11.8, 11.3, 9.7, 8.3, 7.5],
rainMm: [13, 34, 66, 91, 76, 119, 238, 242, 132, 32, 5, 8] } };
