import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A landlocked mountain republic in Central Asia, including the autonomous region of Gorno-Badakhshan in the Pamirs.', stats: [
{ ...shared["Area"], note: "World Bank figure. More than nine tenths is mountain." },
{"label": "Neighbours", "value": "4 borders", "note": "Afghanistan, China, Kyrgyzstan and Uzbekistan.", "confidence": "official", "source": {"name": "CIA World Factbook: Tajikistan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/ti.json"}},
{"label": "Land border", "value": "4,130 km", "note": "The longest stretch, 1,357 km, is with Afghanistan.", "confidence": "official", "source": {"name": "CIA World Factbook: Tajikistan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/ti.json"}},
{"label": "Coastline", "value": "0 km", "note": "Landlocked.", "confidence": "official", "source": {"name": "CIA World Factbook: Tajikistan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/ti.json"}},
{"label": "Sea zone", "value": "None", "note": "No sea, so no exclusive economic zone.", "confidence": "official", "source": {"name": "CIA World Factbook: Tajikistan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/ti.json"}},
highestPoint('TJK', 'In the Pamirs; once called Communism Peak, the highest in the Soviet Union.'),
{"label": "Lowest point", "value": "300 m", "note": "On the Syr Darya in the north.", "confidence": "official", "source": {"name": "CIA World Factbook: Tajikistan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/ti.json"}},
longestRiver('TJK', 'Full length of the river; it does not all lie in Tajikistan.'),
] },
{ title: 'Climate', intro: 'Continental, and changing sharply with height.', stats: [
{"label": "Type", "value": "Continental, Semi-arid, Mountain", "note": "Hot dry summers in the low valleys, and very cold high plateaus in the eastern Pamirs.", "confidence": "estimate", "source": {"name": "Wikipedia: Climate of Tajikistan", "url": "https://en.wikipedia.org/wiki/Climate_of_Tajikistan"}},
{ ...shared["Mean temperature"], note: "Average over the whole territory, pulled down by the high mountains." },
{ ...shared["Rainfall"], note: "Average annual rainfall over the whole country." },
{"label": "Record high", "value": "No comparable figure", "note": "No confirmed national record was found.", "confidence": "unavailable"},
{"label": "Record low", "value": "−63 °C", "note": "At the village of Bulunkul in the eastern Pamirs.", "confidence": "estimate", "source": {"name": "Wikipedia: Bulunkul", "url": "https://en.wikipedia.org/wiki/Bulunkul"}},
{"label": "Main hazard", "value": "Earthquakes", "note": "Floods, mudflows, landslides and avalanches also strike.", "confidence": "official", "source": {"name": "CIA World Factbook: Tajikistan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/ti.json"}},
] },
{ title: 'Terrain', intro: 'The Pamir and Alay mountains, cut by deep valleys.', stats: [
{"label": "Mean elevation", "value": "3,186 m", "confidence": "official", "source": {"name": "CIA World Factbook: Tajikistan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/ti.json"}},
], items: [
{"name": "Pamirs", "detail": "High plateaus and peaks above 7,000 metres in the east."},
{"name": "Alay ranges", "detail": "Steep chains across the north and centre."},
{"name": "Fergana Valley", "detail": "A fertile, irrigated lowland in the north."},
{"name": "Vakhsh Valley", "detail": "Irrigated cotton land in the southwest."},
{"name": "Zarafshan Valley", "detail": "A long mountain valley with ancient towns."},
{"name": "Fedchenko Glacier", "detail": "One of the longest glaciers outside the polar regions."},
] },
{ title: 'Land & resources', stats: [
{ ...shared["Forest cover"], note: "Little of the country can grow trees." },
{"label": "Commonest tree", "value": "Juniper", "note": "Open juniper woods cover many mountain slopes.", "confidence": "estimate", "source": {"name": "Wikipedia: Geography of Tajikistan", "url": "https://en.wikipedia.org/wiki/Geography_of_Tajikistan"}},
{ ...shared["Agricultural land"], note: "Share of land area, mostly mountain pasture." },
{ ...shared["Protected land"], note: "Share of land under protection, as reported to international databases." },
], items: [
{"name": "Water and hydropower", "detail": "Rivers fed by glaciers, dammed for power."},
{"name": "Gold", "detail": "A leading export."},
{"name": "Silver", "detail": "Large deposits in the north."},
{"name": "Antimony", "detail": "Tajikistan is among the world’s main producers."},
{"name": "Lead and zinc", "detail": "Mined in the northern mountains."},
{"name": "Coal", "detail": "Brown and hard coal, used more as gas and oil are scarce."},
] },
], landscapes: [
{"name": "Pamir Highway country", "detail": "Bare high plateaus and passes on the roof of Central Asia."},
{"name": "Lake Karakul", "detail": "A salt lake in an ancient impact crater near 3,900 metres."},
{"name": "Lake Sarez", "detail": "A deep lake made when an earthquake blocked a valley in 1911."},
{"name": "Iskanderkul", "detail": "A turquoise mountain lake linked in legend to Alexander the Great."},
{"name": "Fann Mountains", "detail": "Jagged peaks and clear lakes loved by trekkers."},
{"name": "Wakhan Valley", "detail": "The Panj River valley facing Afghanistan, with old forts."},
{"name": "Tigrovaya Balka", "detail": "Riverside forest and desert in the far south."},
], climateNormals: { city: 'Dushanbe', period: '1991–2020', source: { name: 'Pogoda.ru.net normals, via Wikipedia: Dushanbe', url: 'https://en.wikipedia.org/wiki/Dushanbe' },
highC: [9.0, 11.0, 17.0, 22.8, 27.9, 33.6, 36.4, 35.5, 31.3, 24.4, 16.7, 11.1],
lowC: [-0.9, 0.5, 5.5, 10.1, 13.4, 17.2, 18.9, 17.2, 12.7, 7.8, 3.8, 0.4],
rainMm: [61, 94, 103, 114, 77, 17, 3, 1, 4, 29, 55, 60] } };
