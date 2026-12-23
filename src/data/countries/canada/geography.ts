import type { Geography, Source } from '../../types';
import { shared } from './shared';

const FB: Source = { name: 'CIA World Factbook: Canada', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/ca.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Ten provinces and three northern territories stretching from the Atlantic to the Pacific and far into the Arctic.', stats: [
{ ...shared['Area'], note: 'World Bank figure. The national figure, including all lakes and rivers, is 9,984,670 km²: the second largest country after Russia.' },
{ label: 'Neighbours', value: 'USA, Greenland', note: 'The border with Greenland (Denmark) is a short line across tiny Hans Island, agreed in 2022. The French islands of Saint Pierre and Miquelon lie off Newfoundland.', confidence: 'official', source: FB },
{ label: 'Land border', value: '8,892 km', note: 'Almost all with the United States, including Alaska: the longest border between two countries. Only 1.3 km is with Greenland.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '202,080 km', note: 'The longest of any country, thanks to more than 36,000 Arctic islands.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '5.71M km²', note: 'Exclusive economic zone on three oceans.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
{ label: 'Highest point', value: '5,959 m', note: 'Mount Logan in the Saint Elias Mountains of Yukon.', confidence: 'official', source: FB },
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Atlantic, Pacific and Arctic coasts.', confidence: 'official', source: FB },
{ label: 'Longest river', value: 'Mackenzie, 4,241 km', note: 'Measured with its headwaters, it flows north to the Arctic Ocean.', confidence: 'official', source: FB },
] },
{ title: 'Climate', intro: 'Long cold winters over most of the country, milder on the Pacific coast and in the far south.', stats: [
{ label: 'Type', value: 'Subarctic, Continental, Tundra', note: 'Subarctic (Dfc) covers the largest part; humid continental (Dfb) holds most of the people; the far north is tundra. Coastal British Columbia is oceanic.', confidence: 'estimate', source: { name: 'Wikipedia: Temperature in Canada', url: 'https://en.wikipedia.org/wiki/Temperature_in_Canada' } },
{ label: 'Mean temperature', value: '−4.03 °C', year: '1991–2020', note: 'Average over the whole territory, pulled down by the Arctic. The southern cities are much warmer.', confidence: 'estimate', source: { name: 'Wikipedia: List of countries by average yearly temperature', url: 'https://en.wikipedia.org/wiki/List_of_countries_by_average_yearly_temperature' } },
{ label: 'Rainfall', indicator: 'rain', value: '537 mm', year: '2022', note: 'Average annual rain and snow over the whole country; the Pacific coast is far wetter than the north.', confidence: 'official', source: { name: 'World Bank / FAO AQUASTAT: average precipitation in depth', url: 'https://data.worldbank.org/indicator/AG.LND.PRCP.MM?locations=CA' } },
{ label: 'Record high', value: '49.6 °C', year: '2021', note: 'Lytton, British Columbia, 29 June 2021, during a western heat wave. The village burned the next day.', confidence: 'official', source: { name: 'Wikipedia: Lytton, British Columbia', url: 'https://en.wikipedia.org/wiki/Lytton,_British_Columbia' } },
{ label: 'Record low', value: '−63.0 °C', year: '1947', note: 'Snag, Yukon, 3 February 1947.', confidence: 'official', source: { name: 'Wikipedia: Snag, Yukon', url: 'https://en.wikipedia.org/wiki/Snag,_Yukon' } },
{ label: 'Main hazard', value: 'Wildfires', note: 'The 2023 fire season burned a record area. Floods, ice storms and winter storms also strike, and there is earthquake risk on the Pacific coast.', confidence: 'estimate', source: { name: 'Wikipedia: 2023 Canadian wildfires', url: 'https://en.wikipedia.org/wiki/2023_Canadian_wildfires' } },
] },
{ title: 'Terrain', intro: 'Mountains in the west, plains in the middle and the old rock of the Canadian Shield around Hudson Bay.', stats: [
{ label: 'Mean elevation', value: '487 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Canadian Shield', detail: 'Ancient rock, lakes and forest covering about half the country.' },
{ name: 'Western Cordillera', detail: 'The Rockies, Coast Mountains and other ranges.' },
{ name: 'Interior Plains', detail: 'Flat prairie farmland and northern forest.' },
{ name: 'St Lawrence Lowlands', detail: 'Fertile valley where many Canadians live.' },
{ name: 'Appalachian region', detail: 'Old, worn hills in the Atlantic provinces and Quebec.' },
{ name: 'Arctic Archipelago', detail: 'A vast maze of islands, much of it ice and tundra.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Much of it is the northern boreal forest.' },
{ label: 'Commonest tree', value: 'Black spruce', note: 'The typical tree of the boreal forest, found in every province and territory.', confidence: 'estimate', source: { name: 'Wikipedia: Picea mariana', url: 'https://en.wikipedia.org/wiki/Picea_mariana' } },
{ label: 'Agricultural land', value: '6.5%', year: '2024', note: 'Share of land area; most of it is in the Prairie provinces.', confidence: 'official', source: { name: 'World Bank (AG.LND.AGRI.ZS)', url: 'https://data.worldbank.org/indicator/AG.LND.AGRI.ZS?locations=CA' } },
{ label: 'Protected land', value: '12.9%', year: '2025', note: 'Share of land under protection, as reported to international databases. Canada aims for 30% by 2030.', confidence: 'official', source: { name: 'World Bank (ER.LND.PTLD.ZS)', url: 'https://data.worldbank.org/indicator/ER.LND.PTLD.ZS?locations=CA' } },
], items: [
{ name: 'Oil and gas', detail: 'Alberta’s oil sands hold one of the largest reserves in the world.' },
{ name: 'Fresh water', detail: 'Lakes and rivers cover about 9% of the country.' },
{ name: 'Timber', detail: 'Vast forests supply lumber and paper.' },
{ name: 'Potash', detail: 'Saskatchewan is the world’s leading producer.' },
{ name: 'Uranium', detail: 'Among the largest producers, from northern Saskatchewan.' },
{ name: 'Metals', detail: 'Gold, nickel, copper, iron ore and zinc.' },
] },
], landscapes: [
{ name: 'Canadian Rockies', detail: 'Turquoise lakes and peaks in Banff and Jasper.' },
{ name: 'Niagara Falls', detail: 'Great waterfalls shared with the United States.' },
{ name: 'Bay of Fundy', detail: 'Some of the highest tides in the world.' },
{ name: 'The Prairies', detail: 'Wide grain fields under big skies.' },
{ name: 'Boreal forest', detail: 'A belt of spruce, lakes and wetland across the north.' },
{ name: 'Arctic tundra', detail: 'Treeless land of permafrost, caribou and polar bears.' },
{ name: 'Great Lakes', detail: 'Four of the five are shared with the United States.' },
{ name: 'Pacific rainforest', detail: 'Huge cedars and firs on the coast of British Columbia.' },
], climateNormals: { city: 'Ottawa (international airport)', period: '1991–2020', source: { name: 'Environment Canada normals, via Wikipedia: Ottawa', url: 'https://en.wikipedia.org/wiki/Ottawa' },
highC: [-5.5, -3.6, 2.4, 11.3, 19.6, 24.4, 27.0, 25.8, 21.0, 13.0, 5.8, -1.9],
lowC: [-14.3, -13.2, -7.1, 0.5, 7.5, 12.9, 15.4, 14.3, 9.6, 3.4, -2.4, -9.6],
rainMm: [70, 50, 66, 81, 75, 97, 89, 79, 90, 87, 74, 72] } };
