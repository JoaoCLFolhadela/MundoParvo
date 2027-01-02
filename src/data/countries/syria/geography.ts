import type { Geography, Source } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

const FB: Source = { name: 'CIA World Factbook: Syria', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/sy.json' };
const WC: Source = { name: 'Wikipedia: Geography of Syria', url: 'https://en.wikipedia.org/wiki/Geography_of_Syria' };

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Fourteen provinces between the Mediterranean and the Mesopotamian plain.', stats: [
{ ...shared['Area'], note: 'World Bank figure. It includes the Golan land held by Israel.' },
{ label: 'Neighbours', value: '5 borders', note: 'Turkey, Iraq, Jordan, Israel and Lebanon.', confidence: 'official', source: FB },
{ label: 'Land border', value: '2,363 km', note: 'The longest stretch, 899 km, is with Turkey.', confidence: 'official', source: FB },
{ label: 'Coastline', value: '193 km', note: 'All on the Mediterranean.', confidence: 'official', source: FB },
{ label: 'Sea zone', value: '10,300 km²', note: 'Sea off the Mediterranean coast.', confidence: 'computed', source: { name: 'Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)', url: 'https://www.marineregions.org/' } },
highestPoint('SYR', 'On the border with Lebanon, beside the Golan Heights.'),
{ label: 'Lowest point', value: '−66 m', note: 'On the Yarmouk River.', confidence: 'official', source: FB },
longestRiver('SYR', 'Full length, from Turkey through Syria and Iraq to the Gulf.'),
] },
{ title: 'Climate', intro: 'Mild wet winters on the coast, hot dry summers, and desert across much of the interior.', stats: [
{ label: 'Type', value: 'Semi-arid, Desert, Mediterranean', note: 'Steppe (BSh, BSk) across the north, desert (BWh, BWk) in the east and south, Mediterranean (Csa) on the coast and western hills.', confidence: 'estimate', source: WC },
{ ...shared['Mean temperature'], note: 'Average over the whole territory.' },
{ ...shared['Rainfall'], note: 'Average annual rainfall over the whole country.' },
{ label: 'Record high', value: 'No comparable figure', note: 'No well documented national record was found.', confidence: 'unavailable' },
{ label: 'Record low', value: 'No comparable figure', note: 'No well documented national record was found.', confidence: 'unavailable' },
{ label: 'Main hazard', value: 'Drought', note: 'A severe drought in 2025 cut the wheat harvest. Dust storms and earthquakes, as in 2023, also strike.', confidence: 'estimate', source: WC },
] },
{ title: 'Terrain', intro: 'A narrow coast, mountains behind it, then wide plateau and desert.', stats: [
{ label: 'Mean elevation', value: '514 m', confidence: 'estimate', source: FB },
], items: [
{ name: 'Coastal plain', detail: 'A thin, fertile strip around Latakia and Tartus.' },
{ name: 'Coastal Mountains', detail: 'A green range running north to south behind the sea.' },
{ name: 'Ghab and Orontes valley', detail: 'Rich farmland east of the mountains.' },
{ name: 'Anti-Lebanon', detail: 'Dry high ridges along the Lebanese border.' },
{ name: 'Hauran', detail: 'A basalt plateau in the south, rising to Jabal al-Arab.' },
{ name: 'Syrian Desert', detail: 'Stony steppe and desert across the southeast.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: 'Mostly in the western mountains.' },
{ label: 'Commonest tree', value: 'Olive', note: 'Planted olives, in tens of millions, far outnumber any wild tree.', confidence: 'estimate', source: FB },
{ ...shared['Agricultural land'], note: 'Share of land area, much of it dry pasture.' },
{ ...shared['Protected land'], note: 'Share of land under protection, as reported to international databases.' },
], items: [
{ name: 'Oil', detail: 'Fields mainly in the east and northeast.' },
{ name: 'Natural gas', detail: 'The main fuel for power stations.' },
{ name: 'Phosphates', detail: 'Mined near Palmyra and exported.' },
{ name: 'Wheat and cotton', detail: 'Grown especially in the northeast.' },
{ name: 'Water', detail: 'The Euphrates and its dams.' },
{ name: 'Stone and salt', detail: 'Marble, gypsum, asphalt and rock salt.' },
] },
], landscapes: [
{ name: 'Euphrates valley', detail: 'A green ribbon across the dry east.' },
{ name: 'Lake Assad', detail: 'A long reservoir behind the Tabqa Dam.' },
{ name: 'Mount Hermon', detail: 'Snowy summit on the western border.' },
{ name: 'Ghouta', detail: 'The oasis of orchards around Damascus.' },
{ name: 'Coastal Mountains', detail: 'Forested slopes and castles above the sea.' },
{ name: 'Palmyra oasis', detail: 'Palms in the middle of the desert.' },
{ name: 'Jabal al-Arab', detail: 'Volcanic highland in Suwayda province.' },
{ name: 'Al-Jazira', detail: 'Wide grain plains between the Euphrates and the Tigris.' },
], climateNormals: { city: 'Damascus', period: '1991–2020', source: { name: 'Wikipedia: Damascus, climate table', url: 'https://en.wikipedia.org/wiki/Damascus' },
highC: [13.1, 15.3, 20.0, 25.3, 30.9, 35.3, 37.8, 37.6, 34.6, 29.0, 20.6, 14.8],
lowC: [0.8, 2.0, 4.8, 8.0, 12.1, 15.9, 18.6, 18.6, 15.3, 11.0, 5.2, 1.9],
rainMm: [26, 22, 14, 6, 5, 0, 0, 0, 0, 6, 21, 24] } };
