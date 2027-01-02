import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Uganda', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ug.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A green, landlocked plateau on the equator, with great lakes and mountain rims.', stats: [
{ ...shared['Area'], note: 'World Bank figure. Lakes and swamps cover a large part.' },
{ label: 'Neighbours', value: '5 borders', note: 'Kenya, Tanzania, Rwanda, DR Congo and South Sudan.', confidence: 'official', source: FB },
{ label: 'Land border', value: '2,729 km', note: 'The longest stretch, 877 km, is with DR Congo.', confidence: 'official', source: FB },
{ label: 'Coastline', value: 'None', note: 'Landlocked, with long lake shores.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: 'None', note: 'Landlocked.', confidence: 'official', source: FB },
highestPoint('UGA', 'Margherita Peak in the Rwenzori, on the DR Congo border.'),
{ label: 'Lowest point', value: '614 m', note: 'On the Albert Nile in the north.', confidence: 'official', source: FB },
longestRiver('UGA', 'Full length, to the Mediterranean; only part of it crosses Uganda.'),
] },
{ title: 'Climate', intro: 'Warm but mild for the equator thanks to height, with two rainy seasons in the south.', stats: [
{ label: 'Type', value: 'Tropical savanna, Tropical rainforest, Semi-arid', note: 'Savanna over most of the country, rainforest climate near Lake Victoria and in parts of the west, semi-arid in the northeast (Karamoja).', confidence: 'estimate', source: FB },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No reliable national record was found.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No reliable national record was found; the high Rwenzori freezes.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Floods', note: 'Also droughts, especially in Karamoja, and deadly landslides on the slopes of Mount Elgon.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'A high plateau between two branches of the Rift Valley system, ringed by mountains.', stats: [
{ label: 'Mean elevation', value: 'No comparable figure', note: 'No sourced national average was found. Most of the country is high plateau.', confidence: 'unavailable' },
], items: [
{ name: 'Central plateau', detail: 'Rolling hills and swampy valleys.' },
{ name: 'Albertine Rift', detail: 'A deep western trough holding Lakes Albert and Edward.' },
{ name: 'Rwenzori Mountains', detail: 'Snow and glaciers on the equator.' },
{ name: 'Mount Elgon', detail: 'A huge old volcano on the Kenyan border.' },
{ name: 'Virunga volcanoes', detail: 'Forested cones in the far southwest.' },
{ name: 'Lake basins', detail: 'Wetlands around Lakes Victoria and Kyoga.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Forests have shrunk with farming and charcoal burning.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national tree count naming one species was found.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Fertile soil', detail: 'Bananas, coffee, tea and maize grow well.' },
{ name: 'Oil', detail: 'Fields found in 2006 near Lake Albert.' },
{ name: 'Gold', detail: 'Mined on a small scale; much is also refined and re-exported.' },
{ name: 'Water power', detail: 'Dams on the Nile supply most electricity.' },
{ name: 'Fish', detail: 'Nile perch and tilapia from the big lakes.' },
{ name: 'Limestone', detail: 'Feeds the cement works.' },
] },
], landscapes: [
{ name: 'Lake Victoria', detail: 'The largest lake in Africa, shared with Kenya and Tanzania.' },
{ name: 'Murchison Falls', detail: 'The Nile forces through a narrow gorge.' },
{ name: 'Bwindi forest', detail: 'Misty rainforest that shelters mountain gorillas.' },
{ name: 'Rwenzori', detail: 'Giant lobelias, bogs and icy peaks.' },
{ name: 'Sipi Falls', detail: 'Waterfalls on the foothills of Mount Elgon.' },
{ name: 'Queen Elizabeth Park', detail: 'Savanna and crater lakes with tree-climbing lions.' },
{ name: 'Lake Bunyonyi', detail: 'Island-dotted lake among terraced hills.' },
{ name: 'Kidepo Valley', detail: 'Remote, dry wilderness in the northeast.' },
], climateNormals: { city: 'Kampala', period: '1991–2020', source: { name: 'Wikipedia: Kampala', url: 'https://en.wikipedia.org/wiki/Kampala' },
highC: [28.3, 28.6, 27.8, 26.2, 25.8, 25.7, 25.4, 25.9, 26.8, 27.1, 26.9, 27.4],
lowC: [17.1, 17.5, 17.4, 17.1, 16.9, 16.5, 16.1, 16.0, 16.3, 16.6, 16.8, 16.9],
rainMm: [46, 61, 131, 169, 138, 66, 43, 86, 108, 121, 140, 95] } };
