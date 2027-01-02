import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Ghana', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/gh.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Sixteen regions on the Gulf of Guinea, with the Greenwich meridian running through the country.', stats: [
{ ...shared['Area'], note: 'World Bank figure, inland water included.' },
{ label: 'Neighbours', value: '3 borders', note: 'Côte d’Ivoire, Burkina Faso and Togo.', confidence: 'official', source: FB },
{ label: 'Land border', value: '2,420 km', note: 'The longest stretch, 1,098 km, is with Togo.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '539 km', note: 'On the Gulf of Guinea.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '228,500 km²', note: 'Exclusive economic zone in the Atlantic.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('GHA', 'In the hills near the Togo border.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Atlantic coast.', confidence: 'official', source: FB },
longestRiver('GHA', 'Full length, from its sources in Burkina Faso to the sea.'),
] },
{ title: 'Climate', intro: 'Warm all year, wetter in the south-west and drier in the north, with a surprisingly dry coast around Accra.', stats: [
{ label: 'Type', value: 'Tropical savanna, Tropical monsoon, Semi-arid', note: 'Savanna over most of the country, monsoon rains in the south-west, and a dry strip on the south-east coast.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Ghana', url: 'https://en.wikipedia.org/wiki/Geography_of_Ghana' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: '43.8 °C', year: '2017', note: 'Navrongo, in the far north.', confidence: 'estimate', source: { name: 'Wikipedia: Navrongo', url: 'https://en.wikipedia.org/wiki/Navrongo' } },
{ label: 'Record low', value: 'No comparable figure', note: 'No official national record was found.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Floods', note: 'Floods strike Accra and the Volta basin; the north also suffers droughts.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Ghana', url: 'https://en.wikipedia.org/wiki/Geography_of_Ghana' } },
] },
{ title: 'Terrain', intro: 'Mostly low plains, with plateaus and ridges in the south and east.', stats: [
{ label: 'Mean elevation', value: '190 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Coastal plain', detail: 'Sandy shores and lagoons along the Gulf of Guinea.' },
{ name: 'Volta Basin', detail: 'A broad lowland covering much of the centre and north.' },
{ name: 'Lake Volta', detail: 'A huge reservoir behind the Akosombo Dam.' },
{ name: 'Kwahu Plateau', detail: 'High ground dividing the southern rivers from the Volta.' },
{ name: 'Akwapim-Togo ranges', detail: 'Wooded ridges along the east, with the highest peaks.' },
{ name: 'Ashanti uplands', detail: 'Hilly forest country around Kumasi.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Rainforest in the south-west and wooded savanna elsewhere.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national count of trees by species was found.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area, including tree crops such as cocoa.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Gold', detail: 'One of the largest producers in Africa.' },
{ name: 'Cocoa', detail: 'The second largest grower in the world.' },
{ name: 'Oil and gas', detail: 'Offshore fields, pumping oil since 2010.' },
{ name: 'Bauxite', detail: 'Ore for aluminium.' },
{ name: 'Manganese', detail: 'Mined in the south-west for over a century.' },
{ name: 'Timber', detail: 'Tropical hardwoods from the southern forests.' },
] },
], landscapes: [
{ name: 'Lake Volta', detail: 'A vast man-made lake with drowned trees and island villages.' },
{ name: 'Kakum rainforest', detail: 'Tall forest crossed by a walkway high in the canopy.' },
{ name: 'Mole savanna', detail: 'Open woodland with elephants and antelopes.' },
{ name: 'Wli Falls', detail: 'A tall waterfall in the eastern hills, home to fruit bats.' },
{ name: 'Lake Bosumtwi', detail: 'A round lake in an ancient meteorite crater.' },
{ name: 'Gulf coast', detail: 'Palm beaches, fishing canoes and old forts.' },
{ name: 'Afadja ridges', detail: 'Green mountains along the Togo border.' },
], climateNormals: { city: 'Accra', period: '1991–2020', source: { name: 'Climate normals, via Wikipedia: Accra', url: 'https://en.wikipedia.org/wiki/Accra' },
highC: [32.6, 33.0, 33.0, 32.7, 31.8, 29.8, 28.6, 28.4, 29.6, 31.1, 32.1, 32.4],
lowC: [24.5, 25.4, 25.4, 25.3, 24.7, 23.8, 23.3, 22.9, 23.4, 23.8, 24.6, 24.7],
rainMm: [12, 26, 61, 88, 151, 190, 63, 21, 43, 80, 37, 27] } };
