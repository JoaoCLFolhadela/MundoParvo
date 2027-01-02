import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Rwanda', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/rw.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A small, hilly country without a coast, in the heart of Africa’s Great Lakes region.', stats: [
{ ...shared['Area'], note: 'World Bank figure, lakes included.' },
{ label: 'Neighbours', value: '4 borders', note: 'Uganda, Tanzania, Burundi and the Democratic Republic of the Congo.', confidence: 'official', source: FB },
{ label: 'Land border', value: '930 km', note: 'The longest stretch, 315 km, is with Burundi.', confidence: 'official', source: FB },
{ label: 'Coastline', value: 'Landlocked', note: 'Lake Kivu forms much of the western edge.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: 'None', note: 'No coast, so no sea zone.', confidence: 'official', source: FB },
highestPoint('RWA', 'A volcano on the border with the Democratic Republic of the Congo.'),
{ label: 'Lowest point', value: '950 m', note: 'On the Rusizi River, in the south-west.', confidence: 'official', source: FB },
longestRiver('RWA', 'Full length. Rwandan streams are among its farthest sources.'),
] },
{ title: 'Climate', intro: 'Mild for the tropics because the land is high, with two rainy seasons.', stats: [
{ label: 'Type', value: 'Tropical savanna, Oceanic', note: 'Savanna (Aw) around Kigali and the east, mild highland climate (Cfb) on the higher ground.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Rwanda', url: 'https://en.wikipedia.org/wiki/Geography_of_Rwanda' } },
{ ...shared['Mean temperature'], note: 'Average over the whole country.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No reliable national record was found.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No reliable national record was found.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Floods', note: 'Heavy rain brings floods and landslides on steep slopes, as in May 2023. Droughts strike the east.', confidence: 'estimate', source: { name: 'Wikipedia: 2023 Rwanda floods', url: 'https://en.wikipedia.org/wiki/2023_Rwanda_floods' } },
] },
{ title: 'Terrain', intro: 'Grassy uplands and hills, highest in the west and falling towards the east.', stats: [
{ label: 'Mean elevation', value: '1,598 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Virunga volcanoes', detail: 'A chain of high cones along the northern border.' },
{ name: 'Congo–Nile ridge', detail: 'A mountain spine dividing the two great river basins.' },
{ name: 'Central plateau', detail: 'Closely farmed hills and valleys.' },
{ name: 'Lake Kivu shore', detail: 'Steep slopes and bays in the west.' },
{ name: 'Eastern lowlands', detail: 'Drier savanna with lakes and swamps.' },
{ name: 'Rusizi valley', detail: 'The warm low ground of the south-west.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Natural forest and planted woodland.' },
{ label: 'Commonest tree', value: 'Eucalyptus', note: 'The usual tree in plantations, grown for fuel and timber.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Rwanda', url: 'https://en.wikipedia.org/wiki/Geography_of_Rwanda' } },
{ ...shared['Agricultural land'], note: 'Share of land area. Hillsides are widely terraced.' },
{ ...shared['Protected land'], note: 'Mainly the national parks.' },
], items: [
{ name: 'Tin', detail: 'Mined as cassiterite.' },
{ name: 'Tungsten', detail: 'Mined as wolframite.' },
{ name: 'Gold', detail: 'A leading export by value.' },
{ name: 'Methane', detail: 'Dissolved in the deep water of Lake Kivu.' },
{ name: 'Water power', detail: 'Rivers that drive small and medium dams.' },
{ name: 'Farmland', detail: 'Volcanic and hill soils under bananas, beans, tea and coffee.' },
] },
], landscapes: [
{ name: 'Thousand hills', detail: 'Terraced slopes that roll across most of the country.' },
{ name: 'Virunga volcanoes', detail: 'Bamboo and cloud forest, home of gorillas.' },
{ name: 'Lake Kivu', detail: 'A deep lake of bays and islands.' },
{ name: 'Nyungwe forest', detail: 'Mountain rainforest in the south-west.' },
{ name: 'Akagera wetlands', detail: 'Lakes, papyrus swamps and savanna in the east.' },
{ name: 'Rugezi marsh', detail: 'A highland wetland rich in birds.' },
{ name: 'Tea country', detail: 'Bright green plantations on cool slopes.' },
], climateNormals: { city: 'Kigali', period: 'Long-term averages', source: { name: 'Wikipedia: Kigali, climate table', url: 'https://en.wikipedia.org/wiki/Kigali' },
highC: [26.9, 27.4, 26.9, 26.2, 25.9, 26.4, 27.1, 28.0, 28.2, 27.2, 26.1, 26.4],
lowC: [15.6, 15.8, 15.7, 16.1, 16.2, 15.3, 15.0, 16.0, 16.0, 15.9, 15.5, 15.6],
rainMm: [77, 91, 114, 154, 88, 19, 11, 31, 70, 106, 113, 77] } };
