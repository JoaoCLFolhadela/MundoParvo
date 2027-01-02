import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A landlocked plateau in the heart of West Africa, between the Sahara’s edge and the wetter south.', stats: [
{ ...shared['Area'], note: "World Bank figure." },
{"label": "Neighbours", "value": "6 borders", "note": "Mali, Niger, Benin, Togo, Ghana and Côte d’Ivoire.", "confidence": "official", "source": {"name": "CIA World Factbook: Burkina Faso", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/uv.json"}},
{"label": "Land border", "value": "3,611 km", "note": "The longest stretch, 1,325 km, is with Mali.", "confidence": "official", "source": {"name": "CIA World Factbook: Burkina Faso", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/uv.json"}},
{"label": "Coastline", "value": "None", "note": "The country has no coast.", "confidence": "official", "source": {"name": "CIA World Factbook: Burkina Faso", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/uv.json"}},
{"label": "Sea zone", "value": "None", "note": "Landlocked, so it has no sea zone.", "confidence": "official", "source": {"name": "CIA World Factbook: Burkina Faso", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/uv.json"}},
highestPoint('BFA', 'A modest summit in the south-west, near Mali.'),
{"label": "Lowest point", "value": "200 m", "note": "In the valley of the Mouhoun, the Black Volta.", "confidence": "official", "source": {"name": "CIA World Factbook: Burkina Faso", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/uv.json"}},
longestRiver('BFA', 'Full length, through Ghana to the sea; it does not all lie in Burkina Faso.'),
] },
{ title: 'Climate', intro: 'Hot all year, with one rainy season from about June to September. The north is much drier than the south.', stats: [
{"label": "Type", "value": "Tropical savanna, Semi-arid", "note": "Savanna (Aw) in the south and centre; semi-arid Sahel (BSh) in the north.", "confidence": "estimate", "source": {"name": "CIA World Factbook: Burkina Faso", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/uv.json"}},
{ ...shared['Mean temperature'], note: "Average over the whole territory." },
{ ...shared['Rainfall'], note: "Average annual rainfall over the whole country." },
{"label": "Record high", "value": "No comparable figure", "note": "No checked national record was found. The hot months before the rains often pass 40 °C.", "confidence": "unavailable"},
{"label": "Record low", "value": "No comparable figure", "note": "No checked national record was found.", "confidence": "unavailable"},
{"label": "Main hazard", "value": "Drought", "note": "Droughts recur, and heavy rains can bring sudden floods.", "confidence": "official", "source": {"name": "CIA World Factbook: Burkina Faso", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/uv.json"}},
] },
{ title: 'Terrain', intro: 'Mostly flat or gently rolling plateau, with hills in the west and south-east.', stats: [
{"label": "Mean elevation", "value": "297 m", "confidence": "estimate", "source": {"name": "CIA World Factbook: Burkina Faso", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/uv.json"}},
], items: [{"name": "Mossi Plateau", "detail": "The broad, densely settled centre."}, {"name": "Sahel plains", "detail": "Flat, sandy and thinly wooded land in the north."}, {"name": "Western sandstone uplands", "detail": "Cliffs and towers around Banfora and Sindou."}, {"name": "Volta valleys", "detail": "Low ground along the Black, White and Red Voltas."}, {"name": "Gobnangou cliffs", "detail": "A sandstone escarpment in the far south-east."}, {"name": "Southern savanna", "detail": "Wooded plains with the most rain."}] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: "Mostly open woodland." },
{"label": "Commonest tree", "value": "Shea tree", "note": "The most prominent tree left standing in farmed fields; no national tree count exists.", "confidence": "estimate", "source": {"name": "Wikipedia: Vitellaria", "url": "https://en.wikipedia.org/wiki/Vitellaria"}},
{ ...shared['Agricultural land'], note: "Share of land area, including pasture." },
{ ...shared['Protected land'], note: "Share of land under protection, as reported to international databases." },
], items: [{"name": "Gold", "detail": "The main export, from industrial and small mines."}, {"name": "Manganese", "detail": "Deposits at Tambao in the far north."}, {"name": "Zinc", "detail": "Mined at Perkoa until a flood in 2022."}, {"name": "Limestone and marble", "detail": "Used for cement and building."}, {"name": "Phosphates", "detail": "A source of fertiliser in the east."}, {"name": "Shea nuts", "detail": "Gathered mostly by women and pressed into butter."}] },
], landscapes: [{"name": "Sindou Peaks", "detail": "Narrow sandstone towers shaped by wind and rain."}, {"name": "Karfiguéla Falls", "detail": "Stepped waterfalls near Banfora, fullest after the rains."}, {"name": "Domes of Fabédougou", "detail": "Rounded, layered rock domes beside the cane fields."}, {"name": "Oursi dunes", "detail": "Sand dunes and a seasonal lake in the Sahel."}, {"name": "Hippopotamus Lake", "detail": "A lake and reserve near Bobo-Dioulasso."}, {"name": "Arly savanna", "detail": "Wooded plains with elephants in the south-east."}],
climateNormals: { city: 'Ouagadougou', period: '1991–2020', source: {"name": "Wikipedia: Ouagadougou", "url": "https://en.wikipedia.org/wiki/Ouagadougou"},
highC: [32.9, 35.9, 39.0, 39.9, 38.4, 35.5, 32.6, 31.3, 32.7, 36.0, 36.2, 33.6],
lowC: [16.9, 19.7, 24.2, 27.4, 27.2, 25.1, 23.4, 22.6, 22.8, 24.0, 20.2, 17.3],
rainMm: [0, 1, 6, 26, 66, 107, 179, 224, 133, 36, 1, 0] } };
