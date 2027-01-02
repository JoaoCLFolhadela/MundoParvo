import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
{ title: "Territory", intro: "Seven provinces between India and China.", stats: [
{ ...shared['Area'], note: "World Bank figure. It runs from lowland plains to the top of the world." },
{"label": "Neighbours", "value": "2 borders", "note": "India to the south, east and west; China to the north.", "confidence": "official", "source": {"name": "CIA World Factbook: Nepal", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/np.json"}},
{"label": "Land border", "value": "3,159 km", "note": "1,770 km with India and 1,389 km with China.", "confidence": "official", "source": {"name": "CIA World Factbook: Nepal", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/np.json"}},
{"label": "Coastline", "value": "0 km", "note": "Landlocked.", "confidence": "official", "source": {"name": "CIA World Factbook: Nepal", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/np.json"}},
{"label": "Sea zone", "value": "None", "note": "Landlocked.", "confidence": "official", "source": {"name": "CIA World Factbook: Nepal", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/np.json"}},
highestPoint('NPL', 'On the border with China.'),
{"label": "Lowest point", "value": "70 m", "note": "Kanchan Kalan, in the southern plains.", "confidence": "official", "source": {"name": "CIA World Factbook: Nepal", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/np.json"}},
longestRiver('NPL', 'Full length, down to the Ganges system; it does not all lie in Nepal.'),
] },
{ title: "Climate", intro: "A monsoon summer and a dry winter, changing sharply with height.", stats: [
{"label": "Type", "value": "Subtropical, Mountain, Tundra", "note": "Subtropical (Cwa) in the plains and middle hills, colder with height, polar (ET) on the high ranges.", "confidence": "estimate", "source": {"name": "Wikipedia: Climate of Nepal", "url": "https://en.wikipedia.org/wiki/Climate_of_Nepal"}},
{ ...shared['Mean temperature'], note: "Average over the whole territory." },
{ ...shared['Rainfall'], note: "Average over the whole country. Most falls from June to September." },
{"label": "Record high", "value": "No comparable figure", "note": "No confirmed national record was found.", "confidence": "unavailable"},
{"label": "Record low", "value": "No comparable figure", "note": "The highest ground is far colder than any official station, so records do not compare.", "confidence": "unavailable"},
{"label": "Main hazard", "value": "Earthquakes", "note": "The 2015 quake killed nearly 9,000 people. Monsoon floods and landslides strike every year.", "confidence": "official", "source": {"name": "Wikipedia: April 2015 Nepal earthquake", "url": "https://en.wikipedia.org/wiki/April_2015_Nepal_earthquake"}},
] },
{ title: "Terrain", intro: "From plains to the highest mountains within about 200 km.", stats: [
{"label": "Mean elevation", "value": "2,565 m", "confidence": "estimate", "source": {"name": "CIA World Factbook: Nepal", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/np.json"}},
], items: [
{"name": "Great Himalaya", "detail": "The high snow range, with Everest and its neighbours."},
{"name": "Trans-Himalaya", "detail": "Dry high valleys such as Mustang and Dolpo."},
{"name": "Middle hills", "detail": "Terraced slopes where many people live."},
{"name": "Kathmandu Valley", "detail": "A broad old lake bed, now the largest city area."},
{"name": "Siwalik Hills", "detail": "Low, young, crumbly ridges."},
{"name": "Terai", "detail": "The flat fertile plain along the Indian border."},
] },
{ title: "Land & resources", stats: [
{ ...shared['Forest cover'], note: "Community forest groups helped much of it grow back." },
{"label": "Commonest tree", "value": "Sal", "note": "Shorea robusta, the leading timber tree of the lowland forests.", "confidence": "estimate", "source": {"name": "Wikipedia: Shorea robusta", "url": "https://en.wikipedia.org/wiki/Shorea_robusta"}},
{ ...shared['Agricultural land'], note: "Share of land area, including pasture." },
{ ...shared['Protected land'], note: "National parks, reserves and conservation areas." },
], items: [
{"name": "Water power", "detail": "Steep rivers with far more potential than is used."},
{"name": "Scenery", "detail": "Peaks and trails that draw climbers and trekkers."},
{"name": "Timber", "detail": "Sal and pine forests."},
{"name": "Limestone", "detail": "Feeds the cement works."},
{"name": "Quartz", "detail": "Mined in small amounts."},
{"name": "Metals", "detail": "Small deposits of copper, iron and cobalt."},
] },
], landscapes: [
{"name": "Everest region", "detail": "Glaciers, Sherpa villages and the highest summit on Earth."},
{"name": "Annapurna region", "detail": "Deep valleys and famous trekking circuits."},
{"name": "Kali Gandaki Gorge", "detail": "One of the deepest valleys in the world."},
{"name": "Mustang", "detail": "A dry, red land of cliffs, caves and walled towns."},
{"name": "Phewa Lake", "detail": "Pokhara’s lake, mirroring the Annapurna peaks."},
{"name": "Rara Lake", "detail": "The largest lake in the country, ringed by pine forest."},
{"name": "Chitwan jungle", "detail": "Grass and sal forest with rhinos and tigers."},
{"name": "Koshi Tappu", "detail": "River wetlands full of birds and wild water buffalo."},
], climateNormals: { city: 'Kathmandu', period: '1991–2020', source: {"name": "Department of Hydrology and Meteorology normals, via Wikipedia: Kathmandu", "url": "https://en.wikipedia.org/wiki/Kathmandu"},
highC: [19.1,21.4,25.3,28.2,28.7,29.1,28.4,28.7,28.1,26.8,23.6,20.2],
lowC: [2.4,4.5,8.2,11.7,15.7,19.1,20.2,20.0,18.5,13.4,7.8,3.7],
rainMm: [14,19,34,61,124,236,363,331,200,51,8,13] } };
