import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Panama', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/pm.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Ten provinces and several Indigenous regions on the narrow land bridge between North and South America.', stats: [
{ ...shared['Area'], note: 'World Bank figure.' },
{ label: 'Neighbours', value: '2 borders', note: 'Costa Rica to the west and Colombia to the east.', confidence: 'official', source: FB },
{ label: 'Land border', value: '687 km', note: '348 km with Costa Rica and 339 km with Colombia.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '2,490 km', note: 'On both the Caribbean Sea and the Pacific.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '332,700 km²', note: 'Exclusive economic zone on two oceans.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('PAN', 'A volcano in Chiriquí, near Costa Rica.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on both coasts.', confidence: 'official', source: FB },
longestRiver('PAN', 'In the Darién, in the far east.'),
] },
{ title: 'Climate', intro: 'Hot and humid all year, with a long rainy season and a shorter dry one early in the year.', stats: [
{ label: 'Type', value: 'Tropical monsoon, Tropical savanna, Tropical rainforest', note: 'The Caribbean side is wettest; the Pacific side has a clear dry season; the high mountains are cooler.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Panama', url: 'https://en.wikipedia.org/wiki/Geography_of_Panama' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No official national record could be checked.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No official national record could be checked.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Floods', note: 'Heavy rains bring floods and landslides. Droughts can lower the water in the canal.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Panama', url: 'https://en.wikipedia.org/wiki/Geography_of_Panama' } },
] },
{ title: 'Terrain', intro: 'A spine of mountains and hills with lowlands along both coasts.', stats: [
{ label: 'Mean elevation', value: '360 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Cordillera Central', detail: 'The mountain range of the west.' },
{ name: 'Volcán Barú', detail: 'A dormant volcano above the western highlands.' },
{ name: 'Canal corridor', detail: 'A low gap with Gatún Lake, used by the canal.' },
{ name: 'Pacific lowlands', detail: 'Plains of farms and cattle, with most of the people.' },
{ name: 'Caribbean lowlands', detail: 'A wet, forested strip on the north coast.' },
{ name: 'Darién', detail: 'Forested hills and swamps in the east.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Rainforest covers much of the east and the Caribbean side.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national count of tree species was found.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area, mostly pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Canal location', detail: 'The shortcut between two oceans is the main asset.' },
{ name: 'Water', detail: 'Heavy rain fills the lakes that feed the canal and dams.' },
{ name: 'Copper', detail: 'A very large mine, closed since late 2023 after a court ruling.' },
{ name: 'Bananas', detail: 'A long-standing export crop.' },
{ name: 'Seafood', detail: 'Shrimp and fish from both coasts.' },
{ name: 'Timber', detail: 'Mahogany and other tropical woods.' },
] },
], landscapes: [
{ name: 'Darién Gap', detail: 'Dense forest that breaks the Pan-American Highway.' },
{ name: 'San Blas Islands', detail: 'Hundreds of coral islets in Guna Yala.' },
{ name: 'Coiba', detail: 'A former prison island, now a marine reserve.' },
{ name: 'Boquete highlands', detail: 'Cool coffee hills beside Volcán Barú.' },
{ name: 'Bocas del Toro', detail: 'Caribbean islands, mangroves and reefs.' },
{ name: 'Gatún Lake', detail: 'A man-made lake that ships cross.' },
{ name: 'Azuero Peninsula', detail: 'Dry hills, farms and old traditions.' },
], climateNormals: { city: 'Panama City', period: '1991–2020', source: { name: 'Wikipedia: Panama City', url: 'https://en.wikipedia.org/wiki/Panama_City' }, highC: [
32.3,
33.0,
33.6,
33.7,
32.3,
31.6,
31.7,
31.5,
31.0,
30.6,
30.7,
31.4,
], lowC: [
22.8,
23.0,
23.4,
24.2,
24.4,
24.2,
24.0,
23.9,
23.7,
23.5,
23.6,
23.2,
], rainMm: [
38,
13,
19,
74,
233,
245,
188,
224,
262,
335,
307,
130,
] } };
