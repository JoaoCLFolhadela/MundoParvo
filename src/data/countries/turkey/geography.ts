import type { Geography } from '../../types';
import { shared } from './shared';

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A large peninsula, Anatolia, with a small corner in Europe across the Bosporus.', stats: [
{ ...shared['Area'], note: 'World Bank figure. About 3% of the land is in Europe.' },
{ label: 'Neighbours', value: '8 borders', note: 'Greece, Bulgaria, Georgia, Armenia, Azerbaijan, Iran, Iraq and Syria.', confidence: 'official', source: { name: 'CIA World Factbook: Turkey', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/tu.json' } },
{ label: 'Land border', value: '2,816 km', note: 'The longest stretch, 899 km, is with Syria.', confidence: 'official', source: { name: 'CIA World Factbook: Turkey', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/tu.json' } },
{ label: 'Coastline', value: '7,200 km', note: 'On the Black, Aegean and Mediterranean seas and the Sea of Marmara.', confidence: 'official', source: { name: 'CIA World Factbook: Turkey', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/tu.json' } },
{ label: 'Sea zone', value: '262,000 km²', note: 'Waters in the Black Sea, Mediterranean and straits. Limits with Greece and Cyprus are disputed.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
{ label: 'Highest point', value: '5,137 m', note: 'Mount Ararat, in the far east.', confidence: 'official', source: { name: 'CIA World Factbook: Turkey', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/tu.json' } },
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Mediterranean.', confidence: 'official', source: { name: 'CIA World Factbook: Turkey', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/tu.json' } },
{ label: 'Longest river', value: 'Kızılırmak, 1,355 km', note: 'The longest river wholly inside Turkey. It flows to the Black Sea. The Euphrates is longer in total.', confidence: 'official', source: { name: 'Wikipedia: K%C4%B1z%C4%B1l%C4%B1rmak River', url: 'https://en.wikipedia.org/wiki/K%C4%B1z%C4%B1l%C4%B1rmak_River' } }
] },
{ title: 'Climate', intro: 'Mild, wet winters and dry summers on the coasts; harsher, drier weather inland.', stats: [
{ label: 'Type', value: 'Mediterranean, Semi-arid, Continental', note: 'Mediterranean (Csa) on the south and west coasts, semi-arid (BSk) on the central plateau, continental in the east; the Black Sea coast is wet and mild.', confidence: 'estimate', source: { name: 'Wikipedia: Climate of Turkey', url: 'https://en.wikipedia.org/wiki/Climate_of_Turkey' } },
{ label: 'Mean temperature', value: '13.9 °C', year: '1991–2020', note: 'National average. 2025 reached 15.1 °C.', confidence: 'official', source: { name: 'Turkish State Meteorological Service: State of the Climate 2025', url: 'https://www.mgm.gov.tr/eng/Yearly-Climate/State_of_the_Climate_in_Turkey_in_2025.pdf' } },
{ label: 'Rainfall', indicator: 'rain', value: '593 mm', year: '2022', note: 'Average annual rainfall over the whole country. 2025 was very dry.', confidence: 'official', source: { name: 'World Bank / FAO AQUASTAT: average precipitation in depth', url: 'https://data.worldbank.org/indicator/AG.LND.PRCP.MM?locations=TR' } },
{ label: 'Record high', value: '50.5 °C', year: '2025', note: 'Silopi, in the southeast, July 2025.', confidence: 'official', source: { name: 'Hürriyet Daily News: all-time heat record', url: 'https://www.hurriyetdailynews.com/turkiye-breaks-all-time-heat-record-with-50-5-degrees-in-southeast-211911' } },
{ label: 'Record low', value: '−46.4 °C', year: '1990', note: 'Çaldıran, near Lake Van, January 1990.', confidence: 'estimate', source: { name: 'Wikipedia: Climate of Turkey', url: 'https://en.wikipedia.org/wiki/Climate_of_Turkey' } },
{ label: 'Main hazard', value: 'Earthquakes', note: 'The February 2023 earthquakes killed more than 50,000 people in Turkey.', confidence: 'official', source: { name: 'CIA World Factbook: Turkey', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/tu.json' } }
] },
{ title: 'Terrain', intro: 'A high central plateau ringed by mountains, with narrow coastal plains.', stats: [
{ label: 'Mean elevation', value: '1,132 m', confidence: 'estimate', source: { name: 'CIA World Factbook: Turkey', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/tu.json' } }
], items: [
{ name: 'Anatolian Plateau', detail: 'High, dry plains in the middle of the country.' },
{ name: 'Pontic Mountains', detail: 'A green wall along the Black Sea.' },
{ name: 'Taurus Mountains', detail: 'Limestone ranges along the south.' },
{ name: 'Eastern Highlands', detail: 'The highest ground, with volcanoes and Lake Van.' },
{ name: 'Aegean valleys', detail: 'Broad fertile river valleys running to the sea.' },
{ name: 'Thrace', detail: 'Rolling lowland in the European corner.' }
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Most forest is on the mountains near the coasts.' },
{ label: 'Commonest tree', value: 'Oak', note: 'Oaks of several species cover more forest area than any other kind of tree.', confidence: 'estimate', source: { name: 'General Directorate of Forestry', url: 'https://www.ogm.gov.tr/' } },
{ label: 'Agricultural land', value: '50.2%', year: '2024', note: 'Share of land area, including pasture.', confidence: 'official', source: { name: 'World Bank (AG.LND.AGRI.ZS)', url: 'https://data.worldbank.org/indicator/AG.LND.AGRI.ZS?locations=TR' } },
{ label: 'Protected land', value: '7%', year: '2025', note: 'Share of land under protection, as reported to international databases.', confidence: 'official', source: { name: 'World Bank (ER.LND.PTLD.ZS)', url: 'https://data.worldbank.org/indicator/ER.LND.PTLD.ZS?locations=TR' } }
], items: [
{ name: 'Boron', detail: 'Turkey holds most of the world’s known reserves.' },
{ name: 'Coal', detail: 'Mostly low-grade lignite burned for power.' },
{ name: 'Marble', detail: 'A leading exporter of natural stone.' },
{ name: 'Chromium', detail: 'Long-standing mines of chrome ore.' },
{ name: 'Water', detail: 'Big dams on the Euphrates and Tigris.' },
{ name: 'Gold and copper', detail: 'Growing mines, often disputed locally.' }
] }
], landscapes: [
{ name: 'Cappadocia', detail: 'Fairy chimneys, cave churches and balloons.' },
{ name: 'Pamukkale', detail: 'White terraces of mineral hot springs.' },
{ name: 'Lycian coast', detail: 'Pine cliffs, turquoise coves and old tombs.' },
{ name: 'Mount Ararat', detail: 'A snow-capped volcano near Armenia and Iran.' },
{ name: 'Lake Van', detail: 'A vast salty lake with no outlet.' },
{ name: 'Lake Tuz', detail: 'A shallow salt lake that dries to a white flat.' },
{ name: 'Kaçkar Mountains', detail: 'Misty high pastures above the Black Sea.' },
{ name: 'Bosporus', detail: 'The strait dividing Europe and Asia in Istanbul.' }
], climateNormals: { city: 'Ankara', period: '1991–2020', source: { name: 'Turkish State Meteorological Service normals, via Wikipedia: Ankara', url: 'https://en.wikipedia.org/wiki/Ankara' }, highC: [
4.7,
7.4,
12.2,
17.5,
22.8,
27.3,
31.0,
31.0,
26.5,
20.3,
13.0,
6.7
], lowC: [
-2.2,
-1.2,
1.9,
6.0,
10.5,
14.1,
17.2,
17.4,
13.1,
8.4,
2.7,
-0.3
], rainMm: [
39,
37,
47,
45,
51,
40,
15,
15,
18,
33,
32,
43
] } };
