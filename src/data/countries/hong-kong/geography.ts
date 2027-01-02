import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FB: Source = { name: 'CIA World Factbook: Hong Kong', url: 'https://github.com/factbook/factbook.json' };
const CLIMATE: Source = { name: 'Hong Kong Observatory, via Wikipedia: Hong Kong', url: 'https://en.wikipedia.org/wiki/Hong_Kong' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Hong Kong Island, the Kowloon peninsula, the New Territories and more than 200 islands.', stats: [
{ ...shared['Area'], note: 'World Bank figure. Built-up land fills only part of it, as much is steep hillside.' },
{ label: 'Neighbours', value: '1 border', note: 'Mainland China (the city of Shenzhen). Macau lies across the estuary.', confidence: 'official', source: FB },
{ label: 'Land border', value: '33 km', confidence: 'official', source: FB },
{ label: 'Coastline', value: '733 km', note: 'Deeply indented, with many islands.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: 'No comparable figure', note: 'Hong Kong has no sea zone of its own apart from China’s.', confidence: 'unavailable' },
{ label: 'Highest point', value: 'Tai Mo Shan, 957 m', note: 'In the New Territories.', confidence: 'estimate', source: { name: 'Wikipedia: Tai Mo Shan', url: 'https://en.wikipedia.org/wiki/Tai_Mo_Shan' } },
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the South China Sea.', confidence: 'official', source: FB },
{ label: 'Longest river', value: 'Shenzhen River, 37 km', note: 'It forms much of the border with mainland China.', confidence: 'estimate', source: { name: 'Wikipedia: Sham Chun River', url: 'https://en.wikipedia.org/wiki/Sham_Chun_River' } },
] },
{ title: 'Climate', intro: 'Hot, wet summers with typhoons, and short, mild, mostly dry winters.', stats: [
{ label: 'Type', value: 'Subtropical', note: 'Humid subtropical with a monsoon rhythm (Cwa), close to tropical.', confidence: 'estimate', source: CLIMATE },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Most of it falls from May to September.' },
{ label: 'Record high', value: '36.9 °C', year: '2026', note: 'At the Hong Kong Observatory, 9 August 2026. Some other stations read higher that day.', confidence: 'official', source: CLIMATE },
{ label: 'Record low', value: '0.0 °C', year: '1893', note: 'At the Observatory, 18 January 1893. High hills have been colder.', confidence: 'official', source: CLIMATE },
{ label: 'Main hazard', value: 'Typhoons', note: 'Rainstorms also bring floods and landslides.', confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'Steep hills fall to a deep harbour, with flatter land in the northwest and on reclaimed shores.', stats: [
{ label: 'Mean elevation', value: 'No comparable figure', note: 'Not published in the international source used here.', confidence: 'unavailable' },
], items: [
{ name: 'Victoria Harbour', detail: 'A deep, sheltered channel between the island and Kowloon.' },
{ name: 'New Territories hills', detail: 'Ridges and peaks, including the highest summit.' },
{ name: 'Northwest plain', detail: 'Low ground with fishponds and wetland.' },
{ name: 'Lantau', detail: 'A large, mountainous island.' },
{ name: 'Outlying islands', detail: 'Small and rocky, many uninhabited.' },
{ name: 'Reclaimed land', detail: 'Much of the busiest ground was won from the sea.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'International data count no forest here, though many hills are wooded.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No reliable count of trees by species was found.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area.' },
{ ...shared['Protected land'], note: 'Much of it is country parks.' },
], items: [
{ name: 'Harbour', detail: 'A deep natural port, the basis of its trade.' },
{ name: 'Feldspar', detail: 'A minor mineral resource.' },
{ name: 'Granite', detail: 'Long quarried for building; little is worked today.' },
{ name: 'Reservoirs', detail: 'Store local rain, though much water comes from Guangdong.' },
{ name: 'Fisheries', detail: 'A small fishing fleet and fish farms.' },
{ name: 'Solar power', detail: 'Small but growing on roofs and reservoirs.' },
] },
], landscapes: [
{ name: 'Victoria Peak', detail: 'The lookout over the towers and harbour.' },
{ name: 'Sai Kung', detail: 'Beaches, coves and country parks in the east.' },
{ name: 'Hexagonal rock columns', detail: 'Volcanic pillars in the UNESCO Global Geopark.' },
{ name: 'Mai Po marshes', detail: 'Wetland where migrating birds rest.' },
{ name: 'Lantau Peak', detail: 'A high summit known for sunrise walks.' },
{ name: 'Dragon’s Back', detail: 'A popular ridge walk on Hong Kong Island.' },
{ name: 'Tai O', detail: 'A fishing village of houses on stilts.' },
], climateNormals: { city: 'Hong Kong', period: '1991–2020', source: CLIMATE,
highC: [18.7, 19.4, 21.9, 25.6, 28.8, 30.7, 31.6, 31.3, 30.5, 28.1, 24.5, 20.4],
lowC: [14.6, 15.3, 17.6, 21.1, 24.5, 26.5, 26.9, 26.7, 26.1, 23.9, 20.3, 16.2],
rainMm: [33, 39, 75, 153, 291, 492, 386, 453, 321, 120, 39, 29] } };
