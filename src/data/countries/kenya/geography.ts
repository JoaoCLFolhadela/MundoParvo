import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Kenya', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ke.json' };
const NBO: Source = { name: 'Wikipedia: Nairobi (climate table)', url: 'https://en.wikipedia.org/wiki/Nairobi' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'On the equator in East Africa, from the Indian Ocean to Lake Victoria.', stats: [
{ ...shared['Area'], note: 'World Bank figure, inland water included.' },
{ label: 'Neighbours', value: '5 countries', note: 'Ethiopia, Somalia, South Sudan, Uganda and Tanzania.', confidence: 'official', source: FB },
{ label: 'Land border', value: '3,457 km', note: 'The longest stretch, 867 km, is with Ethiopia.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '536 km', note: 'On the Indian Ocean.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '114,300 km²', note: 'Exclusive economic zone in the Indian Ocean.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('KEN', 'An old volcano on the equator, with small glaciers.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Indian Ocean.', confidence: 'official', source: FB },
longestRiver('KEN', 'Flows from the central highlands to the Indian Ocean.'),
] },
{ title: 'Climate', intro: 'Hot and humid on the coast, cool in the highlands and dry across the north and east.', stats: [
{ label: 'Type', value: 'Semi-arid, Tropical savanna, Oceanic', note: 'Semi-arid and desert in the north and east, savanna near the coast and Lake Victoria, mild highland climate around Nairobi.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Kenya', url: 'https://en.wikipedia.org/wiki/Geography_of_Kenya' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No verified national record was found.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No verified national record was found. Mount Kenya freezes at night.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Drought', note: 'Repeated droughts hit herders and farmers. Floods strike in the rainy seasons.', confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'Low plains rise to highlands split by the Great Rift Valley.', stats: [
{ label: 'Mean elevation', value: '762 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Coastal belt', detail: 'Beaches, reefs and mangroves.' },
{ name: 'Eastern plains', detail: 'Low, dry bush covering much of the country.' },
{ name: 'Central highlands', detail: 'Fertile high ground around Mount Kenya.' },
{ name: 'Great Rift Valley', detail: 'A long trough with lakes and volcanoes.' },
{ name: 'Western plateau', detail: 'Green farmland falling to Lake Victoria.' },
{ name: 'Northern deserts', detail: 'Stony and sandy land around Lake Turkana.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Highland forests feed most of the rivers.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No count of trees by species was found. Acacias are typical of the dry lands.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area, mostly grazing.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Geothermal heat', detail: 'Steam under the Rift Valley.' },
{ name: 'Soda ash', detail: 'Mined from Lake Magadi.' },
{ name: 'Limestone', detail: 'Used for cement.' },
{ name: 'Fluorspar', detail: 'Found in the Kerio Valley.' },
{ name: 'Gemstones', detail: 'Including the green garnet tsavorite.' },
{ name: 'Wildlife', detail: 'The draw for safari tourism.' },
] },
], landscapes: [
{ name: 'Maasai Mara', detail: 'Grassland famous for the great wildebeest migration.' },
{ name: 'Mount Kenya', detail: 'Jagged peaks above bamboo forest and moorland.' },
{ name: 'Lake Turkana', detail: 'A vast jade lake in the northern desert.' },
{ name: 'Amboseli', detail: 'Elephant herds with Kilimanjaro behind.' },
{ name: 'Tsavo', detail: 'Huge parks of red earth and red-dusted elephants.' },
{ name: 'Hell’s Gate', detail: 'Cliffs, gorges and steam vents by Lake Naivasha.' },
{ name: 'Chalbi Desert', detail: 'A salt flat near Marsabit.' },
{ name: 'Diani coast', detail: 'White sand and coral reef.' },
], climateNormals: { city: 'Nairobi', period: '1991–2020', source: NBO,
highC: [26.9, 27.4, 28.0, 26.2, 24.9, 23.7, 23.6, 24.1, 26.3, 26.9, 25.3, 25.8],
lowC: [14.1, 14.1, 15.1, 15.4, 14.8, 13.1, 11.9, 12.5, 12.9, 14.3, 15.4, 14.8],
rainMm: [58, 36, 75, 130, 109, 29, 11, 19, 17, 50, 131, 85] } };
