import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Tanzania', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/tz.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A mainland on the Indian Ocean together with the islands of Zanzibar, Pemba and Mafia, in 31 regions.', stats: [
{ ...shared['Area'], note: 'World Bank figure, lakes included.' },
{ label: 'Neighbours', value: '8 borders', note: 'Kenya, Uganda, Rwanda, Burundi, DR Congo, Zambia, Malawi and Mozambique.', confidence: 'official', source: FB },
{ label: 'Land border', value: '4,161 km', note: 'The longest stretch, 840 km, is with Mozambique.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '1,424 km', note: 'All on the Indian Ocean.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '242,600 km²', note: 'Exclusive economic zone in the Indian Ocean.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('TZA', 'A dormant volcano near the Kenyan border.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the coast. The floor of Lake Tanganyika lies far below it.', confidence: 'official', source: FB },
longestRiver('TZA', 'Full length. The Kagera, a headstream feeding Lake Victoria, runs through Tanzania.'),
] },
{ title: 'Climate', intro: 'Hot and humid on the coast, drier in the central plateau and cool in the highlands.', stats: [
{ label: 'Type', value: 'Tropical savanna, Semi-arid, Mountain', note: 'Savanna (Aw) over most of the country, semi-arid (BSh) in the centre, cooler highlands in the north and south.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Tanzania', url: 'https://en.wikipedia.org/wiki/Geography_of_Tanzania' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: '39.4 °C', year: '2007', note: 'Zanzibar airport.', confidence: 'estimate', source: { name: 'Wikipedia: List of weather records', url: 'https://en.wikipedia.org/wiki/List_of_weather_records' } },
{ label: 'Record low', value: 'No comparable figure', note: 'No official national record was found. The summit of Kilimanjaro is far below freezing at night.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Floods and drought', note: 'Floods strike in the rainy season; long droughts hurt farms and herds.', confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'A coastal plain rising to a wide inland plateau, cut by rift valleys and crowned by volcanoes.', stats: [
{ label: 'Mean elevation', value: '1,018 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Coastal plain', detail: 'Low, humid land with mangroves and coral shores.' },
{ name: 'Central plateau', detail: 'Broad dry uplands of bush and woodland.' },
{ name: 'Northern highlands', detail: 'Kilimanjaro, Meru and the crater highlands.' },
{ name: 'Southern Highlands', detail: 'Cool green uplands north of Lake Malawi.' },
{ name: 'Eastern Arc Mountains', detail: 'Old forested ranges rich in rare life.' },
{ name: 'Rift valleys', detail: 'Deep troughs holding long lakes such as Tanganyika.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Much of it is open miombo woodland.' },
{ label: 'Commonest tree', value: 'Miombo trees', note: 'Brachystegia and related trees dominate the woodland of the south and west. No count by single species was found.', confidence: 'estimate', source: { name: 'Wikipedia: Miombo', url: 'https://en.wikipedia.org/wiki/Miombo' } },
{ ...shared['Agricultural land'], note: 'Share of land area, much of it pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Gold', detail: 'Large mines around Lake Victoria.' },
{ name: 'Natural gas', detail: 'Fields in the south and offshore.' },
{ name: 'Tanzanite', detail: 'A gemstone mined near Arusha.' },
{ name: 'Diamonds', detail: 'The Williamson mine has worked since the 1940s.' },
{ name: 'Coal and iron', detail: 'Deposits in the south-west.' },
{ name: 'Nickel', detail: 'Deposits in the north-west awaiting development.' },
] },
], landscapes: [
{ name: 'Kilimanjaro', detail: 'A snow-capped volcano above the savanna.' },
{ name: 'Serengeti', detail: 'Endless grass plains of the great migration.' },
{ name: 'Ngorongoro', detail: 'A vast crater full of wildlife.' },
{ name: 'Zanzibar coast', detail: 'White sand, coral reefs and dhows.' },
{ name: 'Lake Natron', detail: 'A red soda lake where flamingos breed.' },
{ name: 'Selous and Ruaha', detail: 'Wild southern rivers, baobabs and elephants.' },
{ name: 'Usambara Mountains', detail: 'Misty forest hills near the coast.' },
], climateNormals: { city: 'Dodoma', period: '1991–2020', source: { name: 'NOAA normals, via Wikipedia: Dodoma', url: 'https://en.wikipedia.org/wiki/Dodoma' },
highC: [29.7, 29.8, 29.6, 28.8, 28.2, 27.4, 26.6, 27.5, 29.2, 30.8, 31.5, 30.6],
lowC: [19.3, 19.2, 19.0, 18.4, 17.1, 15.1, 14.2, 14.9, 15.9, 17.5, 18.8, 19.3],
rainMm: [140, 117, 111, 44, 5, 0, 0, 0, 0, 6, 28, 143] } };
