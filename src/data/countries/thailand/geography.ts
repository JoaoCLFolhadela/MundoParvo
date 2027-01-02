import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';


export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Seventy-six provinces and Bangkok, with a long southern arm down the Malay Peninsula.', stats: [
{ ...shared['Area'], note: 'World Bank figure.' },
{ label: 'Neighbours', value: '4 borders', note: 'Myanmar, Laos, Cambodia and Malaysia.', confidence: 'official', source: { name: 'CIA World Factbook: Thailand', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/th.json' } },
{ label: 'Land border', value: '5,673 km', note: 'The longest stretch, 2,416 km, is with Myanmar.', confidence: 'official', source: { name: 'CIA World Factbook: Thailand', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/th.json' } },
{ label: 'Coastline', value: '3,219 km', note: 'On the Gulf of Thailand and the Andaman Sea.', confidence: 'official', source: { name: 'CIA World Factbook: Thailand', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/th.json' } },
{ label: 'Sea zone', value: '299,900 km²', note: 'Exclusive economic zone in both seas.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('THA', 'In the northwest, near Chiang Mai.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Gulf of Thailand.', confidence: 'official', source: { name: 'CIA World Factbook: Thailand', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/th.json' } },
longestRiver('THA', 'Full length; along Thailand it mostly forms the border with Laos.'),
] },
{ title: 'Climate', intro: 'Hot all year, with monsoon rains from about May to October and a cooler dry season from November.', stats: [
{ label: 'Type', value: 'Tropical savanna, Tropical monsoon', note: 'Savanna (Aw) over most of the country, monsoon (Am) in parts of the south and east.', confidence: 'estimate', source: { name: 'Wikipedia: Climate of Thailand', url: 'https://en.wikipedia.org/wiki/Climate_of_Thailand' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: '44.6 °C', year: '2023', note: 'Tak, April 2023.', confidence: 'estimate', source: { name: 'AccuWeather: highest temperature on record', url: 'https://www.accuweather.com/en/weather-news/thailand-notches-highest-temperature-on-record-as-monster-heat-wave-roasts-southeast-asia/1514765' } },
{ label: 'Record low', value: '−1.4 °C', year: '1974', note: 'Sakon Nakhon, January 1974. Frost forms on some northern peaks.', confidence: 'estimate', source: { name: 'Wikipedia: Climate of Thailand', url: 'https://en.wikipedia.org/wiki/Climate_of_Thailand' } },
{ label: 'Main hazard', value: 'Floods', note: 'The floods of 2011 reached the edges of Bangkok and halted many factories. Drought also strikes.', confidence: 'estimate', source: { name: 'Wikipedia: 2011 Thailand floods', url: 'https://en.wikipedia.org/wiki/2011_Thailand_floods' } },
] },
{ title: 'Terrain', intro: 'A central river plain, mountains in the north and west and a high plateau in the northeast.', stats: [
{ label: 'Mean elevation', value: '287 m', confidence: 'estimate', source: { name: 'CIA World Factbook: Thailand', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/th.json' } },
], items: [
{ name: 'Central plain', detail: 'The wide rice lands of the Chao Phraya river.' },
{ name: 'Khorat Plateau', detail: 'A dry upland covering the northeast.' },
{ name: 'Northern highlands', detail: 'Forested ridges and valleys.' },
{ name: 'Western ranges', detail: 'Mountains along the border with Myanmar.' },
{ name: 'Eastern coast', detail: 'Hills, beaches and fruit orchards.' },
{ name: 'Southern peninsula', detail: 'A narrow neck of land between two seas.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Includes some planted forest.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national count by species was found. Rubber trees cover very large plantations.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area, much of it rice.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Natural gas', detail: 'Fields under the Gulf of Thailand.' },
{ name: 'Rubber', detail: 'Among the largest producers in the world.' },
{ name: 'Rice', detail: 'A leading exporter.' },
{ name: 'Tin', detail: 'Once a major export from the south.' },
{ name: 'Gypsum', detail: 'Among the larger producers.' },
{ name: 'Fisheries', detail: 'Catches and shrimp farms on both coasts.' },
] },
], landscapes: [
{ name: 'Phang Nga Bay', detail: 'Limestone towers rising from green water.' },
{ name: 'Doi Inthanon', detail: 'Cloud forest on the highest mountain.' },
{ name: 'Khao Yai', detail: 'Forest with elephants, hornbills and waterfalls.' },
{ name: 'Khao Sok', detail: 'Old rainforest and a lake among karst cliffs.' },
{ name: 'Similan Islands', detail: 'White sand and coral in the Andaman Sea.' },
{ name: 'Erawan Falls', detail: 'Turquoise pools in the west.' },
{ name: 'Phu Kradueng', detail: 'A flat-topped mountain with pine grassland.' },
{ name: 'Sam Roi Yot', detail: 'Limestone peaks beside coastal marshes.' },
], climateNormals: { city: 'Bangkok', period: '1991–2020', source: { name: 'Thai Meteorological Department normals, via Wikipedia: Bangkok', url: 'https://en.wikipedia.org/wiki/Bangkok' },
highC: [32.7, 33.7, 34.7, 35.7, 35.1, 34.1, 33.5, 33.3, 33.2, 33.3, 33.1, 32.3],
lowC: [23.4, 24.8, 26.4, 27.2, 26.9, 26.4, 26.1, 25.9, 25.4, 25.2, 24.7, 23.2],
rainMm: [24, 21, 51, 93, 217, 199, 190, 227, 336, 289, 45, 12] } };
