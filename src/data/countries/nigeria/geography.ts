import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Nigeria', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ni.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Thirty-six states and the capital territory, from the Gulf of Guinea to the edge of the Sahel.', stats: [
{ ...shared['Area'], note: 'World Bank figure.' },
{ label: 'Neighbours', value: '4 borders', note: 'Benin, Niger, Chad and Cameroon.', confidence: 'official', source: FB },
{ label: 'Land border', value: '4,477 km', note: 'The longest stretch, 1,975 km, is with Cameroon.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '853 km', note: 'On the Gulf of Guinea.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '179,700 km²', note: 'Exclusive economic zone in the Atlantic.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('NGA', 'On the Mambilla Plateau, near Cameroon.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Atlantic coast.', confidence: 'official', source: FB },
longestRiver('NGA', 'Full length, from Guinea to the Atlantic; it does not all lie in Nigeria.'),
] },
{ title: 'Climate', intro: 'Wet in the south, with a long dry season in the north.', stats: [
{ label: 'Type', value: 'Tropical savanna, Tropical monsoon, Semi-arid', note: 'Savanna (Aw) over most of the country, monsoon (Am) near the coast, semi-arid (BS) in the far north.', confidence: 'estimate', source: { name: 'Wikipedia: Climate of Nigeria', url: 'https://en.wikipedia.org/wiki/Climate_of_Nigeria' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average over the whole country; the south gets far more than the north.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No official national record was found.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No official national record was found.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Floods', note: 'The 2022 floods killed hundreds and drove over a million from home. Drought and desert spread strike the north.', confidence: 'estimate', source: { name: 'Wikipedia: 2022 Nigeria floods', url: 'https://en.wikipedia.org/wiki/2022_Nigeria_floods' } },
] },
{ title: 'Terrain', intro: 'Southern lowlands rise to central plateaus, with mountains in the southeast and plains in the north.', stats: [
{ label: 'Mean elevation', value: '380 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Niger Delta', detail: 'Creeks and swamps where the river meets the sea.' },
{ name: 'Coastal lowlands', detail: 'Lagoons and mangroves along the south.' },
{ name: 'Niger and Benue valleys', detail: 'Broad troughs that meet in the middle of the country.' },
{ name: 'Jos Plateau', detail: 'Cool granite highland in the centre.' },
{ name: 'Eastern highlands', detail: 'Mountains along the Cameroon border.' },
{ name: 'Northern plains', detail: 'Flat, dry country towards Sokoto and Lake Chad.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Rainforest survives mainly in the south and southeast.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national count of trees by species was found.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area used for crops and grazing.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Oil', detail: 'Mostly from the Niger Delta and offshore.' },
{ name: 'Natural gas', detail: 'Large reserves, much of them shipped as liquefied gas.' },
{ name: 'Tin and niobium', detail: 'Mined on the Jos Plateau.' },
{ name: 'Limestone', detail: 'The base of a large cement industry.' },
{ name: 'Coal and iron ore', detail: 'Coal at Enugu, iron ore around Itakpe.' },
{ name: 'Farmland', detail: 'Cassava, yams, maize, sorghum and cocoa.' },
] },
], landscapes: [
{ name: 'Niger Delta', detail: 'A maze of creeks and mangroves.' },
{ name: 'Zuma Rock', detail: 'A huge bare granite dome near Abuja.' },
{ name: 'Jos Plateau', detail: 'Rocky highland with a mild climate.' },
{ name: 'Obudu Plateau', detail: 'Misty green uplands in Cross River State.' },
{ name: 'Mambilla Plateau', detail: 'High grassland where tea is grown.' },
{ name: 'Cross River forest', detail: 'Rainforest that shelters rare gorillas.' },
{ name: 'Yankari', detail: 'Savanna reserve with elephants and warm springs.' },
{ name: 'Lake Chad', detail: 'A shallow lake that rises and shrinks.' },
], climateNormals: { city: 'Abuja', period: '1991–2020', source: { name: 'NOAA normals, via Wikipedia: Abuja', url: 'https://en.wikipedia.org/wiki/Abuja' },
highC: [35.2, 36.9, 37.3, 35.6, 32.9, 30.8, 29.5, 28.7, 29.9, 31.3, 34.2, 35.0],
lowC: [18.5, 21.6, 24.1, 24.4, 23.3, 22.3, 22.0, 21.8, 21.6, 21.6, 19.7, 17.7],
rainMm: [1, 6, 22, 73, 157, 194, 250, 308, 229, 170, 10, 1] } };
