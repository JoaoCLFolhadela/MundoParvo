import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Cambodia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/cb.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A broad central plain around the Mekong and the Tonle Sap, ringed by hills and mountains.', stats: [
{ ...shared["Area"], note: "World Bank figure." },
{ label: "Neighbours", value: "3 borders", note: "Thailand, Laos and Vietnam.", confidence: 'official', source: FB },
{ label: "Land border", value: "2,530 km", note: "The longest stretch, 1,158 km, is with Vietnam.", confidence: 'official', source: FB },
{ label: "Coastline", value: "443 km", note: "On the Gulf of Thailand.", confidence: 'official', source: FB },
{ label: "Sea zone", value: "48,900 km²", note: "Exclusive economic zone in the Gulf of Thailand, partly disputed.", confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('KHM', 'In the Cardamom Mountains.'),
{ label: "Lowest point", value: "0 m", note: "Sea level on the Gulf of Thailand.", confidence: 'official', source: FB },
longestRiver('KHM', 'Full length, from the Tibetan Plateau to the South China Sea.'),
] },
{ title: 'Climate', intro: 'Hot all year, with a rainy season from about May to October and a dry one from November.', stats: [
{ label: "Type", value: "Tropical savanna, Tropical monsoon", note: "Savanna (Aw) over most of the country; monsoon (Am) on the wetter coast and mountains.", confidence: 'estimate', source: { name: 'Wikipedia: Geography of Cambodia', url: 'https://en.wikipedia.org/wiki/Geography_of_Cambodia' } },
{ ...shared["Mean temperature"], note: "Average over the whole territory." },
{ ...shared["Rainfall"], note: "Average annual rainfall over the whole country." },
{ label: "Record high", value: "42.6 °C", year: "2016", note: "Preah Vihear province, April 2016.", confidence: 'estimate', source: { name: 'Wikipedia: List of countries and territories by extreme temperatures', url: 'https://en.wikipedia.org/wiki/List_of_countries_and_territories_by_extreme_temperatures' } },
{ label: "Record low", value: "No comparable figure", note: "No reliable national record was found.", confidence: 'unavailable' },
{ label: "Main hazard", value: "Floods", note: "Monsoon floods are the main danger; droughts also strike.", confidence: 'official', source: FB },
] },
{ title: 'Terrain', intro: 'Mostly low, flat plains, with mountains in the southwest and along the north.', stats: [
{ label: "Mean elevation", value: "126 m", confidence: 'estimate', source: FB },
], items: [
{ name: 'Central plain', detail: 'Rice land that covers much of the country.' },
{ name: 'Tonle Sap basin', detail: 'A great lake and its flooded forests.' },
{ name: 'Mekong lowlands', detail: 'The river and its floodplain from north to south.' },
{ name: 'Cardamom Mountains', detail: 'Forested ranges in the southwest.' },
{ name: 'Dangrek Mountains', detail: 'A long escarpment on the Thai border.' },
{ name: 'Eastern highlands', detail: 'Rolling uplands of Mondulkiri and Ratanakiri.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared["Forest cover"], note: "Much has been cleared by logging and plantations." },
{ label: "Commonest tree", value: "No comparable figure", note: "No national count was found. The sugar palm is the most familiar sight among the rice fields.", confidence: 'unavailable' },
{ ...shared["Agricultural land"], note: "Share of land area, mostly rice and other crops." },
{ ...shared["Protected land"], note: "Share of land under protection, as reported to international databases." },
], items: [
{ name: 'Rice land', detail: 'The staple crop and an important export.' },
{ name: 'Fisheries', detail: 'The Tonle Sap is one of the richest inland fishing grounds.' },
{ name: 'Timber', detail: 'Forests under heavy pressure from logging.' },
{ name: 'Water power', detail: 'Rivers that drive several large dams.' },
{ name: 'Gemstones', detail: 'Rubies, sapphires and zircon, mainly in the west and northeast.' },
{ name: 'Offshore oil and gas', detail: 'Reserves in the Gulf of Thailand, largely untapped.' },
] },
], landscapes: [
{ name: 'Tonle Sap', detail: 'Floating villages on a lake that swells and shrinks.' },
{ name: 'Mekong at Kratié', detail: 'Wide river, sandbanks and river dolphins.' },
{ name: 'Cardamom Mountains', detail: 'One of the large rainforests of mainland Southeast Asia.' },
{ name: 'Mondulkiri hills', detail: 'Grassy uplands, forest and waterfalls.' },
{ name: 'Kampot and Kep coast', detail: 'Pepper farms, salt fields and fishing harbours.' },
{ name: 'Koh Rong islands', detail: 'White beaches and clear water.' },
{ name: 'Phnom Kulen', detail: 'A sacred plateau with carved riverbeds near Angkor.' },
], climateNormals: { city: 'Phnom Penh', period: '1991–2020', source: { name: 'Wikipedia: Phnom Penh, climate table', url: 'https://en.wikipedia.org/wiki/Phnom_Penh' },
highC: [31.5, 33.3, 34.7, 35.5, 35.0, 34.0, 33.1, 32.9, 32.3, 31.7, 31.5, 30.9],
lowC: [21.9, 22.9, 24.4, 25.6, 25.7, 25.1, 24.9, 24.8, 24.5, 24.4, 23.6, 22.4],
rainMm: [24, 14, 43, 85, 130, 161, 168, 185, 254, 260, 113, 38] } };
