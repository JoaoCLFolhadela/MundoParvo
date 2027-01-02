import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Yemen', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ym.json' };
const GEO: Source = { name: 'Wikipedia: Geography of Yemen', url: 'https://en.wikipedia.org/wiki/Geography_of_Yemen' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'The south-western corner of Arabia, with shores on the Red Sea and the Arabian Sea, and the island group of Socotra.', stats: [
{ ...shared['Area'], note: 'World Bank figure. Includes Socotra and other islands.' },
{ label: 'Neighbours', value: '2 borders', note: 'Saudi Arabia and Oman.', confidence: 'official', source: FB },
{ label: 'Land border', value: '1,601 km', note: 'Most of it, 1,307 km, is with Saudi Arabia.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '1,906 km', note: 'On the Red Sea, the Gulf of Aden and the Arabian Sea.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '529,400 km²', note: 'Exclusive economic zone, much of it around Socotra.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('YEM', 'In the mountains west of Sanaa; the highest on the Arabian Peninsula.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the coast.', confidence: 'official', source: FB },
longestRiver('YEM', 'Water runs only in seasonal valleys, the largest being Wadi Hadramawt.'),
] },
{ title: 'Climate', intro: 'Hot and dry on the coasts and in the eastern desert, milder and greener in the western mountains, which catch the monsoon.', stats: [
{ label: 'Type', value: 'Desert, Semi-arid, Mountain', note: 'Desert (BWh) on the coasts and in the east, semi-arid and cooler in the western highlands.', confidence: 'estimate', source: GEO },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall. The western mountains get far more.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No verified national record. The Red Sea plain is extremely hot in summer.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No verified national record. The highlands can freeze in winter.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Floods', note: 'Sudden floods follow heavy rain. Drought, dust storms and the odd cyclone also strike.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'A narrow coastal plain, high rugged mountains in the west, and plateaus falling away to the sands of the interior.', stats: [
{ label: 'Mean elevation', value: '999 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Tihamah', detail: 'A hot, flat plain along the Red Sea.' },
{ name: 'Western Highlands', detail: 'Steep mountains with terraced fields.' },
{ name: 'Central Highlands', detail: 'High basins, including the one holding Sanaa.' },
{ name: 'Eastern plateau', detail: 'Dry tableland cut by deep valleys.' },
{ name: 'Empty Quarter', detail: 'The great sand desert on the northern edge.' },
{ name: 'Socotra', detail: 'A mountainous island far out in the Arabian Sea.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Very little woodland survives.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No tree count. African juniper and acacias are typical of the highlands.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area, mostly rough pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Oil', detail: 'Fields around Marib, Shabwah and Hadramawt.' },
{ name: 'Natural gas', detail: 'A gas export plant at Balhaf has been idle since 2015.' },
{ name: 'Fish', detail: 'Rich waters along a long coast.' },
{ name: 'Rock salt', detail: 'Mined near the coast and inland.' },
{ name: 'Marble and stone', detail: 'Building stone from the mountains.' },
{ name: 'Gold', detail: 'Small deposits, along with copper, lead and nickel.' },
] },
], landscapes: [
{ name: 'Haraz Mountains', detail: 'Stone villages on peaks above coffee terraces.' },
{ name: 'Wadi Hadramawt', detail: 'A deep green valley with mud-brick towns.' },
{ name: 'Wadi Dawan', detail: 'Cliff-side villages and famous honey.' },
{ name: 'Socotra', detail: 'Dragon’s blood trees, white dunes and clear water.' },
{ name: 'Tihamah', detail: 'Palm groves and fishing towns on the Red Sea.' },
{ name: 'Empty Quarter', detail: 'Endless dunes on the Saudi border.' },
], climateNormals: { city: 'Sanaa', period: 'Long-term', source: { name: 'Climate-Data.org, via Wikipedia: Geography of Yemen', url: 'https://en.wikipedia.org/wiki/Geography_of_Yemen' },
highC: [22.3, 24.7, 25.6, 24.8, 25.7, 28.2, 26.6, 25.9, 25.1, 22.2, 20.3, 20.5],
lowC: [3.0, 3.6, 7.0, 8.5, 10.4, 10.5, 13.4, 13.3, 10.6, 7.9, 5.5, 4.4],
rainMm: [5, 5, 17, 48, 29, 6, 50, 77, 13, 2, 8, 5] } };
