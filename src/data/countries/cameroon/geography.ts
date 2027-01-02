import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Cameroon', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cm.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Ten regions reaching from the Gulf of Guinea to Lake Chad.', stats: [
{ ...shared['Area'], note: 'World Bank figure.' },
{ label: 'Neighbours', value: '6 borders', note: 'Nigeria, Chad, the Central African Republic, the Republic of the Congo, Gabon and Equatorial Guinea.', confidence: 'official', source: FB },
{ label: 'Land border', value: '5,018 km', note: 'The longest stretch, 1,975 km, is with Nigeria.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '402 km', note: 'On the Bight of Biafra.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '15,200 km²', note: 'Exclusive economic zone, hemmed in by neighbours’ waters.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('CMR', 'An active volcano by the sea, also called Fako.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Atlantic coast.', confidence: 'official', source: FB },
longestRiver('CMR', 'Full length; it rises in Cameroon and joins the Niger in Nigeria.'),
] },
{ title: 'Climate', intro: 'Very wet on the coast, with two rainy seasons in the south and a long dry season in the north.', stats: [
{ label: 'Type', value: 'Tropical savanna, Tropical monsoon, Semi-arid', note: 'Savanna over much of the centre and north, very wet tropics on the coast, rainforest in the south and dry steppe in the far north.', confidence: 'estimate', source: FB },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No official national record was found.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No official national record was found.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Floods', note: 'Heavy floods strike the far north and Douala. Mount Cameroon erupts from time to time.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'A coastal plain, forested plateaus, volcanic highlands in the west and flat plains in the north.', stats: [
{ label: 'Mean elevation', value: '667 m', confidence: 'official', source: FB },
], items: [
{ name: 'Coastal plain', detail: 'Low, hot and very wet, with mangroves.' },
{ name: 'Cameroon volcanic line', detail: 'A chain of volcanoes and crater lakes in the west.' },
{ name: 'Western Highlands', detail: 'Cool green hills of the Grassfields.' },
{ name: 'Adamawa Plateau', detail: 'High grassland that splits north from south.' },
{ name: 'Southern Plateau', detail: 'Rolling country under rainforest.' },
{ name: 'Chad plain', detail: 'Flat, dry lowland in the far north.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Part of the Congo Basin rainforest.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national count of trees by species was found.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Oil', detail: 'Offshore fields, now slowly declining.' },
{ name: 'Natural gas', detail: 'Exported by a floating plant off Kribi.' },
{ name: 'Timber', detail: 'Tropical hardwoods from the southern forests.' },
{ name: 'Iron ore', detail: 'Large deposits near the coast and in the south.' },
{ name: 'Bauxite', detail: 'Unmined deposits on the Adamawa Plateau.' },
{ name: 'Water power', detail: 'Big dams on the Sanaga river.' },
] },
], landscapes: [
{ name: 'Mount Cameroon', detail: 'A great volcano rising straight from the ocean.' },
{ name: 'Lobé Falls', detail: 'Waterfalls tumbling into the sea near Kribi.' },
{ name: 'Ring Road Grassfields', detail: 'Green hills, palaces and crater lakes in the northwest.' },
{ name: 'Dja forest', detail: 'Deep rainforest almost ringed by one river.' },
{ name: 'Rhumsiki', detail: 'Stone spires of old volcanoes in the Mandara Mountains.' },
{ name: 'Waza', detail: 'Savanna with elephants and giraffes.' },
{ name: 'Limbe beaches', detail: 'Black volcanic sand below the mountain.' },
], climateNormals: { city: 'Yaoundé', period: '1991–2020', source: { name: 'Wikipedia: Yaoundé', url: 'https://en.wikipedia.org/wiki/Yaound%C3%A9' },
highC: [30.6, 31.7, 31.1, 30.4, 29.8, 28.5, 27.4, 27.4, 27.5, 28.8, 29.5, 30.0],
lowC: [19.1, 19.8, 19.8, 19.8, 19.8, 19.3, 18.9, 18.9, 19.1, 19.1, 19.4, 19.1],
rainMm: [21, 47, 125, 171, 199, 143, 60, 78, 235, 294, 108, 27] } };
