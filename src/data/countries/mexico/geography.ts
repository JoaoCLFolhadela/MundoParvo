import type { Geography } from '../../types';
import { shared } from './shared';

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A long land narrowing southwards from the United States border, with two great peninsulas.', stats: [{ ...shared['Area'], note: 'World Bank figure.' }, { label: 'Neighbours', value: 'USA, Guatemala, Belize', confidence: 'official', source: { name: 'CIA World Factbook: Mexico', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/mx.json' } }, { label: 'Land border', value: '4,389 km', note: '3,155 km with the United States, 958 km with Guatemala and 276 km with Belize.', confidence: 'official', source: { name: 'CIA World Factbook: Mexico', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/mx.json' } }, { label: 'Coastline', value: '9,330 km', note: 'On the Pacific, the Gulf of Mexico and the Caribbean.', confidence: 'official', source: { name: 'CIA World Factbook: Mexico', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/mx.json' } }, { label: 'Sea zone', value: '3.20M km²', note: 'Exclusive economic zone.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } }, { label: 'Highest point', value: '5,636 m', note: 'Pico de Orizaba (Citlaltépetl), a volcano.', confidence: 'official', source: { name: 'CIA World Factbook: Mexico', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/mx.json' } }, { label: 'Lowest point', value: '−10 m', note: 'Laguna Salada in Baja California.', confidence: 'official', source: { name: 'CIA World Factbook: Mexico', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/mx.json' } }, { label: 'Longest river', value: 'Rio Grande, 3,057 km', note: 'Called the Río Bravo in Mexico, it rises in the United States and forms much of the border.', confidence: 'official', source: { name: 'CIA World Factbook: Mexico', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/mx.json' } }] },
{ title: 'Climate', intro: 'Dry in the north, hot and wet in the south and mild in the central highlands.', stats: [
{ label: 'Type', value: 'Semi-arid, Tropical savanna, Desert', note: 'Dry climates cover the north (BS, BW), tropical ones the southern coasts and Yucatán (Aw), with mild highlands between.', confidence: 'estimate', source: { name: 'Wikipedia: Climate of Mexico', url: 'https://en.wikipedia.org/wiki/Climate_of_Mexico' } },
{ label: 'Mean temperature', value: '21.31 °C', year: '1991–2020', note: 'Average over the whole territory.', confidence: 'estimate', source: { name: 'Wikipedia: List of countries by average yearly temperature', url: 'https://en.wikipedia.org/wiki/List_of_countries_by_average_yearly_temperature' } },
{ label: 'Rainfall', indicator: 'rain', value: '758 mm', year: '2022', note: 'Average over the country; the south is far wetter than the north.', confidence: 'official', source: { name: 'World Bank / FAO AQUASTAT: average precipitation', url: 'https://data.worldbank.org/indicator/AG.LND.PRCP.MM?locations=MX' } },
{ label: 'Record high', value: '52.5 °C', year: '1966', note: 'San Luis Río Colorado, Sonora, 15 June 1966.', confidence: 'estimate', source: { name: 'Wikipedia: Climate of Mexico', url: 'https://en.wikipedia.org/wiki/Climate_of_Mexico' } },
{ label: 'Record low', value: '−29 °C', year: '1962', note: 'Los Lamentos, Chihuahua, 11 January 1962.', confidence: 'estimate', source: { name: 'Wikipedia: Climate of Mexico', url: 'https://en.wikipedia.org/wiki/Climate_of_Mexico' } },
{ label: 'Main hazard', value: 'Earthquakes', note: 'Strong quakes hit the centre and south. Hurricanes strike both coasts, and there are active volcanoes.', confidence: 'estimate', source: { name: 'CIA World Factbook: Mexico', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/mx.json' } }
] },
{ title: 'Terrain', intro: 'Two mountain chains frame a high central plateau.', stats: [
{ label: 'Mean elevation', value: '1,111 m', confidence: 'estimate', source: { name: 'CIA World Factbook: Mexico', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/mx.json' } }
], items: [
{ name: 'Mexican Plateau', detail: 'A broad high tableland in the north and centre.' },
{ name: 'Sierra Madre Occidental', detail: 'The western range, cut by deep canyons.' },
{ name: 'Sierra Madre Oriental', detail: 'The eastern range above the Gulf plain.' },
{ name: 'Volcanic Belt', detail: 'A line of high volcanoes across the centre.' },
{ name: 'Yucatán Peninsula', detail: 'A flat limestone shelf full of sinkholes.' },
{ name: 'Coastal plains', detail: 'Lowlands along the Gulf and Pacific shores.' }
] },
{ title: 'Land & resources', stats: [{ ...shared['Forest cover'], note: 'From pine and oak woods in the mountains to tropical forest in the south.' }, { label: 'Commonest tree', value: 'No comparable figure', note: 'Forests are extremely varied, with many pine and oak species and no reliable single leader.', confidence: 'official' }, { label: 'Agricultural land', value: '50.6%', year: '2024', note: 'Share of land area, much of it pasture.', confidence: 'official', source: { name: 'World Bank (AG.LND.AGRI.ZS)', url: 'https://data.worldbank.org/indicator/AG.LND.AGRI.ZS?locations=MX' } }, { label: 'Protected land', value: '15.3%', year: '2025', note: 'Share of land under protection.', confidence: 'official', source: { name: 'World Bank (ER.LND.PTLD.ZS)', url: 'https://data.worldbank.org/indicator/ER.LND.PTLD.ZS?locations=MX' } }], items: [
{ name: 'Oil', detail: 'Mostly from fields in and along the Gulf.' },
{ name: 'Silver', detail: 'The world’s largest producer.' },
{ name: 'Copper', detail: 'Large mines in Sonora.' },
{ name: 'Gold', detail: 'Mined in several northern states.' },
{ name: 'Zinc and lead', detail: 'From old mining districts such as Zacatecas.' },
{ name: 'Farm land', detail: 'Maize, avocados, tomatoes and more.' }
] }
], landscapes: [
{ name: 'Copper Canyon', detail: 'A system of deep gorges in Chihuahua.' },
{ name: 'Sonoran Desert', detail: 'Giant cacti and hot, dry plains.' },
{ name: 'Gulf of California', detail: 'A narrow sea rich in whales and fish.' },
{ name: 'Yucatán cenotes', detail: 'Water-filled sinkholes in limestone.' },
{ name: 'Volcanoes of the centre', detail: 'Snow-capped cones such as Popocatépetl.' },
{ name: 'Lacandon Jungle', detail: 'Tropical rainforest in Chiapas.' },
{ name: 'Caribbean coast', detail: 'White beaches and coral reefs.' },
{ name: 'Monarch butterfly forests', detail: 'Winter home of millions of butterflies.' }
], climateNormals: { city: 'Mexico City (Tacubaya)', period: '1991–2020', source: { name: 'Mexican weather service normals, via Wikipedia: Mexico City', url: 'https://en.wikipedia.org/wiki/Mexico_City' }, highC: [22.4, 24.3, 26.1, 27.5, 27.2, 25.8, 24.7, 24.6, 23.7, 23.5, 22.8, 22.4], lowC: [8.5, 9.5, 11.1, 13.1, 13.7, 13.8, 13.0, 13.2, 13.1, 11.8, 9.9, 8.5], rainMm: [12, 6, 12, 24, 59, 133, 174, 176, 158, 71, 17, 5] } };
