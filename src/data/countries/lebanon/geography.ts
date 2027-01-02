import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Lebanon', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/le.json' };
const CLIMATE: Source = { name: 'Wikipedia: Climate of Lebanon', url: 'https://en.wikipedia.org/wiki/Climate_of_Lebanon' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A narrow strip on the eastern Mediterranean, with two mountain ranges and a long valley between them.', stats: [
{ ...shared['Area'], note: 'World Bank figure.' },
{ label: 'Neighbours', value: '2 borders', note: 'Syria and Israel.', confidence: 'official', source: FB },
{ label: 'Land border', value: '484 km', note: '403 km with Syria and 81 km with Israel.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '225 km', note: 'All on the Mediterranean.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '20,200 km²', note: 'Exclusive economic zone in the Mediterranean.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('LBN', 'In the north of the Mount Lebanon range.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Mediterranean.', confidence: 'official', source: FB },
longestRiver('LBN', 'Its length from source to sea.'),
] },
{ title: 'Climate', intro: 'Hot dry summers and mild wet winters on the coast, with heavy snow in the mountains.', stats: [
{ label: 'Type', value: 'Mediterranean, Mountain', note: 'Mediterranean (Csa) along the coast, colder in the mountains, drier in the northern Bekaa.', confidence: 'estimate', source: CLIMATE },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average over the whole country; the mountains get far more.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No verified national record was found.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No verified national record was found.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Earthquakes', note: 'Major faults run through the country. Floods, forest fires and dust storms also occur.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'Coast, mountain, valley and mountain again, from west to east.', stats: [
{ label: 'Mean elevation', value: '1,250 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Coastal plain', detail: 'A thin strip where the big cities lie.' },
{ name: 'Mount Lebanon', detail: 'The high range running the length of the country.' },
{ name: 'Bekaa Valley', detail: 'A high, fertile valley and the main farmland.' },
{ name: 'Anti-Lebanon', detail: 'The dry range along the Syrian border.' },
{ name: 'Mount Hermon', detail: 'A snowy massif in the southeast.' },
{ name: 'Southern hills', detail: 'Rolling uplands of Jabal Amel.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Pine, oak and juniper, with small surviving groves of cedar.' },
{ label: 'Commonest tree', value: 'Olive', note: 'The most widespread cultivated tree; no national tree count was found.', confidence: 'estimate', source: FB },
{ ...shared['Agricultural land'], note: 'Share of land area.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Water', detail: 'More rain and springs than most of the region.' },
{ name: 'Limestone', detail: 'Quarried for building and cement.' },
{ name: 'Arable land', detail: 'Rich soil in the Bekaa and along the coast.' },
{ name: 'Iron ore', detail: 'Small deposits.' },
{ name: 'Salt', detail: 'Gathered from coastal pans.' },
{ name: 'Offshore gas', detail: 'Sea blocks are being explored; none produces yet.' },
] },
], landscapes: [
{ name: 'Cedars of God', detail: 'An old grove of cedars high above Bsharri.' },
{ name: 'Qadisha Valley', detail: 'A deep gorge lined with monasteries.' },
{ name: 'Jeita Grotto', detail: 'Great limestone caves with an underground river.' },
{ name: 'Raouché rocks', detail: 'Sea stacks off the Beirut shore.' },
{ name: 'Shouf', detail: 'Wooded mountains with a large cedar reserve.' },
{ name: 'Bekaa vineyards', detail: 'Vines and fields between the two ranges.' },
{ name: 'Baatara sinkhole', detail: 'A waterfall dropping past natural stone bridges near Tannourine.' },
], climateNormals: { city: 'Beirut', period: 'Long-term', source: { name: 'Wikipedia: Beirut', url: 'https://en.wikipedia.org/wiki/Beirut' },
highC: [17.4, 17.5, 19.6, 22.6, 25.4, 27.9, 30.0, 30.7, 29.8, 27.5, 23.2, 19.4],
lowC: [11.2, 11.0, 12.6, 15.2, 18.2, 21.6, 24.0, 24.8, 23.7, 21.0, 16.3, 12.9],
rainMm: [154, 127, 84, 31, 11, 1, 0.3, 0, 5, 60, 115, 141] } };
