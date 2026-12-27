import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: New Zealand', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nz.json' };
const CLIMATE: Source = { name: 'Wikipedia: Climate of New Zealand', url: 'https://en.wikipedia.org/wiki/Climate_of_New_Zealand' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Two main islands, the North and the South, and many small ones in the South Pacific.', stats: [
{ ...shared['Area'], note: 'World Bank figure.' },
{ label: 'Neighbours', value: 'None', note: 'No land borders. Australia lies across the Tasman Sea.', confidence: 'official', source: FB },
{ label: 'Land border', value: '0 km', confidence: 'official', source: FB },
{ label: 'Coastline', value: '15,134 km', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '6.72M km²', note: 'Exclusive economic zones, including the waters around outlying islands and related territories.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('NZL', 'Also called Mount Cook, in the Southern Alps.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Pacific coast.', confidence: 'official', source: FB },
longestRiver('NZL', 'It flows from Lake Taupō to the Tasman Sea.'),
] },
{ title: 'Climate', intro: 'Mild and windy, wetter in the west, with colder mountains and drier eastern plains.', stats: [
{ label: 'Type', value: 'Oceanic, Mountain', note: 'Mild oceanic (Cfb) over most of the land; warmer in the far north and alpine in the Southern Alps.', confidence: 'estimate', source: CLIMATE },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: '42.4 °C', year: '1973', note: 'Rangiora, Canterbury, February 1973.', confidence: 'official', source: CLIMATE },
{ label: 'Record low', value: '−25.6 °C', year: '1903', note: 'Ranfurly, Otago, July 1903.', confidence: 'official', source: CLIMATE },
{ label: 'Main hazard', value: 'Earthquakes', note: 'The 2011 Christchurch earthquake killed 185 people. Volcanoes and floods also strike.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'Mostly hills and mountains, with volcanoes in the north and large coastal plains.', stats: [
{ label: 'Mean elevation', value: '388 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Southern Alps', detail: 'A high chain running down the South Island.' },
{ name: 'Volcanic Plateau', detail: 'Active volcanoes and hot springs in the central North Island.' },
{ name: 'Canterbury Plains', detail: 'Wide flat farmland in the east of the South Island.' },
{ name: 'Fiordland', detail: 'Deep sea inlets carved by glaciers.' },
{ name: 'North Island ranges', detail: 'A spine of hills from Wellington towards East Cape.' },
{ name: 'Waikato lowlands', detail: 'Rich river plains given to dairy farming.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Native forest and planted pine together.' },
{ label: 'Commonest tree', value: 'Radiata pine', note: 'A Californian pine (Pinus radiata), by far the main tree of the planted forests.', confidence: 'estimate', source: { name: 'Wikipedia: Forestry in New Zealand', url: 'https://en.wikipedia.org/wiki/Forestry_in_New_Zealand' } },
{ ...shared['Agricultural land'], note: 'Share of land area, mostly pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Pasture', detail: 'Grass that feeds the dairy cows, sheep and cattle.' },
{ name: 'Timber', detail: 'Large pine plantations.' },
{ name: 'Water power', detail: 'Rivers and lakes that drive hydro stations.' },
{ name: 'Geothermal heat', detail: 'Underground steam used for electricity.' },
{ name: 'Fisheries', detail: 'Rich waters in a very large sea zone.' },
{ name: 'Gold and ironsand', detail: 'Mined in several places, with coal and limestone.' },
] },
], landscapes: [
{ name: 'Milford Sound', detail: 'A fiord walled by sheer cliffs and waterfalls.' },
{ name: 'Aoraki country', detail: 'Glaciers and peaks around the highest mountain.' },
{ name: 'Tongariro', detail: 'Volcanoes, craters and coloured lakes.' },
{ name: 'Rotorua', detail: 'Geysers, mud pools and steaming ground.' },
{ name: 'Bay of Islands', detail: 'A sheltered northern bay dotted with islets.' },
{ name: 'Waitomo Caves', detail: 'Limestone caverns lit by glowworms.' },
{ name: 'Mackenzie Basin', detail: 'Dry tussock land with turquoise lakes and dark night skies.' },
], climateNormals: { city: 'Wellington', period: '1991–2020', source: { name: 'NIWA normals, via Wikipedia: Wellington', url: 'https://en.wikipedia.org/wiki/Wellington' },
highC: [20.3, 20.6, 19.1, 16.7, 14.6, 12.4, 11.7, 12.4, 13.6, 15.1, 16.6, 18.7],
lowC: [13.7, 13.9, 12.7, 11.0, 9.4, 7.3, 6.7, 7.0, 8.1, 9.2, 10.3, 12.4],
rainMm: [79, 56, 100, 127, 145, 124, 147, 139, 108, 119, 85, 91] } };
