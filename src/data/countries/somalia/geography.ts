import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'The tip of the Horn of Africa. Somaliland in the northwest has governed itself since 1991 and is claimed by Somalia.', stats: [
{ ...shared['Area'], note: "World Bank figure. It includes Somaliland." },
{"label": "Neighbours", "value": "3 borders", "note": "Djibouti, Ethiopia and Kenya.", "confidence": "official", "source": {"name": "CIA World Factbook: Somalia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/so.json"}},
{"label": "Land border", "value": "2,385 km", "note": "The longest stretch, 1,640 km, is with Ethiopia.", "confidence": "official", "source": {"name": "CIA World Factbook: Somalia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/so.json"}},
{"label": "Coastline", "value": "3,025 km", "note": "On the Gulf of Aden and the Indian Ocean.", "confidence": "official", "source": {"name": "CIA World Factbook: Somalia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/so.json"}},
{"label": "Sea zone", "value": "785,200 km²", "note": "Exclusive economic zone off both coasts.", "confidence": "computed", "source": {"name": "Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)", "url": "https://www.marineregions.org/"}},
highestPoint('SOM', 'In the Cal Madow range of the north, in Somaliland.'),
{"label": "Lowest point", "value": "0 m", "note": "Sea level on the coast.", "confidence": "official", "source": {"name": "CIA World Factbook: Somalia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/so.json"}},
longestRiver('SOM', 'Full length, rising in the Ethiopian highlands.'),
] },
{ title: 'Climate', intro: 'Hot and dry, with two monsoon winds and two rainy seasons that often fail.', stats: [
{"label": "Type", "value": "Desert, Semi-arid", "note": "Hot desert (BWh) in the north and centre, hot semi-arid (BSh) in much of the south.", "confidence": "estimate", "source": {"name": "Wikipedia: Geography of Somalia", "url": "https://en.wikipedia.org/wiki/Geography_of_Somalia"}},
{ ...shared['Mean temperature'], note: "Average over the whole territory." },
{ ...shared['Rainfall'], note: "Very uneven. The main rains come from April to June, shorter ones from October to November." },
{"label": "Record high", "value": "No comparable figure", "note": "No verified national record. The northern coast can pass 45 °C in July.", "confidence": "unavailable"},
{"label": "Record low", "value": "No comparable figure", "note": "No verified national record. The northern highlands can freeze in December.", "confidence": "unavailable"},
{"label": "Main hazard", "value": "Drought", "note": "Floods on the Juba and Shebelle, dust storms and locusts also strike.", "confidence": "official", "source": {"name": "CIA World Factbook: Somalia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/so.json"}},
] },
{ title: 'Terrain', intro: 'Mostly flat or rolling plateau, rising to mountains along the northern coast.', stats: [
{"label": "Mean elevation", "value": "410 m", "confidence": "estimate", "source": {"name": "CIA World Factbook: Somalia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/so.json"}},
], items: [
{ name: 'Guban', detail: 'A scorching coastal plain on the Gulf of Aden.' },
{ name: 'Northern mountains', detail: 'Steep ranges running east to the tip of the Horn.' },
{ name: 'Haud', detail: 'Red-soiled grazing plateau towards Ethiopia.' },
{ name: 'Nugaal valley', detail: 'A broad dry valley running down to the ocean.' },
{ name: 'Central plains', detail: 'Dry bush and dunes along the ocean side.' },
{ name: 'River lands', detail: 'Farmland between and beside the Juba and Shebelle.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: "Mostly open woodland. Charcoal cutting is a threat." },
{"label": "Commonest tree", "value": "No comparable figure", "note": "No national tree count. Thorny acacias dominate the bushland.", "confidence": "unavailable"},
{ ...shared['Agricultural land'], note: "Share of land area, almost all of it grazing." },
{ ...shared['Protected land'], note: "Practically no land is formally protected." },
], items: [
{ name: 'Livestock pasture', detail: 'Camels, goats and sheep graze most of the land.' },
{ name: 'Fish', detail: 'Rich waters off a very long coast.' },
{ name: 'Frankincense and myrrh', detail: 'Resins tapped from trees in the north.' },
{ name: 'Salt and gypsum', detail: 'Large deposits, little developed.' },
{ name: 'Metals', detail: 'Iron, tin, copper and uranium are largely untouched.' },
{ name: 'Oil and gas', detail: 'Possible reserves, still being explored.' },
] },
], landscapes: [
{ name: 'Cal Madow', detail: 'Misty mountain forest above a dry coast.' },
{ name: 'Cape Guardafui', detail: 'The headland at the tip of the Horn.' },
{ name: 'Ras Hafun', detail: 'A rocky peninsula, the easternmost point of Africa.' },
{ name: 'Guban', detail: 'Burnt-looking lowland along the Gulf of Aden.' },
{ name: 'Juba valley', detail: 'Green banks, farms and riverside woods.' },
{ name: 'Shebelle valley', detail: 'A river that runs beside the ocean before fading into swamps.' },
{ name: 'Bajuni Islands', detail: 'A chain of small coral islands off the far south.' },
{ name: 'Daallo escarpment', detail: 'A sheer drop with junipers and wide views.' },
], climateNormals: { city: 'Mogadishu', period: '1961–1990', source: {"name": "Deutscher Wetterdienst, via Wikipedia: Mogadishu", "url": "https://en.wikipedia.org/wiki/Mogadishu"},
highC: [30.2, 30.2, 30.9, 32.2, 31.2, 29.6, 28.6, 28.6, 29.4, 30.2, 30.6, 30.8],
lowC: [23.0, 23.4, 24.9, 25.6, 24.9, 23.7, 23.1, 23.0, 23.4, 24.3, 24.2, 23.5],
rainMm: [0, 0, 8, 61, 61, 82, 64, 44, 25, 32, 43, 9] } };
