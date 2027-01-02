import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Armenia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/am.json' };
const YER: Source = { name: 'Wikipedia: Yerevan climate', url: 'https://en.wikipedia.org/wiki/Yerevan' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A landlocked highland in the Lesser Caucasus.', stats: [
{ ...shared['Area'], note: 'World Bank figure, including Lake Sevan.' },
{ label: 'Neighbours', value: '4 borders', note: 'Georgia, Azerbaijan, Iran and Turkey. The borders with Turkey and Azerbaijan have long been closed.', confidence: 'official', source: FB },
{ label: 'Land border', value: '1,570 km', note: 'The longest stretch, 996 km, is with Azerbaijan.', confidence: 'official', source: FB },
{ label: 'Coastline', value: 'None', note: 'Landlocked.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: 'None', note: 'Landlocked.', confidence: 'official', source: FB },
highestPoint('ARM', 'An extinct volcano northwest of Yerevan.'),
{ label: 'Lowest point', value: '400 m', note: 'On the Debed River in the north.', confidence: 'official', source: FB },
longestRiver('ARM', 'Full length, to the Caspian basin; it forms Armenia’s borders with Turkey and Iran.'),
] },
{ title: 'Climate', intro: 'Hot, dry summers in the valleys and long, cold winters on the heights.', stats: [
{ label: 'Type', value: 'Continental, Semi-arid, Mountain', note: 'Continental over much of the country, semi-arid (BSk) in the Ararat valley, mountain climate on the high ground.', confidence: 'estimate', source: FB },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: '43.7 °C', year: '2018', note: 'Yerevan, July 2018; Meghri has reached the same.', confidence: 'estimate', source: YER },
{ label: 'Record low', value: 'No comparable figure', note: 'No confirmed national record was found. Yerevan has fallen to −28.3 °C.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Earthquakes', note: 'The 1988 Spitak earthquake killed about 25,000 people. Droughts also strike.', confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'Mountains, high plateaus and deep gorges.', stats: [
{ label: 'Mean elevation', value: '1,792 m', confidence: 'official', source: FB },
], items: [
{ name: 'Lesser Caucasus', detail: 'Mountain ranges across the north and east.' },
{ name: 'Ararat plain', detail: 'The fertile valley of the Aras, the main farmland.' },
{ name: 'Aragats massif', detail: 'A broad volcano with four summits.' },
{ name: 'Geghama Highlands', detail: 'A volcanic plateau west of Lake Sevan.' },
{ name: 'Sevan basin', detail: 'A high bowl holding the great lake.' },
{ name: 'Syunik', detail: 'The rugged, gorge-cut south.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Mostly in the northeast and southeast.' },
{ label: 'Commonest tree', value: 'Oak', note: 'Oak and beech make up most of the forests.', confidence: 'estimate', source: FB },
{ ...shared['Agricultural land'], note: 'Share of land area, mostly pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Copper', detail: 'Mined mainly in Syunik and Lori.' },
{ name: 'Molybdenum', detail: 'A leading export, from the Kajaran mine.' },
{ name: 'Gold', detail: 'Mined in several places.' },
{ name: 'Zinc and lead', detail: 'Smaller deposits.' },
{ name: 'Building stone', detail: 'Coloured tuff, basalt and pumice.' },
{ name: 'Mineral water', detail: 'Springs such as those of Jermuk.' },
] },
], landscapes: [
{ name: 'Lake Sevan', detail: 'A deep blue lake about 1,900 metres up.' },
{ name: 'Mount Aragats', detail: 'Summer meadows and crater peaks.' },
{ name: 'Debed Canyon', detail: 'A wooded gorge lined with old monasteries.' },
{ name: 'Vorotan Gorge', detail: 'The deep valley below Tatev.' },
{ name: 'Dilijan forests', detail: 'Green, misty hills in a national park.' },
{ name: 'Azat Valley', detail: 'Cliffs of basalt columns near Garni.' },
{ name: 'Ararat plain', detail: 'Orchards and vineyards facing the great mountain.' },
{ name: 'Jermuk', detail: 'A spa town with hot springs and a waterfall.' },
], climateNormals: { city: 'Yerevan', period: '1991–2020', source: YER,
highC: [1.7, 6.3, 13.7, 19.8, 25.1, 30.9, 34.5, 34.4, 29.2, 21.6, 12.8, 4.2],
lowC: [-7.8, -5.4, 0.9, 6.4, 10.8, 15.1, 19.1, 18.9, 13.2, 7.1, 0.1, -4.9],
rainMm: [21, 21, 60, 56, 47, 24, 17, 10, 10, 51, 25, 21] } };
