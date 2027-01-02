import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Zimbabwe', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/zi.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A landlocked plateau between the Zambezi and Limpopo rivers.', stats: [
{ ...shared['Area'], note: 'World Bank figure.' },
{ label: 'Neighbours', value: '4 borders', note: 'Mozambique, Zambia, Botswana and South Africa.', confidence: 'official', source: FB },
{ label: 'Land border', value: '3,229 km', note: 'The longest stretch, 1,402 km, is with Mozambique.', confidence: 'official', source: FB },
{ label: 'Coastline', value: 'None', note: 'The country is landlocked.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: 'None', note: 'With no coast there is no sea zone.', confidence: 'official', source: FB },
highestPoint('ZWE', 'In the Eastern Highlands.'),
{ label: 'Lowest point', value: '162 m', note: 'Where the Runde and Save rivers meet, in the southeast.', confidence: 'official', source: FB },
longestRiver('ZWE', 'Full length; it forms the northern border.'),
] },
{ title: 'Climate', intro: 'A tropical country cooled by height, with summer rains from November to March and a long dry winter.', stats: [
{ label: 'Type', value: 'Semi-arid, Subtropical, Oceanic', note: 'Dry steppe (BSh) in the south and west, mild wet summers (Cwa) in the north, and cooler highlands (Cwb) down the middle.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Zimbabwe', url: 'https://en.wikipedia.org/wiki/Geography_of_Zimbabwe' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No well documented national record was found.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No well documented national record was found.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Drought', note: 'The 2024 drought led to a national state of disaster. Cyclones sometimes reach the east.', confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'A high central plateau falling to river lowlands, with mountains along the eastern edge.', stats: [
{ label: 'Mean elevation', value: '961 m', confidence: 'official', source: FB },
], items: [
{ name: 'Highveld', detail: 'The high central spine where most large towns lie.' },
{ name: 'Middleveld', detail: 'Broad slopes on either side of the spine.' },
{ name: 'Lowveld', detail: 'Hot, dry plains toward the Limpopo and Save.' },
{ name: 'Eastern Highlands', detail: 'Misty mountains on the Mozambican border.' },
{ name: 'Zambezi valley', detail: 'A deep, hot trough in the north.' },
{ name: 'Great Dyke', detail: 'A long, narrow ridge of mineral-rich rock.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Mostly open woodland.' },
{ label: 'Commonest tree', value: 'Mopane', note: 'Dominates the hot lowlands; miombo woodland of several species covers much of the plateau.', confidence: 'estimate', source: { name: 'Wikipedia: Colophospermum mopane', url: 'https://en.wikipedia.org/wiki/Colophospermum_mopane' } },
{ ...shared['Agricultural land'], note: 'Share of land area, mostly pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Platinum', detail: 'Rich seams along the Great Dyke.' },
{ name: 'Gold', detail: 'A leading export, from large and small mines.' },
{ name: 'Lithium', detail: 'Among Africa’s main producers.' },
{ name: 'Chromium', detail: 'Large reserves of chrome ore.' },
{ name: 'Coal', detail: 'Mined at Hwange in the west.' },
{ name: 'Diamonds', detail: 'Fields at Marange in the east.' },
] },
], landscapes: [
{ name: 'Victoria Falls', detail: 'The Zambezi drops in a curtain of spray.' },
{ name: 'Lake Kariba', detail: 'A vast reservoir with drowned trees and hippos.' },
{ name: 'Matobo Hills', detail: 'Balancing granite boulders and rock paintings.' },
{ name: 'Mana Pools', detail: 'River floodplain crowded with wildlife in the dry season.' },
{ name: 'Hwange', detail: 'Open country known for great elephant herds.' },
{ name: 'Nyanga', detail: 'Cool mountains, waterfalls and old stone ruins.' },
{ name: 'Chimanimani', detail: 'Rugged quartzite peaks by the Mozambican border.' },
{ name: 'Gonarezhou', detail: 'Red sandstone cliffs above the Runde River.' },
], climateNormals: { city: 'Harare', period: '1961–1990', source: { name: 'Climate table in Wikipedia: Harare', url: 'https://en.wikipedia.org/wiki/Harare' },
highC: [26.2, 26.0, 26.2, 25.6, 23.8, 21.8, 21.6, 24.1, 28.4, 28.8, 27.6, 26.3],
lowC: [15.8, 15.7, 14.5, 12.5, 9.3, 6.8, 6.5, 8.5, 11.7, 14.5, 15.5, 15.8],
rainMm: [191, 176, 99, 37, 7, 2, 2, 3, 7, 40, 93, 183] } };
