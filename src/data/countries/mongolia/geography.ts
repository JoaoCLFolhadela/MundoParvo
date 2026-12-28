import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Mongolia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/mg.json' };
const RECORDS: Source = { name: 'Wikipedia: List of weather records', url: 'https://en.wikipedia.org/wiki/List_of_weather_records' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Twenty-one provinces and the capital, on a high plateau between Russia and China.', stats: [
{ ...shared['Area'], note: 'World Bank figure. Very thinly peopled for its size.' },
{ label: 'Neighbours', value: '2 borders', note: 'China and Russia.', confidence: 'official', source: FB },
{ label: 'Land border', value: '8,082 km', note: 'China 4,630 km and Russia 3,452 km.', confidence: 'official', source: FB },
{ label: 'Coastline', value: 'None', note: 'Landlocked.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: 'None', note: 'Landlocked.', confidence: 'official', source: FB },
highestPoint('MNG', 'In the Altai, where Mongolia meets China and Russia.'),
{ label: 'Lowest point', value: '560 m', note: 'Hoh Nuur, a lake in the east.', confidence: 'official', source: FB },
longestRiver('MNG', 'Flows east from the Khentii mountains into China.'),
] },
{ title: 'Climate', intro: 'Dry and far from any sea, with long bitter winters and short warm summers.', stats: [
{ label: 'Type', value: 'Semi-arid, Desert, Subarctic', note: 'Cold steppe over much of the land, cold desert in the Gobi, subarctic in northern uplands.', confidence: 'estimate', source: FB },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rain and snow over the whole country. Most falls in summer.' },
{ label: 'Record high', value: '44.0 °C', year: '1999', note: 'Khongor, Darkhan-Uul province, July 1999.', confidence: 'official', source: RECORDS },
{ label: 'Record low', value: '−55.6 °C', year: '1966', note: 'Züüngovi, Uvs province, December 1966.', confidence: 'estimate', source: RECORDS },
{ label: 'Main hazard', value: 'Dzud', note: 'A harsh winter after a dry summer that kills livestock in great numbers. Dust storms, drought and grass fires also strike.', confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'Mountains in the west and north, steppe in the east and the Gobi in the south.', stats: [
{ label: 'Mean elevation', value: '1,528 m', confidence: 'official', source: FB },
], items: [
{ name: 'Altai Mountains', detail: 'Snowy peaks and glaciers in the west.' },
{ name: 'Khangai Mountains', detail: 'Green uplands in the centre, source of many rivers.' },
{ name: 'Khentii Mountains', detail: 'Forested range northeast of the capital.' },
{ name: 'Eastern steppe', detail: 'Wide, flat grassland.' },
{ name: 'Gobi Desert', detail: 'Gravel plains, rock and some dunes in the south.' },
{ name: 'Great Lakes Depression', detail: 'A western basin of large lakes.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Mostly in the north.' },
{ label: 'Commonest tree', value: 'Siberian larch', note: 'The main tree of the northern forests.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Mongolia', url: 'https://en.wikipedia.org/wiki/Geography_of_Mongolia' } },
{ ...shared['Agricultural land'], note: 'Share of land area, nearly all of it pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Coal', detail: 'Vast deposits, above all at Tavan Tolgoi in the Gobi.' },
{ name: 'Copper', detail: 'Great mines at Oyu Tolgoi and Erdenet.' },
{ name: 'Gold', detail: 'Mined from hard rock and river gravels.' },
{ name: 'Fluorspar', detail: 'Among the leading producers.' },
{ name: 'Iron ore', detail: 'Exported mostly to China.' },
{ name: 'Cashmere', detail: 'Wool from millions of goats.' },
] },
], landscapes: [
{ name: 'Gobi Desert', detail: 'Home of wild camels and dinosaur fossils.' },
{ name: 'Khongoryn Els', detail: 'Tall singing sand dunes.' },
{ name: 'Flaming Cliffs', detail: 'Red cliffs where dinosaur eggs were found.' },
{ name: 'Lake Khövsgöl', detail: 'A deep, clear lake ringed by forest.' },
{ name: 'Uvs Lake', detail: 'A large salt lake in a cold basin.' },
{ name: 'Eastern steppe', detail: 'Grassland crossed by herds of gazelles.' },
{ name: 'Orkhon Waterfall', detail: 'A fall over black lava rock.' },
{ name: 'Tavan Bogd', detail: 'Glaciers and peaks in the far west.' },
], climateNormals: { city: 'Ulaanbaatar', period: '1991–2020', source: { name: 'Wikipedia: Geography of Mongolia', url: 'https://en.wikipedia.org/wiki/Geography_of_Mongolia' },
highC: [-15.6, -9.6, -0.7, 9.7, 17.8, 22.5, 24.5, 22.3, 16.7, 7.6, -5.0, -13.5],
lowC: [-25.9, -22.2, -13.6, -4.3, 3.3, 9.6, 12.9, 10.6, 3.6, -4.8, -15.7, -22.9],
rainMm: [2, 3, 4, 10, 21, 46, 64, 70, 27, 10, 6, 4] } };
