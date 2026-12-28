import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Malaysia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/my.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Thirteen states and three federal territories, split between the Malay Peninsula and the north of Borneo.', stats: [
{ ...shared['Area'], note: 'World Bank figure. More than half lies on Borneo.' },
{ label: 'Neighbours', value: '3 borders', note: 'Thailand, Indonesia and Brunei. Singapore is joined by causeway and bridge.', confidence: 'official', source: FB },
{ label: 'Land border', value: '2,742 km', note: 'The longest stretch, 1,881 km, is with Indonesia on Borneo.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '4,675 km', note: 'On the Strait of Malacca and the South China, Sulu and Celebes seas.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '512,800 km²', note: 'Exclusive economic zone. Parts of the South China Sea are also claimed by others.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('MYS', 'In Sabah, on Borneo.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the coasts.', confidence: 'official', source: FB },
longestRiver('MYS', 'In Sarawak.'),
] },
{ title: 'Climate', intro: 'Hot and humid all year, with rain brought by two monsoons.', stats: [
{ label: 'Type', value: 'Tropical rainforest, Tropical monsoon', note: 'Rainforest climate (Af) over most of the land, monsoon (Am) in parts of the north.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Malaysia', url: 'https://en.wikipedia.org/wiki/Geography_of_Malaysia' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: '40.1 °C', year: '1998', note: 'Chuping, Perlis, April 1998.', confidence: 'official', source: { name: 'The Star: heat record', url: 'https://www.thestar.com.my/news/nation/2026/10/13/super-el-nino-forecast-from-march-to-may-2027-temperatures-may-break-401c-record' } },
{ label: 'Record low', value: '7.8 °C', year: '1978', note: 'Cameron Highlands, February 1978. Mountain summits without official stations get colder.', confidence: 'official', source: { name: 'Free Malaysia Today, citing the Meteorological Department', url: 'https://www.freemalaysiatoday.com/category/nation/2017/02/02/cameron-highlands-coldest-place-in-malaysia' } },
{ label: 'Main hazard', value: 'Floods', note: 'Monsoon floods are worst on the east coast of the peninsula. Landslides and smoke haze also strike.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'Coastal plains rising to forested hills and mountains.', stats: [
{ label: 'Mean elevation', value: '419 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Titiwangsa Mountains', detail: 'The spine of the peninsula.' },
{ name: 'West coast plain', detail: 'Where most people live.' },
{ name: 'East coast lowlands', detail: 'Beaches and rice land facing the monsoon.' },
{ name: 'Crocker Range', detail: 'Mountains of western Sabah, crowned by Kinabalu.' },
{ name: 'Sarawak interior', detail: 'Rugged uplands cut by long rivers.' },
{ name: 'Coastal swamps', detail: 'Peat forest and mangroves.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Some of the oldest rainforest on Earth.' },
{ label: 'Commonest tree', value: 'Oil palm', note: 'Planted over millions of hectares. No count of wild trees by species exists.', confidence: 'estimate', source: { name: 'Wikipedia: Palm oil production in Malaysia', url: 'https://en.wikipedia.org/wiki/Palm_oil_production_in_Malaysia' } },
{ ...shared['Agricultural land'], note: 'Mostly tree crops such as oil palm and rubber.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Natural gas', detail: 'Large offshore fields, much of it shipped as liquid gas.' },
{ name: 'Oil', detail: 'Offshore from Terengganu, Sabah and Sarawak.' },
{ name: 'Palm oil', detail: 'Second only to Indonesia in output.' },
{ name: 'Rubber', detail: 'Once the mainstay of the economy.' },
{ name: 'Timber', detail: 'Tropical hardwoods, especially from Borneo.' },
{ name: 'Tin', detail: 'Built towns in Perak and Selangor; little is mined now.' },
] },
], landscapes: [
{ name: 'Mount Kinabalu', detail: 'A granite summit above cloud forest.' },
{ name: 'Mulu caves', detail: 'Huge caverns and sharp limestone pinnacles.' },
{ name: 'Taman Negara', detail: 'Ancient rainforest in the heart of the peninsula.' },
{ name: 'Cameron Highlands', detail: 'Cool tea gardens in the hills.' },
{ name: 'Kinabatangan River', detail: 'Home of proboscis monkeys and pygmy elephants.' },
{ name: 'Langkawi', detail: 'Islands of limestone and mangrove.' },
{ name: 'Sipadan', detail: 'A coral wall famous among divers.' },
], climateNormals: { city: 'Kuala Lumpur (Subang)', period: '1991–2020', source: { name: 'WMO normals, via Wikipedia: Kuala Lumpur', url: 'https://en.wikipedia.org/wiki/Kuala_Lumpur' },
highC: [32.6, 33.3, 33.7, 33.7, 33.6, 33.3, 32.8, 32.8, 32.7, 32.6, 32.3, 32.0],
lowC: [23.8, 24.0, 24.5, 24.7, 25.0, 24.8, 24.4, 24.5, 24.2, 24.2, 24.1, 24.0],
rainMm: [227, 193, 270, 302, 230, 146, 165, 174, 220, 284, 356, 281] } };
