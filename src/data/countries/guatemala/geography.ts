import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Guatemala', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/gt.json' };
const CITY: Source = { name: 'NOAA 1991–2020 normals, via Wikipedia: Guatemala City', url: 'https://en.wikipedia.org/wiki/Guatemala_City' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Twenty-two departments, from Pacific lowland over volcanic highlands to the forests of Petén.', stats: [
{ ...shared['Area'], note: 'World Bank figure.' },
{ label: 'Neighbours', value: '4 borders', note: 'Mexico, Belize, Honduras and El Salvador.', confidence: 'official', source: FB },
{ label: 'Land border', value: '1,667 km', note: 'The longest stretch, 958 km, is with Mexico.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '400 km', note: 'Mostly on the Pacific, with a shorter Caribbean shore.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '111,100 km²', note: 'Exclusive economic zone, almost all in the Pacific.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('GTM', 'A volcano near the Mexican border.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the coasts.', confidence: 'official', source: FB },
longestRiver('GTM', 'Full length. It forms part of the border with Mexico and ends in the Gulf of Mexico.'),
] },
{ title: 'Climate', intro: 'Hot and humid in the lowlands, spring-like in the highlands, with rains from May to October.', stats: [
{ label: 'Type', value: 'Tropical savanna, Oceanic, Tropical monsoon', note: 'Savanna along the Pacific and in parts of Petén, mild highland climate (Cwb) in the mountains, very wet monsoon and rainforest in the north and east.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Guatemala', url: 'https://en.wikipedia.org/wiki/Geography_of_Guatemala' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No official all-time national record was found. The eastern valley of Zacapa passed 42 °C in 2026.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No official all-time national record was found. High plateaus do freeze.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Earthquakes', note: 'The 1976 quake killed about 23,000. Eruptions, hurricanes, floods and drought also strike.', confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'Two chains of mountains cross from west to east, with lowlands to the north and south.', stats: [
{ label: 'Mean elevation', value: '759 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Western highlands', detail: 'High ridges and valleys, home to many Maya communities.' },
{ name: 'Volcanic chain', detail: 'A line of cones running parallel to the Pacific.' },
{ name: 'Pacific lowland', detail: 'A fertile strip of sugarcane, bananas and cattle.' },
{ name: 'Petén lowland', detail: 'A flat limestone plain under forest in the far north.' },
{ name: 'Cuchumatanes', detail: 'The highest non-volcanic mountains in Central America.' },
{ name: 'Motagua valley', detail: 'A deep dry valley along a great fault.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'The largest block is in Petén, under pressure from clearing.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national count was found. The breadnut (ramón) is abundant in the Petén forest.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area: crops and pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, including the Maya Biosphere Reserve.' },
], items: [
{ name: 'Fertile volcanic soil', detail: 'It feeds coffee, sugarcane and vegetables.' },
{ name: 'Rivers', detail: 'Used for hydroelectric power.' },
{ name: 'Nickel', detail: 'Mined near Lake Izabal, with long disputes over land.' },
{ name: 'Oil', detail: 'Small fields in the north.' },
{ name: 'Timber', detail: 'Hardwoods, partly managed by forest communities.' },
{ name: 'Jade', detail: 'The Motagua valley supplied jade to the ancient Maya.' },
] },
], landscapes: [
{ name: 'Lake Atitlán', detail: 'A deep blue lake ringed by volcanoes and villages.' },
{ name: 'Maya Biosphere Reserve', detail: 'A vast forest with jaguars, macaws and ruined cities.' },
{ name: 'Semuc Champey', detail: 'Turquoise pools on a natural limestone bridge.' },
{ name: 'Volcán de Fuego', detail: 'An active cone that often throws up ash and lava.' },
{ name: 'Río Dulce', detail: 'A jungle gorge leading from Lake Izabal to the Caribbean.' },
{ name: 'Pacaya', detail: 'A much-climbed volcano with fresh lava fields.' },
{ name: 'Cuchumatanes', detail: 'Cold high pastures grazed by sheep.' },
{ name: 'Monterrico', detail: 'Black sand beaches and mangroves where turtles nest.' },
], climateNormals: { city: 'Guatemala City', period: '1991–2020', source: CITY,
highC: [24.6, 26.5, 28.0, 28.4, 27.2, 25.1, 25.4, 25.5, 24.8, 24.4, 24.1, 24.3],
lowC: [13.4, 14.1, 15.1, 16.3, 17.0, 17.1, 16.7, 16.7, 16.8, 16.4, 15.1, 14.0],
rainMm: [2, 4, 4, 30, 154, 279, 208, 225, 242, 171, 30, 5] } };
