import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FB: Source = { name: 'CIA World Factbook: South Korea', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/ks.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'The southern half of the Korean Peninsula, with thousands of islands, the largest of them Jeju.', stats: [
{ ...shared['Area'], note: 'World Bank figure. About the size of Iceland.' },
{ label: 'Neighbours', value: '1 border', note: 'North Korea only, across the Demilitarized Zone.', confidence: 'official', source: FB },
{ label: 'Land border', value: '237 km', note: 'All with North Korea.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '2,413 km', note: 'Yellow Sea to the west, Korea Strait to the south, East Sea (Sea of Japan) to the east.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '347,900 km²', note: 'Exclusive economic zone. Some limits with neighbours are not settled.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
{ label: 'Highest point', value: '1,950 m', note: 'Hallasan, a volcano on Jeju Island.', confidence: 'official', source: FB },
{ label: 'Lowest point', value: '0 m', note: 'Sea level.', confidence: 'official', source: FB },
{ label: 'Longest river', value: 'Nakdong, 521 km', note: 'The Han, which flows through Seoul, is nearly as long.', confidence: 'official', source: { name: 'Wikipedia: Geography of South Korea', url: 'https://en.wikipedia.org/wiki/Geography_of_South_Korea' } },
] },
{ title: 'Climate', intro: 'Four clear seasons: cold dry winters and hot, humid summers with a monsoon rainy season.', stats: [
{ label: 'Type', value: 'Continental, Subtropical', note: 'Continental in the north and inland; humid subtropical along the south coast and on Jeju.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of South Korea', url: 'https://en.wikipedia.org/wiki/Geography_of_South_Korea#Climate' } },
{ label: 'Mean temperature', value: '12.5 °C', year: '1991–2020', note: 'Average over the whole country, computed from monthly reanalysis data.', confidence: 'computed', source: { name: 'Our World in Data: average surface temperature (Copernicus ERA5)', url: 'https://ourworldindata.org/grapher/average-monthly-surface-temperature' } },
{ label: 'Rainfall', indicator: 'rain', value: '1,274 mm', year: '2022', note: 'Average annual rainfall; most falls in summer.', confidence: 'official', source: { name: 'World Bank / FAO AQUASTAT: average precipitation in depth', url: 'https://data.worldbank.org/indicator/AG.LND.PRCP.MM?locations=KR' } },
{ label: 'Record high', value: '42.5 °C', year: '2026', note: 'Yangsan, South Gyeongsang, on 2 August 2026.', confidence: 'official', source: { name: 'Al Jazeera: South Korea has hottest day on record', url: 'https://aljazeera.com/news/2026/8/2/south-korea-has-hottest-day-on-record-amid-extreme-weather-globally' } },
{ label: 'Record low', value: '−32.6 °C', year: '1981', note: 'Yangpyeong, January 1981.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of South Korea, weather records', url: 'https://en.wikipedia.org/wiki/Geography_of_South_Korea#Climate' } },
{ label: 'Main hazard', value: 'Typhoons', note: 'Typically one to three a year, bringing wind and floods. Heatwaves are a growing danger.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'Mostly hills and mountains, with plains along the west and south coasts.', stats: [
{ label: 'Mean elevation', value: '282 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Taebaek Mountains', detail: 'The spine running down the east side.' },
{ name: 'Sobaek Mountains', detail: 'A range cutting south-west across the country.' },
{ name: 'Han River plain', detail: 'Lowland around Seoul.' },
{ name: 'Honam plains', detail: 'Rice country in the south-west.' },
{ name: 'Southern and western coasts', detail: 'Ragged shores with thousands of islands and wide tidal flats.' },
{ name: 'Jeju', detail: 'A volcanic island built around Hallasan.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Much of it was replanted after the Korean War.' },
{ label: 'Commonest tree', value: 'Korean red pine', note: 'The most widespread single species; oaks of several kinds together cover more.', confidence: 'estimate', source: { name: 'Wikipedia: Pinus densiflora', url: 'https://en.wikipedia.org/wiki/Pinus_densiflora' } },
{ label: 'Agricultural land', value: '16.0%', year: '2024', note: 'Share of land area.', confidence: 'official', source: { name: 'World Bank (AG.LND.AGRI.ZS)', url: 'https://data.worldbank.org/indicator/AG.LND.AGRI.ZS?locations=KR' } },
{ label: 'Protected land', value: '17.7%', year: '2025', note: 'Share of land under protection, as reported to international databases.', confidence: 'official', source: { name: 'World Bank (ER.LND.PTLD.ZS)', url: 'https://data.worldbank.org/indicator/ER.LND.PTLD.ZS?locations=KR' } },
], items: [
{ name: 'Coal', detail: 'Small anthracite reserves, little mined today.' },
{ name: 'Tungsten', detail: 'Large deposits at Sangdong.' },
{ name: 'Graphite', detail: 'Natural deposits.' },
{ name: 'Molybdenum', detail: 'A metal used to harden steel.' },
{ name: 'Lead', detail: 'Small deposits.' },
{ name: 'Hydropower', detail: 'Dams on the main rivers.' },
] },
], landscapes: [
{ name: 'Seoraksan', detail: 'Granite peaks and autumn colour in the north-east.' },
{ name: 'Hallasan', detail: 'A crater-topped volcano on Jeju.' },
{ name: 'Seongsan Ilchulbong', detail: 'A great tuff cone rising from the sea.' },
{ name: 'Jirisan', detail: 'The highest massif on the mainland.' },
{ name: 'Getbol tidal flats', detail: 'Vast mudflats full of shellfish and migrating birds.' },
{ name: 'Dadohae islands', detail: 'A sea dotted with islands off the south-west.' },
{ name: 'Boseong tea fields', detail: 'Curving rows of green tea on hillsides.' },
{ name: 'Upo Wetland', detail: 'A large old inland marsh.' },
], climateNormals: { city: 'Seoul', period: '1991–2020', source: { name: 'KMA normals, via Wikipedia: Seoul', url: 'https://en.wikipedia.org/wiki/Seoul#Climate' },
highC: [2.1, 5.1, 11.0, 17.9, 23.6, 27.6, 29.0, 30.0, 26.2, 20.2, 11.9, 4.2],
lowC: [-5.5, -3.2, 1.9, 8.0, 13.5, 18.7, 22.3, 22.9, 17.7, 10.6, 3.5, -3.4],
rainMm: [17, 28, 37, 73, 104, 130, 414, 348, 142, 52, 51, 23] } };
