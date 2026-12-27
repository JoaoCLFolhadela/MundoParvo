import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Vietnam', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/vm.json' };
const CLIMATE: Source = { name: 'Wikipedia: Climate of Vietnam', url: 'https://en.wikipedia.org/wiki/Climate_of_Vietnam' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A long S-shaped strip down the eastern side of mainland Southeast Asia, wide at both ends and thin in the middle.', stats: [
{ ...shared['Area'], note: 'World Bank figure.' },
{ label: 'Neighbours', value: '3 borders', note: 'China, Laos and Cambodia.', confidence: 'official', source: FB },
{ label: 'Land border', value: '4,616 km', note: 'The longest stretch, 2,161 km, is with Laos.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '3,444 km', note: 'Islands are not counted.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '754,000 km²', note: 'Sea around the coast and islands, in the South China Sea and Gulf of Thailand. Parts are disputed.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('VNM', 'In the far northwest, near the border with China.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the coast.', confidence: 'official', source: FB },
longestRiver('VNM', 'Full length, from the Tibetan Plateau to the delta; only the last part lies in Vietnam.'),
] },
{ title: 'Climate', intro: 'Monsoon country: cool, drizzly winters in the north, and a wet and a dry season in the south.', stats: [
{ label: 'Type', value: 'Tropical monsoon, Subtropical, Tropical savanna', note: 'Monsoon (Am) along much of the centre, humid subtropical (Cwa) in the north, savanna (Aw) in the south.', confidence: 'estimate', source: CLIMATE },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: '44.2 °C', year: '2023', note: 'Tương Dương, Nghệ An province, May 2023.', confidence: 'estimate', source: CLIMATE },
{ label: 'Record low', value: '−6.1 °C', year: '1974', note: 'Sa Pa, in the northern mountains.', confidence: 'estimate', source: CLIMATE },
{ label: 'Main hazard', value: 'Typhoons', note: 'They bring floods and landslides. The Mekong Delta is also sinking and turning salty.', confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'Two large river deltas joined by a narrow coast, with mountains and plateaus inland.', stats: [
{ label: 'Mean elevation', value: '398 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Red River Delta', detail: 'Flat, crowded rice land around Hanoi.' },
{ name: 'Mekong Delta', detail: 'A low maze of rivers and canals in the far south.' },
{ name: 'Northern mountains', detail: 'Steep ranges and terraced valleys towards China.' },
{ name: 'Annamite Range', detail: 'The long spine along the border with Laos.' },
{ name: 'Central Highlands', detail: 'Red-soil plateaus where coffee grows.' },
{ name: 'Central coast', detail: 'A thin plain of beaches and lagoons.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Includes a large area of planted forest.' },
{ label: 'Commonest tree', value: 'Acacia', note: 'Planted for wood chips and furniture, on about 2.5 million hectares. No count of wild trees by species was found.', confidence: 'estimate', source: { name: 'VietNamNet: acacia plantations', url: 'https://vietnamnet.vn/en/vietnam-has-world-s-largest-acacia-plantations-yet-most-timber-goes-to-chips-2563007.html' } },
{ ...shared['Agricultural land'], note: 'Share of land area, much of it rice and tree crops.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Rice land', detail: 'The two deltas feed the country and much of the export trade.' },
{ name: 'Rare earths', detail: 'Large deposits, still little mined.' },
{ name: 'Bauxite', detail: 'Big reserves in the Central Highlands.' },
{ name: 'Coal', detail: 'Mined mainly in Quảng Ninh.' },
{ name: 'Oil and gas', detail: 'Offshore fields in the south.' },
{ name: 'Hydropower', detail: 'Many dams on mountain rivers.' },
] },
], landscapes: [
{ name: 'Hạ Long Bay', detail: 'Limestone towers rising from green sea.' },
{ name: 'Phong Nha caves', detail: 'Huge caverns and underground rivers.' },
{ name: 'Sa Pa terraces', detail: 'Rice steps cut into steep mountainsides.' },
{ name: 'Tràng An', detail: 'Karst peaks and boat channels near Ninh Bình.' },
{ name: 'Mekong Delta', detail: 'Orchards, floating markets and waterways.' },
{ name: 'Mũi Né dunes', detail: 'Red and white sand hills by the sea.' },
{ name: 'Hà Giang karst', detail: 'Rugged stone plateau on the northern border.' },
{ name: 'Cát Tiên', detail: 'Lowland jungle with gibbons and crocodiles.' },
], climateNormals: { city: 'Hanoi', period: '1991–2020', source: { name: 'Wikipedia: Hanoi', url: 'https://en.wikipedia.org/wiki/Hanoi' },
highC: [19.7, 20.1, 22.9, 27.2, 31.4, 32.9, 33.1, 32.3, 31.2, 28.8, 25.3, 22.0],
lowC: [14.1, 15.3, 18.1, 21.7, 24.6, 26.1, 26.3, 26.0, 24.9, 22.3, 18.9, 15.6],
rainMm: [20, 20, 36, 104, 165, 264, 254, 274, 228, 155, 61, 20] } };
