import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Jordan', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/jo.json' };
const AMMAN: Source = { name: 'Jordan Meteorological Department, via Wikipedia: Amman', url: 'https://en.wikipedia.org/wiki/Amman' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Desert plateau in the east, green hills and a deep rift valley in the west.', stats: [
{ ...shared['Area'], note: 'World Bank figure.' },
{ label: 'Neighbours', value: '5 borders', note: 'Saudi Arabia, Syria, Israel, Iraq and the Palestinian West Bank.', confidence: 'official', source: FB },
{ label: 'Land border', value: '1,744 km', note: 'The longest stretch, 731 km, is with Saudi Arabia.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '26 km', note: 'On the Gulf of Aqaba, with a single port.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '97 km²', note: 'A tiny patch of the Red Sea off Aqaba.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('JOR', 'In the far south, near Wadi Rum.'),
{ label: 'Lowest point', value: '−431 m', note: 'The Dead Sea shore, the lowest land on Earth. The level keeps falling.', confidence: 'official', source: FB },
longestRiver('JOR', 'Full length; it also runs along Israel, Syria and the West Bank.'),
] },
{ title: 'Climate', intro: 'Hot, dry summers and cool winters, when most of the little rain falls.', stats: [
{ label: 'Type', value: 'Desert, Semi-arid, Mediterranean', note: 'Desert over most of the east and south, steppe around it, and a Mediterranean strip on the western hills.', confidence: 'estimate', source: FB },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No confirmed national record was found. Amman airport has reached 43.7 °C.', confidence: 'unavailable', source: AMMAN },
{ label: 'Record low', value: 'No comparable figure', note: 'No confirmed national record was found. Amman airport has fallen to −4.5 °C.', confidence: 'unavailable', source: AMMAN },
{ label: 'Main hazard', value: 'Drought', note: 'Flash floods and earthquakes also strike.', confidence: 'estimate', source: FB },
] },
{ title: 'Terrain', intro: 'A great rift runs down the west; beyond the highlands the desert stretches east.', stats: [
{ label: 'Mean elevation', value: '812 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Jordan Valley', detail: 'A warm, farmed trench below sea level.' },
{ name: 'Dead Sea basin', detail: 'A salt lake at the bottom of the rift.' },
{ name: 'Western highlands', detail: 'Hills where most people live.' },
{ name: 'Wadi Araba', detail: 'A dry valley running south to the Red Sea.' },
{ name: 'Southern mountains', detail: 'Sandstone and granite peaks around Wadi Rum.' },
{ name: 'Eastern desert', detail: 'Stony plateau, partly covered in black basalt.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Small woods in the western hills.' },
{ label: 'Commonest tree', value: 'Olive', note: 'Mostly planted: olive groves are the most widespread trees.', confidence: 'estimate', source: { name: 'Wikipedia: Agriculture in Jordan', url: 'https://en.wikipedia.org/wiki/Agriculture_in_Jordan' } },
{ ...shared['Agricultural land'], note: 'Share of land area, mostly dry pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Phosphates', detail: 'Large deposits, mined for fertiliser.' },
{ name: 'Potash', detail: 'Drawn from Dead Sea brine.' },
{ name: 'Bromine', detail: 'Also taken from the Dead Sea.' },
{ name: 'Oil shale', detail: 'Huge reserves, now burned in a power station.' },
{ name: 'Sunshine', detail: 'Feeds fast-growing solar power.' },
{ name: 'Building stone', detail: 'The pale limestone that clads Amman.' },
] },
], landscapes: [
{ name: 'Dead Sea', detail: 'Water so salty that bathers float.' },
{ name: 'Wadi Rum', detail: 'Red sand and towering sandstone cliffs.' },
{ name: 'Wadi Mujib', detail: 'A deep canyon with rushing water.' },
{ name: 'Dana', detail: 'A great nature reserve falling from highland to desert.' },
{ name: 'Ajloun forests', detail: 'Oak and pine woods in the north.' },
{ name: 'Azraq wetland', detail: 'A desert oasis visited by migrating birds.' },
{ name: 'Gulf of Aqaba', detail: 'Coral reefs at the southern tip.' },
], climateNormals: { city: 'Amman', period: '1989–2018', source: AMMAN,
highC: [12.6, 14.2, 18.1, 23.6, 28.1, 31.1, 32.7, 32.8, 30.9, 27.2, 20.3, 14.8],
lowC: [4.2, 5.0, 7.6, 11.2, 15.1, 18.5, 20.8, 20.6, 18.5, 15.4, 10.1, 5.9],
rainMm: [61, 58, 31, 8, 3, 0, 0, 0, 0, 5, 21, 47] } };
