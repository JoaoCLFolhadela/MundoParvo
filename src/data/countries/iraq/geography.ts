import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Iraq', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/iz.json' };
const WC: Source = { name: 'Wikipedia: Geography of Iraq', url: 'https://en.wikipedia.org/wiki/Geography_of_Iraq' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Nineteen governorates, counting Halabja, with the Kurdistan Region in the north.', stats: [
{ ...shared['Area'], note: 'World Bank figure.' },
{ label: 'Neighbours', value: '6 borders', note: 'Iran, Turkey, Syria, Jordan, Saudi Arabia and Kuwait.', confidence: 'official', source: FB },
{ label: 'Land border', value: '3,809 km', note: 'The longest stretch, 1,599 km, is with Iran.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '58 km', note: 'A short front on the Persian Gulf.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '1,192 km²', note: 'Exclusive economic zone at the head of the Gulf.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('IRQ', 'In the Zagros, by the border with Iran.'),
{ label: 'Lowest point', value: '0 m', note: 'Sea level on the Gulf.', confidence: 'official', source: FB },
longestRiver('IRQ', 'Full length, from Turkey through Syria to the Shatt al-Arab.'),
] },
{ title: 'Climate', intro: 'Very hot dry summers and mild to cool winters; the northern hills are wetter and colder.', stats: [
{ label: 'Type', value: 'Desert, Semi-arid, Mediterranean', note: 'Desert (BWh) over most of the country, semi-arid (BSh) in the north and Mediterranean (Csa) in the Kurdish mountains.', confidence: 'estimate', source: { name: 'Wikipedia: Geography of Iraq', url: 'https://en.wikipedia.org/wiki/Geography_of_Iraq#Climate' } },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: '53.9 °C', year: '2016', note: 'Basra, 22 July 2016.', confidence: 'official', source: WC },
{ label: 'Record low', value: '−14 °C', note: 'Ar Rutbah, in the western desert.', confidence: 'estimate', source: WC },
{ label: 'Main hazard', value: 'Drought', note: 'Dust storms have grown worse, and river flows have dropped. Spring floods also happen.', confidence: 'estimate', source: { name: 'Wikipedia: Iraq', url: 'https://en.wikipedia.org/wiki/Iraq' } },
] },
{ title: 'Terrain', intro: 'A broad river plain, desert to the west and mountains in the north-east.', stats: [
{ label: 'Mean elevation', value: '312 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Mesopotamian plain', detail: 'Flat farmland between the Tigris and Euphrates.' },
{ name: 'Southern marshes', detail: 'Reed beds and shallow lakes near the Iranian border.' },
{ name: 'Western desert', detail: 'Stony plateau cut by dry valleys.' },
{ name: 'Al-Jazira', detail: 'Upland steppe between the two rivers in the north-west.' },
{ name: 'Zagros mountains', detail: 'High ridges along the Iranian and Turkish borders.' },
{ name: 'Gulf shore', detail: 'Mudflats around the mouth of the Shatt al-Arab.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Mostly oak woods in the northern mountains.' },
{ label: 'Commonest tree', value: 'Date palm', note: 'The most familiar tree of the south and centre; no national tree count was found.', confidence: 'estimate', source: { name: 'Wikipedia: Date palm', url: 'https://en.wikipedia.org/wiki/Date_palm' } },
{ ...shared['Agricultural land'], note: 'Share of land area, much of it irrigated or grazed.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Oil', detail: 'Among the largest proven reserves in the world.' },
{ name: 'Natural gas', detail: 'Large amounts, much of it long burnt off at oil wells.' },
{ name: 'Phosphates', detail: 'Big deposits in the western desert.' },
{ name: 'Sulphur', detail: 'Deposits in the north.' },
{ name: 'River water', detail: 'The Tigris and Euphrates, shared with upstream neighbours.' },
{ name: 'Farm soil', detail: 'River silt that has been farmed for thousands of years.' },
] },
], landscapes: [
{ name: 'Mesopotamian Marshes', detail: 'Reed houses, water buffalo and long slim boats.' },
{ name: 'Shatt al-Arab', detail: 'The palm-lined joint river that reaches the Gulf.' },
{ name: 'Rawanduz Gorge', detail: 'A deep canyon in the Kurdish mountains.' },
{ name: 'Lake Dukan', detail: 'A large reservoir among bare hills.' },
{ name: 'Lake Tharthar', detail: 'A vast lake in a natural hollow, filled by diverting the Tigris.' },
{ name: 'Western Desert', detail: 'Wide gravel plains with wadis and oases.' },
{ name: 'Gali Ali Beg Falls', detail: 'A much visited waterfall in Erbil governorate.' },
{ name: 'Hamrin Hills', detail: 'A long low ridge north-east of Baghdad.' },
], climateNormals: { city: 'Baghdad', period: '1991–2020', source: { name: 'WMO normals, via Wikipedia: Baghdad', url: 'https://en.wikipedia.org/wiki/Baghdad' },
highC: [16.2, 19.3, 24.5, 30.5, 37.1, 42.2, 44.7, 44.5, 40.3, 34.0, 23.9, 18.0],
lowC: [4.7, 6.5, 10.5, 15.7, 21.1, 24.9, 26.9, 26.2, 22.2, 17.2, 10.2, 6.0],
rainMm: [25, 17, 16, 16, 3, 0, 0, 0, 0, 8, 24, 17] } };
