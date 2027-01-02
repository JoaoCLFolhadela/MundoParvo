import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Honduras', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/ho.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Mountains inland, a long Caribbean coast and a short shore on the Pacific.', stats: [
{ ...shared['Area'], note: 'The second largest country in Central America.' },
{ label: 'Neighbours', value: '3 borders', note: 'Guatemala, El Salvador and Nicaragua.', confidence: 'official', source: FB },
{ label: 'Land border', value: '1,575 km', note: 'The longest stretch, 940 km, is with Nicaragua.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '823 km', note: '669 km on the Caribbean and 163 km on the Gulf of Fonseca.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '209,300 km²', note: 'Exclusive economic zone, mostly in the Caribbean.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('HND', 'In Celaque National Park.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Caribbean coast.', confidence: 'official', source: FB },
longestRiver('HND', 'Also called the Segovia; it forms much of the border with Nicaragua.'),
] },
{ title: 'Climate', intro: 'Hot in the lowlands and mild in the mountains, with a rainy season from May to October.', stats: [
{ label: 'Type', value: 'Tropical savanna, Tropical rainforest, Tropical monsoon', note: 'Savanna inland and in the south, wetter rainforest and monsoon climates along the Caribbean, and mild highlands.', confidence: 'estimate', source: { name: 'Wikipedia: Honduras', url: 'https://en.wikipedia.org/wiki/Honduras' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No verified national record was found.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No verified national record was found.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Hurricanes', note: 'Floods and landslides follow them. Mitch in 1998 was the worst.', confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'Rugged ranges cover most of the country, with narrow plains on the coasts.', stats: [
{ label: 'Mean elevation', value: '684 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Central highlands', detail: 'Steep ranges and valleys across the interior.' },
{ name: 'Sula Valley', detail: 'A rich lowland around San Pedro Sula.' },
{ name: 'Caribbean plain', detail: 'A hot, narrow strip of farms and ports.' },
{ name: 'La Mosquitia', detail: 'Wide wet forest, swamp and lagoons in the east.' },
{ name: 'Pacific lowland', detail: 'Dry plains around the Gulf of Fonseca.' },
{ name: 'Bay Islands', detail: 'Reef-fringed islands off the north coast.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Pine in the hills, broadleaf forest in the east.' },
{ label: 'Commonest tree', value: 'Pines', note: 'Pine forests cover large parts of the highlands; no tree-by-tree count was found.', confidence: 'estimate', source: { name: 'Wikipedia: Honduras', url: 'https://en.wikipedia.org/wiki/Honduras' } },
{ ...shared['Agricultural land'], note: 'Share of land area, including pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Timber', detail: 'Pine and tropical hardwoods.' },
{ name: 'Gold and silver', detail: 'Mined since colonial times.' },
{ name: 'Zinc and lead', detail: 'Mined in the western mountains.' },
{ name: 'Iron ore', detail: 'Deposits worked on a modest scale.' },
{ name: 'Fish and shrimp', detail: 'Shrimp farms on the Gulf of Fonseca.' },
{ name: 'Rivers', detail: 'Hydro dams, the largest at El Cajón.' },
] },
], landscapes: [
{ name: 'La Mosquitia', detail: 'One of the largest rainforests in Central America.' },
{ name: 'Bay Islands reef', detail: 'Coral and clear water around Roatán and Utila.' },
{ name: 'Celaque', detail: 'Cloud forest around the highest peak.' },
{ name: 'Lake Yojoa', detail: 'A green-ringed lake full of birds.' },
{ name: 'Pico Bonito', detail: 'A steep peak and waterfalls above La Ceiba.' },
{ name: 'Gulf of Fonseca', detail: 'Mangroves and volcanic islands on the Pacific.' },
{ name: 'Pulhapanzak', detail: 'A broad waterfall on the Lindo River.' },
{ name: 'Cayos Cochinos', detail: 'Small protected islands off the north coast.' },
], climateNormals: { city: 'Tegucigalpa', period: '1991–2020', source: { name: 'World Meteorological Organization, via Wikipedia: Tegucigalpa', url: 'https://en.wikipedia.org/wiki/Tegucigalpa' },
highC: [26.7, 28.3, 30.0, 31.1, 30.6, 28.9, 28.9, 29.4, 29.4, 27.8, 26.7, 26.7],
lowC: [13.9, 14.4, 15.0, 17.2, 18.3, 18.3, 17.8, 17.8, 17.8, 17.2, 16.1, 15.0],
rainMm: [8, 3, 8, 43, 107, 145, 61, 89, 132, 145, 58, 20] } };
