import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Singapore', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/sn.json' };
const CLIMATE: Source = { name: 'Wikipedia: Climate of Singapore', url: 'https://en.wikipedia.org/wiki/Climate_of_Singapore' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'One main island and dozens of islets at the tip of the Malay Peninsula.', stats: [
{ ...shared['Area'], note: 'World Bank figure. Land reclaimed from the sea keeps adding to it.' },
{ label: 'Neighbours', value: 'None by land', note: 'Malaysia lies across a narrow strait, joined by two road links; Indonesia is a short ferry ride south.', confidence: 'official', source: FB },
{ label: 'Land border', value: '0 km', note: 'An island state.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '193 km', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '722 km²', note: 'Tiny, because the neighbouring coasts are so close.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('SGP', 'A low granite hill near the middle of the main island.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Singapore Strait.', confidence: 'official', source: FB },
longestRiver('SGP', 'Flows into the Marina reservoir.'),
] },
{ title: 'Climate', intro: 'Hot, humid and rainy all year, just north of the equator.', stats: [
{ label: 'Type', value: 'Tropical rainforest', note: 'No true dry season (Af); the wettest months come with the northeast monsoon.', confidence: 'official', source: CLIMATE },
{ label: 'Mean temperature', value: '27.8 °C', year: '1991–2020', note: 'Average over day, night and season.', confidence: 'official', source: CLIMATE },
{ ...shared['Rainfall'], note: 'Long-term national average; single stations differ.' },
{ label: 'Record high', value: '37.0 °C', year: '2023', note: 'May 2023, equalling a reading from April 1983.', confidence: 'official', source: CLIMATE },
{ label: 'Record low', value: '19.4 °C', year: '1989', note: 'Paya Lebar, February 1989.', confidence: 'official', source: CLIMATE },
{ label: 'Main hazard', value: 'Flash floods', note: 'Sudden downpours; smoke haze from fires in the region also drifts in some years.', confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'Low and gently rolling, much of it now built up.', stats: [
{ label: 'Mean elevation', value: 'No comparable figure', note: 'No national average on a comparable basis was found.', confidence: 'unavailable' },
], items: [
{ name: 'Central hills', detail: 'Granite high ground with forest and reservoirs.' },
{ name: 'Western ridges', detail: 'Folded sedimentary ridges and valleys.' },
{ name: 'Eastern flats', detail: 'Sandy plain where the airport stands.' },
{ name: 'Reclaimed coast', detail: 'New land built out into the sea.' },
{ name: 'Mangrove shores', detail: 'Tidal wetlands, mainly in the north.' },
{ name: 'Outer islands', detail: 'Small islands to the south and northeast.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Old rainforest survives only in small patches.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national forest inventory ranks tree species.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Very little; most food is imported.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Deep-water harbour', detail: 'The base of one of the busiest ports in the world.' },
{ name: 'Location', detail: 'On the sea route between the Indian and Pacific oceans.' },
{ name: 'Fish', detail: 'Mostly from coastal fish farms.' },
{ name: 'Rainwater', detail: 'Collected across much of the island into reservoirs.' },
{ name: 'Sunshine', detail: 'Solar panels on roofs and floating on reservoirs.' },
{ name: 'Granite', detail: 'Once quarried; old quarries are now parks.' },
] },
], landscapes: [
{ name: 'Bukit Timah', detail: 'Hill with a patch of old rainforest.' },
{ name: 'Central Catchment', detail: 'Forest around the old reservoirs.' },
{ name: 'Sungei Buloh', detail: 'Mangroves and mudflats visited by migrating birds.' },
{ name: 'Southern Ridges', detail: 'Green hills linked by walkways.' },
{ name: 'Pulau Ubin', detail: 'Rural island with old village houses and quarries.' },
{ name: 'Marina Bay', detail: 'Reclaimed waterfront turned reservoir, ringed by towers.' },
], climateNormals: { city: 'Singapore', period: '1991–2020', source: { name: 'Meteorological Service Singapore, via Wikipedia', url: 'https://en.wikipedia.org/wiki/Climate_of_Singapore' },
highC: [30.6, 31.5, 32.2, 32.4, 32.3, 31.9, 31.4, 31.4, 31.6, 31.8, 31.2, 30.5],
lowC: [24.3, 24.6, 24.9, 25.3, 25.7, 25.7, 25.4, 25.3, 25.2, 25.0, 24.6, 24.3],
rainMm: [222, 105, 152, 164, 164, 135, 147, 147, 125, 168, 252, 332] } };
