import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Iran', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ir.json' };
const CLIMATE: Source = { name: 'Wikipedia: Climate of Iran', url: 'https://en.wikipedia.org/wiki/Climate_of_Iran' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Thirty-one provinces on a high plateau ringed by mountains, between the Caspian Sea and the Persian Gulf.', stats: [
{ ...shared['Area'], note: 'World Bank figure. One of the twenty largest countries.' },
{ label: 'Neighbours', value: '7 borders', note: 'Iraq, Turkmenistan, Pakistan, Afghanistan, Azerbaijan, Turkey and Armenia.', confidence: 'official', source: FB },
{ label: 'Land border', value: '5,894 km', note: 'The longest stretch, 1,599 km, is with Iraq.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '2,440 km', note: 'On the Persian Gulf and Gulf of Oman. The Caspian shore adds about 740 km.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '215,600 km²', note: 'Exclusive economic zone in the southern seas; the Caspian is not included.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('IRN', 'A dormant volcano in the Alborz, north of Tehran.'),
{ label: 'Lowest point', value: '−28 m', note: 'The Caspian shore.', confidence: 'official', source: FB },
longestRiver('IRN', 'Full length; it rises in Afghanistan and ends in wetlands on the border. The Karun is the great river inside Iran.'),
] },
{ title: 'Climate', intro: 'Mostly dry, with cold winters in the mountains, hot coasts in the south and a green, rainy Caspian shore.', stats: [
{ label: 'Type', value: 'Desert, Semi-arid, Mountain', note: 'Deserts (BW) in the central basins, steppe (BS) around them, cold high ranges; humid subtropical along the Caspian.', confidence: 'estimate', source: CLIMATE },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: '54.0 °C', note: 'Ahvaz, in the southwest.', confidence: 'estimate', source: CLIMATE },
{ label: 'Record low', value: '−36.0 °C', note: 'Saqqez, in the northwest.', confidence: 'estimate', source: CLIMATE },
{ label: 'Main hazard', value: 'Earthquakes', note: 'The 2003 Bam earthquake killed tens of thousands. Droughts, floods and dust storms also strike.', confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'A mountain rim around high, dry basins.', stats: [
{ label: 'Mean elevation', value: '1,305 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Zagros Mountains', detail: 'Long parallel ridges down the west and southwest.' },
{ name: 'Alborz Mountains', detail: 'A high wall between the Caspian and the plateau.' },
{ name: 'Central Plateau', detail: 'High basins with towns fed by underground channels.' },
{ name: 'Kavir and Lut deserts', detail: 'Salt flats and bare sands in the middle and east.' },
{ name: 'Khuzestan plain', detail: 'A hot, low river plain next to Iraq.' },
{ name: 'Caspian lowland', detail: 'A narrow, fertile strip in the north.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Mostly oak woods in the Zagros and lush forest above the Caspian.' },
{ label: 'Commonest tree', value: 'Persian oak', note: 'The typical tree of the Zagros woodlands, which make up much of the forest.', confidence: 'estimate', source: { name: 'Wikipedia: Zagros Mountains forest steppe', url: 'https://en.wikipedia.org/wiki/Zagros_Mountains_forest_steppe' } },
{ ...shared['Agricultural land'], note: 'Share of land area, much of it rough grazing.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Natural gas', detail: 'Among the largest reserves in the world.' },
{ name: 'Oil', detail: 'Huge fields, mostly in the southwest and offshore.' },
{ name: 'Copper', detail: 'Large mines in Kerman province.' },
{ name: 'Iron ore', detail: 'Feeds a big steel industry.' },
{ name: 'Zinc and lead', detail: 'Mined in the central and northwestern ranges.' },
{ name: 'Chromium and coal', detail: 'Smaller but long-worked deposits.' },
] },
], landscapes: [
{ name: 'Mount Damavand', detail: 'A snow-capped volcanic cone above Tehran.' },
{ name: 'Lut Desert', detail: 'Wind-carved ridges and giant dunes.' },
{ name: 'Hyrcanian forests', detail: 'Ancient broadleaf woods above the Caspian.' },
{ name: 'Zagros valleys', detail: 'Oak slopes where herders move with the seasons.' },
{ name: 'Lake Urmia', detail: 'A great salt lake that has badly shrunk.' },
{ name: 'Hormuz and Qeshm', detail: 'Islands of coloured earth, salt caves and mangroves.' },
{ name: 'Dasht-e Kavir', detail: 'A vast salt desert.' },
], climateNormals: { city: 'Tehran', period: '1991–2020', source: { name: 'Iran Meteorological Organization normals, via Wikipedia: Tehran', url: 'https://en.wikipedia.org/wiki/Tehran' },
highC: [7.4, 9.7, 14.8, 20.7, 26.5, 32.6, 35.3, 34.2, 30.1, 23.3, 14.6, 9.1],
lowC: [0.8, 2.5, 6.6, 11.7, 16.5, 22.1, 25.1, 24.1, 20.2, 14.3, 7.3, 2.7],
rainMm: [47.4, 38.7, 51.9, 40.5, 17.3, 3.6, 3.2, 2.5, 2, 17.2, 36.1, 39.5] } };
