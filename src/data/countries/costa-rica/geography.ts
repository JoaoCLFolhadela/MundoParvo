import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Costa Rica', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/cs.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A narrow bridge of land between two oceans, divided into seven provinces.', stats: [
{ ...shared['Area'], note: 'Includes Cocos Island.' },
{ label: 'Neighbours', value: '2 borders', note: 'Nicaragua to the north and Panama to the south-east.', confidence: 'official', source: FB },
{ label: 'Land border', value: '661 km', note: '348 km with Panama and 313 km with Nicaragua.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '1,290 km', note: 'On both the Pacific and the Caribbean.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '584,200 km²', note: 'Exclusive economic zone, far larger than the land, thanks to Cocos Island.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('CRI', 'In the Talamanca mountains. On clear days both oceans can be seen.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the coasts.', confidence: 'official', source: FB },
longestRiver('CRI', 'Flows from Lake Nicaragua and forms part of the northern border.'),
] },
{ title: 'Climate', intro: 'Tropical, with a dry season from December to April and cooler highlands.', stats: [
{ label: 'Type', value: 'Tropical rainforest, Tropical savanna, Oceanic', note: 'Wet all year on the Caribbean side, seasonal dry on the north Pacific side, mild in the highlands.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Costa Rica', url: 'https://en.wikipedia.org/wiki/Geography_of_Costa_Rica' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No checked national record was found.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No checked national record was found. Frost occurs on the highest peaks.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Floods', note: 'Floods and landslides in the rainy season. Earthquakes and volcanoes also threaten.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'Coastal plains split by a spine of mountains and volcanoes.', stats: [
{ label: 'Mean elevation', value: '746 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Central Valley', detail: 'A highland basin where most people live.' },
{ name: 'Talamanca range', detail: 'The high southern mountains.' },
{ name: 'Central volcanic range', detail: 'Poás, Irazú, Turrialba and Barva above the capital.' },
{ name: 'Guanacaste range', detail: 'A chain of volcanoes in the north-west.' },
{ name: 'Caribbean lowlands', detail: 'Broad, wet plains with rivers and banana farms.' },
{ name: 'Pacific coast', detail: 'Peninsulas, gulfs and narrow plains.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Forest has grown back since the 1980s.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national count of the most numerous tree was found.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area, much of it pasture.' },
{ ...shared['Protected land'], note: 'National parks, reserves and refuges.' },
], items: [
{ name: 'Water power', detail: 'Steep, rain-fed rivers drive most power stations.' },
{ name: 'Underground heat', detail: 'Volcanoes in Guanacaste feed geothermal plants.' },
{ name: 'Pineapples', detail: 'A leading farm export.' },
{ name: 'Bananas', detail: 'Grown on the Caribbean plains.' },
{ name: 'Coffee', detail: 'Arabica from volcanic highland soils.' },
{ name: 'Wildlife', detail: 'Very rich plant and animal life that draws visitors.' },
] },
], landscapes: [
{ name: 'Arenal', detail: 'A near-perfect volcanic cone above a lake.' },
{ name: 'Monteverde', detail: 'Cloud forest with hanging bridges and quetzals.' },
{ name: 'Tortuguero', detail: 'Jungle canals and turtle beaches.' },
{ name: 'Corcovado', detail: 'Wild rainforest on the Osa Peninsula.' },
{ name: 'Manuel Antonio', detail: 'Small park of beaches, sloths and monkeys.' },
{ name: 'Guanacaste', detail: 'Dry forest, cattle country and sunny beaches.' },
{ name: 'Poás', detail: 'A steaming crater lake close to San José.' },
{ name: 'Chirripó', detail: 'Cold high moorland above the forest.' },
], climateNormals: { city: 'San José', period: '1991–2020', source: { name: 'Deutscher Wetterdienst and NOAA, via Wikipedia: San José', url: 'https://en.wikipedia.org/wiki/San_Jos%C3%A9,_Costa_Rica' },
highC: [28.2, 29.1, 29.9, 30.3, 28.8, 28.2, 28.2, 28.3, 27.8, 27.1, 27.2, 27.9],
lowC: [18.5, 18.7, 18.8, 19.1, 19.2, 19.0, 19.0, 18.8, 18.3, 18.5, 18.3, 18.3],
rainMm: [6, 10, 14, 80, 268, 280, 182, 277, 355, 331, 136, 34] } };
