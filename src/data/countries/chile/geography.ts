import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Chile', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ci.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A thin ribbon between the Andes and the Pacific, stretching across 39 degrees of latitude.', stats: [
{ ...shared['Area'], note: 'World Bank figure. It includes Easter Island.' },
{ label: 'Neighbours', value: '3 borders', note: 'Argentina, Bolivia and Peru.', confidence: 'official', source: FB },
{ label: 'Land border', value: '7,801 km', note: 'Most of it, 6,691 km, is with Argentina.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '6,435 km', note: 'All on the Pacific.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '3.67M km²', note: 'Exclusive economic zone, much of it around Easter Island and other far islands.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('CHL', 'On the Argentine border; often called the highest volcano on Earth.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Pacific coast.', confidence: 'official', source: FB },
longestRiver('CHL', 'It loops through the Atacama Desert to the Pacific.'),
] },
{ title: 'Climate', intro: 'Desert in the north, mild dry summers in the middle, cool and very wet in the south.', stats: [
{ label: 'Type', value: 'Mediterranean, Desert, Oceanic', note: 'Desert (BWk) in the north, Mediterranean (Csb) in the centre, oceanic (Cfb) in the south, tundra in the far south and high Andes.', confidence: 'estimate', source: { name: 'Wikipedia: Climate of Chile', url: 'https://en.wikipedia.org/wiki/Climate_of_Chile' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'A national average that hides a near-rainless north and a drenched south.' },
{ label: 'Record high', value: '44.9 °C', year: '2017', note: 'Quillón, Ñuble region, during a January heatwave.', confidence: 'estimate', source: { name: 'CR2: Chile’s national heat record', url: 'https://www.cr2.cl/?p=12518' } },
{ label: 'Record low', value: '−28.5 °C', year: '1958', note: 'Balmaceda, Aysén region, in June.', confidence: 'official', source: { name: 'Meteored: Chile’s cold records', url: 'https://www.meteored.cl/noticias/ciencia/sobrevivirias-a-28-5-celsius-negativos-estos-son-los-records-de-frio-en-chile.html' } },
{ label: 'Main hazard', value: 'Earthquakes', note: 'Tsunamis and volcanic eruptions come with them.', confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'Three strips run north to south: a coast range, a central valley and the Andes.', stats: [
{ label: 'Mean elevation', value: '1,871 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Andes', detail: 'A high wall of peaks and volcanoes along the eastern side.' },
{ name: 'Central Valley', detail: 'Fertile lowland where most people live.' },
{ name: 'Coast Range', detail: 'Low mountains beside the ocean.' },
{ name: 'Atacama plateaus', detail: 'High desert basins and salt flats in the north.' },
{ name: 'Southern fjords', detail: 'A maze of islands, channels and inlets.' },
{ name: 'Patagonia', detail: 'Ice fields, mountains and windy steppe in the far south.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Native forests in the south and large plantations in the centre.' },
{ label: 'Commonest tree', value: 'Lenga beech', note: 'A southern beech widespread along the Andes into Tierra del Fuego. Planted pines are also very common.', confidence: 'estimate', source: { name: 'Wikipedia: Nothofagus pumilio', url: 'https://en.wikipedia.org/wiki/Nothofagus_pumilio' } },
{ ...shared['Agricultural land'], note: 'Share of land area, mostly pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Copper', detail: 'Chile is the world’s largest producer.' },
{ name: 'Lithium', detail: 'Taken from the brine of the Atacama salt flat.' },
{ name: 'Molybdenum', detail: 'Mined mostly alongside copper.' },
{ name: 'Iodine', detail: 'From the nitrate fields of the northern desert.' },
{ name: 'Timber', detail: 'Pine and eucalyptus plantations.' },
{ name: 'Fish', detail: 'A long cold coast and large salmon farms.' },
] },
], landscapes: [
{ name: 'Atacama Desert', detail: 'One of the driest places on Earth.' },
{ name: 'Torres del Paine', detail: 'Granite towers, lakes and glaciers in Patagonia.' },
{ name: 'Lake District', detail: 'Blue lakes under snow-capped volcanoes.' },
{ name: 'Chiloé', detail: 'Green, misty islands with houses on stilts.' },
{ name: 'Easter Island', detail: 'A remote volcanic island watched over by stone giants.' },
{ name: 'Marble Caves', detail: 'Swirled rock hollowed by the waters of General Carrera Lake.' },
{ name: 'Elqui Valley', detail: 'Vineyards and very clear skies.' },
], climateNormals: { city: 'Santiago', period: '1991–2020', source: { name: 'Chilean Weather Service normals, via Wikipedia: Santiago', url: 'https://en.wikipedia.org/wiki/Santiago' },
highC: [30.4, 29.7, 27.9, 23.3, 19.2, 16.0, 15.7, 17.6, 20.1, 23.1, 26.6, 29.0],
lowC: [13.6, 13.0, 11.5, 8.8, 6.6, 4.7, 3.8, 4.9, 6.8, 8.5, 10.4, 12.2],
rainMm: [1, 1, 4, 18, 43, 80, 50, 44, 25, 12, 5, 3] } };
