import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Uruguay', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/uy.json' };
const CLIMATE: Source = { name: 'Wikipedia: Climate of Uruguay', url: 'https://en.wikipedia.org/wiki/Climate_of_Uruguay' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Nineteen departments of rolling grassland between Brazil, the Uruguay River and the Río de la Plata.', stats: [
{ ...shared['Area'], note: 'World Bank figure. The second smallest country in South America.' },
{ label: 'Neighbours', value: '2 borders', note: 'Argentina and Brazil.', confidence: 'official', source: FB },
{ label: 'Land border', value: '1,591 km', note: 'Most of it, 1,050 km, is with Brazil.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '660 km', note: 'On the Atlantic and the Río de la Plata.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '143,100 km²', note: 'Exclusive economic zone in the Atlantic.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('URY', 'A modest hill in the south-east, in Maldonado.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Atlantic coast.', confidence: 'official', source: FB },
longestRiver('URY', 'Full length, from Brazil to the Río de la Plata; it forms the border with Argentina.'),
] },
{ title: 'Climate', intro: 'Mild and even across the country, with sudden changes of weather.', stats: [
{ label: 'Type', value: 'Subtropical', note: 'Humid subtropical (Cfa) almost everywhere.', confidence: 'official', source: CLIMATE },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall, spread fairly evenly through the year.' },
{ label: 'Record high', value: '44.0 °C', note: 'Paysandú, on a January day.', confidence: 'official', source: CLIMATE },
{ label: 'Record low', value: '−11.0 °C', note: 'Melo, on a June day.', confidence: 'official', source: CLIMATE },
{ label: 'Main hazard', value: 'Floods', note: 'Rivers flood towns; droughts and the cold pampero wind also strike.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'Low plains and gentle ridges, with no mountains.', stats: [
{ label: 'Mean elevation', value: '109 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Rolling plains', detail: 'Grassland that covers most of the country.' },
{ name: 'Cuchilla de Haedo', detail: 'A long low ridge in the north.' },
{ name: 'Cuchilla Grande', detail: 'The main ridge in the east.' },
{ name: 'Atlantic coast', detail: 'Sandy beaches, dunes and lagoons.' },
{ name: 'River lowlands', detail: 'Flat land along the Uruguay and Negro rivers.' },
{ name: 'Río de la Plata shore', detail: 'Fertile land and beaches along the great estuary.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Native river woods and large tree plantations.' },
{ label: 'Commonest tree', value: 'Eucalyptus', note: 'Introduced from Australia and planted widely for wood pulp.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Uruguay', url: 'https://en.wikipedia.org/wiki/Geography_of_Uruguay' } },
{ ...shared['Agricultural land'], note: 'Share of land area, mostly natural pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Pasture', detail: 'Feeds cattle and sheep, which outnumber people.' },
{ name: 'Farmland', detail: 'Soybeans, rice, wheat and barley.' },
{ name: 'Water', detail: 'Rivers, dams and the Guarani underground reserve.' },
{ name: 'Wind', detail: 'Turbines supply a large part of the power.' },
{ name: 'Timber', detail: 'Eucalyptus and pine for pulp mills.' },
{ name: 'Stone', detail: 'Granite, marble and agates.' },
] },
], landscapes: [
{ name: 'Pampa grasslands', detail: 'Wide grazing land ridden by gauchos.' },
{ name: 'Punta del Este', detail: 'A beach resort on a narrow point between estuary and ocean.' },
{ name: 'Cabo Polonio', detail: 'A village among dunes with a lighthouse and sea lions.' },
{ name: 'Quebrada de los Cuervos', detail: 'A green gorge in the eastern hills.' },
{ name: 'Rocha lagoons', detail: 'Coastal lakes full of birds.' },
{ name: 'Palm groves of Rocha', detail: 'Thousands of old butia palms on the eastern plains.' },
{ name: 'Río de la Plata', detail: 'A brown, sea-wide estuary along the south.' },
], climateNormals: { city: 'Montevideo', period: '1991–2020', source: { name: 'Uruguayan Institute of Meteorology, via Wikipedia: Montevideo', url: 'https://en.wikipedia.org/wiki/Montevideo' },
highC: [27.8, 27.0, 25.3, 22.0, 18.5, 15.6, 14.7, 16.7, 17.9, 20.7, 23.7, 26.4],
lowC: [18.8, 18.6, 17.1, 14.1, 11.0, 8.1, 7.3, 8.5, 9.9, 12.4, 14.7, 17.1],
rainMm: [95, 94, 106, 111, 83, 89, 93, 90, 92, 102, 96, 91] } };
