import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Peru', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/pe.json' };
const LIMA: Source = { name: 'SENAMHI normals, via Wikipedia: Lima', url: 'https://en.wikipedia.org/wiki/Lima' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A desert coast, the high Andes and a wide stretch of Amazon forest.', stats: [
{ ...shared['Area'], note: 'World Bank figure. The third largest country in South America.' },
{ label: 'Neighbours', value: '5 borders', note: 'Ecuador, Colombia, Brazil, Bolivia and Chile.', confidence: 'official', source: FB },
{ label: 'Land border', value: '7,062 km', note: 'The longest stretch, 2,659 km, is with Brazil.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '2,414 km', note: 'All on the Pacific.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '858,000 km²', note: 'Exclusive economic zone in the Pacific.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('PER', 'In the Cordillera Blanca, Áncash.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Pacific coast, as the Factbook gives it.', confidence: 'official', source: FB },
longestRiver('PER', 'Full length, to the Atlantic; its farthest sources are in Peru.'),
] },
{ title: 'Climate', intro: 'Dry on the coast, cool to freezing in the mountains, hot and wet in the forest.', stats: [
{ label: 'Type', value: 'Tropical rainforest, Mountain, Desert', note: 'Rainforest in the Amazon lowland, mountain climates in the Andes and a cool desert along the coast.', confidence: 'estimate', source: { name: 'Wikipedia: Climate of Peru', url: 'https://en.wikipedia.org/wiki/Climate_of_Peru' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'National average; the coast gets almost none.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No reliable national record was found.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No reliable national record was found.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Earthquakes', note: 'The coast faces quakes and tsunamis. El Niño brings floods and landslides.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'Three worlds side by side: coast, mountains and forest.', stats: [
{ label: 'Mean elevation', value: '1,555 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Coastal desert', detail: 'A narrow dry strip crossed by river valleys.' },
{ name: 'Western Andes', detail: 'Steep ranges rising sharply from the coast.' },
{ name: 'Cordillera Blanca', detail: 'Snow peaks and glaciers in Áncash.' },
{ name: 'Altiplano', detail: 'The high plain around Lake Titicaca.' },
{ name: 'Cloud forest', detail: 'Misty eastern slopes of the Andes.' },
{ name: 'Amazon lowland', detail: 'Flat rainforest threaded by great rivers.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Mostly Amazon rainforest.' },
{ label: 'Commonest tree', value: 'Huacrapona palm', note: 'A stilt-rooted palm (Iriartea deltoidea), very common in the western Amazon.', confidence: 'estimate', source: { name: 'Wikipedia: Iriartea', url: 'https://en.wikipedia.org/wiki/Iriartea' } },
{ ...shared['Agricultural land'], note: 'Share of land area, much of it pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Copper', detail: 'Among the largest producers in the world.' },
{ name: 'Gold', detail: 'Big mines, and much illegal digging.' },
{ name: 'Silver and zinc', detail: 'A leading source of both.' },
{ name: 'Natural gas', detail: 'The Camisea fields in the Cusco forest.' },
{ name: 'Fish', detail: 'Huge anchoveta shoals off the coast.' },
{ name: 'Timber', detail: 'Wood from the Amazon forests.' },
] },
], landscapes: [
{ name: 'Sacred Valley', detail: 'Terraced fields along the Urubamba near Cusco.' },
{ name: 'Colca Canyon', detail: 'A deep gorge where condors soar.' },
{ name: 'Cordillera Blanca', detail: 'Snowy summits and turquoise lakes.' },
{ name: 'Lake Titicaca', detail: 'A vast high lake shared with Bolivia.' },
{ name: 'Paracas', detail: 'Red desert cliffs meeting a sea full of birds.' },
{ name: 'Manú', detail: 'Forest from the Andes down to the Amazon.' },
{ name: 'Huacachina', detail: 'A small oasis among tall dunes.' },
{ name: 'Vinicunca', detail: 'A mountain striped in many colours.' },
], climateNormals: { city: 'Lima', period: '1991–2020', source: LIMA,
highC: [26.8, 28.0, 27.6, 25.4, 22.8, 20.5, 19.6, 19.2, 19.6, 20.8, 22.4, 24.4],
lowC: [20.4, 21.0, 20.5, 18.7, 17.3, 16.6, 15.9, 15.4, 15.3, 16.0, 17.1, 18.6],
rainMm: [0.8, 0.4, 0.4, 0.1, 0.3, 0.7, 1.0, 1.5, 0.7, 0.2, 0.1, 0.2] } };
