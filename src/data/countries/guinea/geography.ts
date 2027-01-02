import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Guinea', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/gv.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A crescent from the Atlantic coast to the forests of the south-east, in four natural regions: coast, Fouta Djallon, savanna and forest.', stats: [
{ ...shared['Area'], note: 'World Bank figure.' },
{ label: 'Neighbours', value: '6 borders', note: 'Guinea-Bissau, Senegal, Mali, Ivory Coast, Liberia and Sierra Leone.', confidence: 'official', source: FB },
{ label: 'Land border', value: '4,046 km', note: 'The longest stretch, 1,062 km, is with Mali.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '320 km', note: 'On the Atlantic, fringed with mangroves.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '102,500 km²', note: 'Exclusive economic zone in the Atlantic.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('GIN', 'On the border with Ivory Coast, near Liberia.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Atlantic coast.', confidence: 'official', source: FB },
longestRiver('GIN', 'Full length, to the delta in Nigeria. It rises in the Guinea highlands.'),
] },
{ title: 'Climate', intro: 'Hot, with one rainy season from about June to November and a dry season of dusty harmattan winds.', stats: [
{ label: 'Type', value: 'Tropical savanna, Tropical monsoon', note: 'Savanna inland (Aw), monsoon on the drenched coast (Am); the highlands are cooler.', confidence: 'estimate', source: FB },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average over the whole country. The coast gets far more.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No verified national record was found.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No verified national record was found.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Dust haze', note: 'The harmattan cuts visibility in the dry season. The heavy rains also bring floods.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'A flat coastal plain rising to highlands that send rivers across West Africa.', stats: [
{ label: 'Mean elevation', value: '472 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Coastal plain', detail: 'Low, wet land with mangroves and rice fields.' },
{ name: 'Fouta Djallon', detail: 'Cool sandstone plateaus cut by gorges and waterfalls.' },
{ name: 'Upper Guinea savanna', detail: 'Open grassland around the upper Niger.' },
{ name: 'Forest highlands', detail: 'Rainy, wooded hills in the south-east.' },
{ name: 'Nimba Range', detail: 'A narrow high ridge shared with Ivory Coast and Liberia.' },
{ name: 'Simandou range', detail: 'A long ridge holding very rich iron ore.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'The densest forest is in the south-east.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national tree count was found.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area, much of it pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Bauxite', detail: 'Among the world’s largest reserves; the ore of aluminium.' },
{ name: 'Iron ore', detail: 'The Simandou deposits in the south-east.' },
{ name: 'Gold', detail: 'Industrial mines and much small-scale digging in Upper Guinea.' },
{ name: 'Diamonds', detail: 'Found mainly in the south-east.' },
{ name: 'Water', detail: 'Source of the Niger, Senegal and Gambia rivers.' },
{ name: 'Fish', detail: 'Rich Atlantic waters.' },
] },
], landscapes: [
{ name: 'Fouta Djallon', detail: 'Plateaus, cliffs and waterfalls, often called the water tower of West Africa.' },
{ name: 'Mount Nimba', detail: 'Mountain forest and grassland with many species found nowhere else.' },
{ name: 'Îles de Los', detail: 'Palm-fringed islands just off Conakry.' },
{ name: 'Upper Niger', detail: 'Savanna and dry forest along the young river.' },
{ name: 'Badiar', detail: 'Savanna park on the Senegal border.' },
{ name: 'Mangrove coast', detail: 'Tidal creeks and islands full of birds.' },
], climateNormals: { city: 'Conakry', period: '1991–2020', source: { name: 'Wikipedia: Conakry', url: 'https://en.wikipedia.org/wiki/Conakry' },
highC: [31.6, 31.9, 32.2, 32.3, 31.9, 30.3, 28.8, 28.4, 29.5, 30.4, 31.4, 31.8],
lowC: [22.3, 23.2, 24.1, 24.6, 24.6, 23.6, 23.1, 23.1, 23.2, 23.2, 24.1, 23.3],
rainMm: [3, 1, 3, 18, 113, 434, 1083, 1142, 555, 293, 80, 6] } };
