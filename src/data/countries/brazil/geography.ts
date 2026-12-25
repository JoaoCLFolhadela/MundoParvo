import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FB: Source = { name: 'CIA World Factbook: Brazil', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/br.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Twenty-six states and the Federal District, covering nearly half of South America.', stats: [
{ ...shared['Area'], note: 'World Bank figure. The fifth largest country in the world.' },
{ label: 'Neighbours', value: '10 borders', note: 'Uruguay, Argentina, Paraguay, Bolivia, Peru, Colombia, Venezuela, Guyana, Suriname and French Guiana (France).', confidence: 'official', source: FB },
{ label: 'Land border', value: '16,145 km', note: 'The longest stretch, 3,403 km, is with Bolivia.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '7,491 km', note: 'All on the Atlantic.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '3.69M km²', note: 'Exclusive economic zone in the Atlantic, including waters around oceanic islands.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
{ label: 'Highest point', value: '2,994 m', note: 'Pico da Neblina, near the Venezuelan border.', confidence: 'official', source: FB },
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Atlantic coast.', confidence: 'official', source: FB },
{ label: 'Longest river', value: 'Amazon, 6,400 km', note: 'Full length, from Peru to the Atlantic; it does not all lie in Brazil.', confidence: 'official', source: FB },
] },
{ title: 'Climate', intro: 'Mostly tropical: wet in the Amazon, with a dry season in the centre, and milder in the south.', stats: [
{ label: 'Type', value: 'Tropical savanna, Tropical rainforest, Subtropical', note: 'Savanna (Aw) in the centre, rainforest and monsoon in the Amazon, humid subtropical (Cfa) in the south; the northeast interior is semi-arid.', confidence: 'estimate', source: { name: 'Wikipedia: Climate of Brazil', url: 'https://en.wikipedia.org/wiki/Climate_of_Brazil' } },
{ label: 'Mean temperature', value: '24.95 °C', year: '1961–1990', note: 'Average over the whole territory.', confidence: 'estimate', source: { name: 'Wikipedia: List of countries by average yearly temperature', url: 'https://en.wikipedia.org/wiki/List_of_countries_by_average_yearly_temperature' } },
{ label: 'Rainfall', indicator: 'rain', value: '1,761 mm', year: '2022', note: 'Average annual rainfall over the whole country.', confidence: 'official', source: { name: 'World Bank / FAO AQUASTAT: average precipitation in depth', url: 'https://data.worldbank.org/indicator/AG.LND.PRCP.MM?locations=BR' } },
{ label: 'Record high', value: '44.8 °C', year: '2023', note: 'Araçuaí, Minas Gerais, November 2023.', confidence: 'official', source: { name: 'Wikipedia: Araçuaí', url: 'https://en.wikipedia.org/wiki/Ara%C3%A7ua%C3%AD' } },
{ label: 'Record low', value: '−14.0 °C', year: '1952', note: 'Caçador, Santa Catarina. Colder readings on southern peaks come from stations outside the official series.', confidence: 'estimate', source: { name: 'Wikipedia: Caçador', url: 'https://en.wikipedia.org/wiki/Ca%C3%A7ador' } },
{ label: 'Main hazard', value: 'Floods', note: 'Great floods hit Rio Grande do Sul in 2024. Droughts, landslides and forest fires also strike.', confidence: 'estimate', source: { name: 'Wikipedia: 2024 Rio Grande do Sul floods', url: 'https://en.wikipedia.org/wiki/2024_Rio_Grande_do_Sul_floods' } },
] },
{ title: 'Terrain', intro: 'The Amazon lowland in the north and old worn highlands over much of the rest.', stats: [
{ label: 'Mean elevation', value: '320 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Amazon lowland', detail: 'A vast, flat river basin under rainforest.' },
{ name: 'Brazilian Highlands', detail: 'Old plateaus across the centre and southeast.' },
{ name: 'Guiana Highlands', detail: 'Mountains and table-tops along the northern border.' },
{ name: 'Pantanal', detail: 'A low plain that floods every year.' },
{ name: 'Coastal plain', detail: 'A narrow strip where many of the big cities lie.' },
{ name: 'Southern plains', detail: 'Rolling grassland of the Pampa.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Most of it is the Amazon rainforest.' },
{ label: 'Commonest tree', value: 'Açaí palm', note: 'A wild açaí palm (Euterpe precatoria) is counted as the most numerous tree in the Amazon.', confidence: 'estimate', source: { name: 'Wikipedia: Euterpe precatoria', url: 'https://en.wikipedia.org/wiki/Euterpe_precatoria' } },
{ label: 'Agricultural land', value: '28.4%', year: '2024', note: 'Share of land area, mostly pasture.', confidence: 'official', source: { name: 'World Bank (AG.LND.AGRI.ZS)', url: 'https://data.worldbank.org/indicator/AG.LND.AGRI.ZS?locations=BR' } },
{ label: 'Protected land', value: '30.6%', year: '2025', note: 'Share of land under protection, as reported to international databases.', confidence: 'official', source: { name: 'World Bank (ER.LND.PTLD.ZS)', url: 'https://data.worldbank.org/indicator/ER.LND.PTLD.ZS?locations=BR' } },
], items: [
{ name: 'Iron ore', detail: 'Among the largest producers, from Pará and Minas Gerais.' },
{ name: 'Oil', detail: 'Large deep-sea fields beneath a layer of salt.' },
{ name: 'Niobium', detail: 'Brazil supplies most of the world’s niobium.' },
{ name: 'Water', detail: 'A very large share of the world’s river water.' },
{ name: 'Timber', detail: 'Natural forests and fast-growing eucalyptus plantations.' },
{ name: 'Gold and bauxite', detail: 'Important mines, and damaging illegal gold digging.' },
] },
], landscapes: [
{ name: 'Amazon rainforest', detail: 'The largest tropical forest on Earth.' },
{ name: 'Pantanal', detail: 'Wetland full of jaguars, caimans and birds.' },
{ name: 'Cerrado', detail: 'Wide savanna of twisted trees on the central plateau.' },
{ name: 'Caatinga', detail: 'Thorny dry scrub of the northeast.' },
{ name: 'Atlantic Forest', detail: 'Rich coastal forest, much reduced.' },
{ name: 'Lençóis Maranhenses', detail: 'White dunes with blue rain lagoons.' },
{ name: 'Iguaçu Falls', detail: 'Hundreds of cascades on the Argentine border.' },
{ name: 'Chapada Diamantina', detail: 'Table mountains, caves and waterfalls in Bahia.' },
], climateNormals: { city: 'Brasília', period: '1991–2020', source: { name: 'INMET normals, via Wikipedia: Brasília', url: 'https://en.wikipedia.org/wiki/Bras%C3%ADlia' },
highC: [26.9, 27.2, 27.0, 26.8, 26.0, 25.3, 25.6, 27.4, 29.1, 29.0, 27.0, 26.8],
lowC: [18.3, 18.2, 18.2, 17.7, 15.6, 14.2, 13.9, 15.3, 17.6, 18.5, 18.1, 18.3],
rainMm: [206, 180, 226, 145, 27, 3, 2, 16, 38, 142, 253, 241] } };
