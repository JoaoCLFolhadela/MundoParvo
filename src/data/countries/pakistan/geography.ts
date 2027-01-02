import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Pakistan', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/pk.json' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Four provinces and the capital territory, plus Azad Kashmir and Gilgit-Baltistan, parts of the disputed Kashmir region that Pakistan administers.', stats: [
{ ...shared['Area'], note: 'World Bank figure. Sources differ on how they count the Kashmir territories.' },
{ label: 'Neighbours', value: '4 borders', note: 'India, China, Afghanistan and Iran.', confidence: 'official', source: FB },
{ label: 'Land border', value: '7,257 km', note: 'The longest stretch, 3,190 km, is with India. In Kashmir the two are divided by the Line of Control, which is not an agreed border.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '1,046 km', note: 'On the Arabian Sea.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '224,800 km²', note: 'Exclusive economic zone in the Arabian Sea.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('PAK', 'On the border with China, in the disputed Kashmir region. The second highest mountain on Earth.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Arabian Sea coast.', confidence: 'official', source: FB },
longestRiver('PAK', 'Full length, from Tibet to the Arabian Sea; it does not all lie in Pakistan.'),
] },
{ title: 'Climate', intro: 'Dry and hot over most of the country, with a summer monsoon in the northeast and icy high mountains in the north.', stats: [
{ label: 'Type', value: 'Desert, Semi-arid, Mountain', note: 'Desert (BWh) in the south and west, semi-arid (BSh) across much of Punjab, and cold high mountains in the north; the Himalayan foothills are humid.', confidence: 'estimate', source: { name: 'Wikipedia: Climate of Pakistan', url: 'https://en.wikipedia.org/wiki/Climate_of_Pakistan' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: '53.7 °C', year: '2017', note: 'Turbat, Balochistan, in May: among the highest reliably measured in Asia.', confidence: 'official', source: { name: 'Wikipedia: Climate of Pakistan', url: 'https://en.wikipedia.org/wiki/Climate_of_Pakistan' } },
{ label: 'Record low', value: '−24.1 °C', year: '1995', note: 'Skardu, in January. High peaks are far colder but have no official record.', confidence: 'estimate', source: { name: 'Wikipedia: Skardu', url: 'https://en.wikipedia.org/wiki/Skardu' } },
{ label: 'Main hazard', value: 'Floods', note: 'Monsoon floods in 2010, 2022 and other years. Earthquakes and heatwaves also strike.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'Great mountains in the north, the Indus plain through the middle and a dry plateau in the west.', stats: [
{ label: 'Mean elevation', value: '900 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Karakoram', detail: 'Giant peaks and long glaciers in the far north.' },
{ name: 'Himalaya and Hindu Kush', detail: 'High ranges flanking the Karakoram.' },
{ name: 'Indus plain', detail: 'Irrigated lowland where most people live.' },
{ name: 'Balochistan Plateau', detail: 'Dry highland and bare ridges in the southwest.' },
{ name: 'Thar and Cholistan', detail: 'Sandy deserts along the eastern border.' },
{ name: 'Indus delta', detail: 'Creeks and mangroves on the coast.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Among the lowest shares in South Asia.' },
{ label: 'Commonest tree', value: 'No comparable figure', note: 'No national count of trees by species was found.', confidence: 'unavailable' },
{ ...shared['Agricultural land'], note: 'Share of land area, much of it irrigated from the Indus.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Farmland', detail: 'One of the world’s largest irrigation networks.' },
{ name: 'Natural gas', detail: 'Large fields, long used but now declining.' },
{ name: 'Coal', detail: 'Great lignite beds under the Thar desert.' },
{ name: 'Copper and gold', detail: 'Big deposits at Reko Diq in Balochistan.' },
{ name: 'Salt', detail: 'The Salt Range, with the old mine at Khewra.' },
{ name: 'Water power', detail: 'Mountain rivers that drive large dams.' },
] },
], landscapes: [
{ name: 'Hunza Valley', detail: 'Orchards below snowy Karakoram peaks.' },
{ name: 'Baltoro Glacier', detail: 'A river of ice leading towards K2.' },
{ name: 'Deosai Plains', detail: 'A high treeless plateau with brown bears.' },
{ name: 'Swat Valley', detail: 'Green mountain valley with old Buddhist remains.' },
{ name: 'Fairy Meadows', detail: 'Pastures facing Nanga Parbat.' },
{ name: 'Hingol National Park', detail: 'Eroded rocks and mud volcanoes by the sea.' },
{ name: 'Cholistan Desert', detail: 'Dunes guarded by the walls of Derawar Fort.' },
], climateNormals: { city: 'Islamabad', period: '1991–2020', source: { name: 'Pakistan Meteorological Department normals, via Wikipedia: Islamabad', url: 'https://en.wikipedia.org/wiki/Islamabad' },
highC: [17.7, 20.0, 24.8, 30.6, 36.1, 38.3, 35.4, 33.9, 33.4, 30.9, 25.4, 20.4],
lowC: [3.6, 6.8, 11.4, 16.6, 21.5, 24.5, 24.9, 24.2, 21.7, 15.6, 9.1, 4.7],
rainMm: [55, 93, 95, 58, 40, 78, 311, 317, 135, 34, 18, 26] } };
