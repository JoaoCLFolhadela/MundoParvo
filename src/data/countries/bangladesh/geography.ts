import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Bangladesh', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/bg.json' };
const CLIMATE: Source = { name: 'Wikipedia: Climate of Bangladesh', url: 'https://en.wikipedia.org/wiki/Climate_of_Bangladesh' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Eight divisions on the great delta at the head of the Bay of Bengal.', stats: [
{ ...shared['Area'], note: 'World Bank figure, water included.' },
{ label: 'Neighbours', value: '2 borders', note: 'India and Myanmar.', confidence: 'official', source: FB },
{ label: 'Land border', value: '4,413 km', note: 'Nearly all of it, 4,142 km, is with India.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '580 km', note: 'On the Bay of Bengal.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '112,500 km²', note: 'Exclusive economic zone in the Bay of Bengal.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('BGD', 'In the Chittagong Hill Tracts, on the Myanmar border.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Bay of Bengal.', confidence: 'official', source: FB },
longestRiver('BGD', 'Full length, from Tibet; it is called the Jamuna in Bangladesh.'),
] },
{ title: 'Climate', intro: 'A mild dry winter, a hot spring and a long, very wet monsoon.', stats: [
{ label: 'Type', value: 'Tropical monsoon, Tropical savanna, Subtropical', note: 'Monsoon (Am) in the east and south, savanna (Aw) in the west, humid subtropical (Cwa) in the north.', confidence: 'estimate', source: CLIMATE },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country. Most falls from June to September.' },
{ label: 'Record high', value: '45.1 °C', year: '1972', note: 'Rajshahi, in the west.', confidence: 'estimate', source: { name: 'The Business Standard', url: 'https://www.tbsnews.net/bangladesh/environment/rajshahi-records-highest-temp-53-years-43degc-840096' } },
{ label: 'Record low', value: '2.6 °C', year: '2018', note: 'Tetulia, in the far north.', confidence: 'official', source: { name: 'The Daily Star', url: 'https://www.thedailystar.net/node/1516666' } },
{ label: 'Main hazard', value: 'Floods', note: 'The monsoon floods large areas almost every year. Cyclones and storm surges strike the coast.', confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'A flat river plain, with hills in the southeast and northeast.', stats: [
{ label: 'Mean elevation', value: '85 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Delta plain', detail: 'Low, fertile land laced with rivers covers most of the country.' },
{ name: 'Coastal mangroves', detail: 'Tidal forest and mudflats in the southwest.' },
{ name: 'Chittagong Hill Tracts', detail: 'Forested ridges in the southeast.' },
{ name: 'Sylhet basin', detail: 'Bowl-shaped wetlands that fill in the rains.' },
{ name: 'Barind Tract', detail: 'Slightly raised red soil in the northwest.' },
{ name: 'Madhupur Tract', detail: 'An old raised terrace north of Dhaka.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Includes the Sundarbans and the hill forests.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national count by species was found.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area, mostly cropland.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Natural gas', detail: 'The main home-grown fuel, with reserves running down.' },
{ name: 'Fertile soil', detail: 'River silt supports several crops a year.' },
{ name: 'Water and fish', detail: 'Rivers and ponds yield a great deal of fish.' },
{ name: 'Jute', detail: 'A natural fibre for sacks, rope and cloth.' },
{ name: 'Coal', detail: 'Mined at Barapukuria in the northwest.' },
{ name: 'Timber', detail: 'From hill forests and village groves.' },
] },
], landscapes: [
{ name: 'Sundarbans', detail: 'Mangrove maze of tigers, crocodiles and tidal creeks.' },
{ name: 'Cox’s Bazar', detail: 'A very long sandy beach on the Bay of Bengal.' },
{ name: 'Saint Martin’s Island', detail: 'A small coral island in the far south.' },
{ name: 'Sajek Valley', detail: 'Cloud-filled hill views in the southeast.' },
{ name: 'Tanguar Haor', detail: 'A vast seasonal lake full of birds.' },
{ name: 'Sreemangal', detail: 'Rolling tea gardens and rainforest.' },
{ name: 'Ratargul', detail: 'A freshwater swamp forest explored by boat.' },
{ name: 'Kaptai Lake', detail: 'A large reservoir among green hills.' },
], climateNormals: { city: 'Dhaka', period: '1991–2020', source: { name: 'NOAA/WMO normals, via Wikipedia: Dhaka weatherbox', url: 'https://en.wikipedia.org/wiki/Template:Dhaka_weatherbox' },
highC: [24.6, 28.3, 32.4, 33.9, 33.6, 32.8, 32.1, 32.3, 32.4, 31.9, 29.7, 26.1],
lowC: [13.3, 16.6, 21.1, 24.0, 24.9, 26.3, 26.4, 26.5, 26.0, 24.1, 19.5, 15.2],
rainMm: [7, 21, 48, 128, 272, 317, 391, 315, 285, 174, 21, 11] } };
