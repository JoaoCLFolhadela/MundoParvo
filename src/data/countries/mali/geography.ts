import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
{ title: "Territory", intro: 'A broad inland country reaching from the savanna of the south to the heart of the Sahara.', stats: [
{ ...shared["Area"], note: "World Bank figure." },
{"label": "Neighbours", "value": "7 borders", "note": "Algeria, Niger, Burkina Faso, Côte d’Ivoire, Guinea, Senegal and Mauritania.", "confidence": "official", "source": {"name": "CIA World Factbook: Mali", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ml.json"}},
{"label": "Land border", "value": "7,908 km", "note": "The longest stretch, 2,236 km, is with Mauritania.", "confidence": "official", "source": {"name": "CIA World Factbook: Mali", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ml.json"}},
{"label": "Coastline", "value": "None", "note": "Mali is landlocked.", "confidence": "official", "source": {"name": "CIA World Factbook: Mali", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ml.json"}},
{"label": "Sea zone", "value": "None", "note": "No coast, so no sea zone.", "confidence": "official", "source": {"name": "CIA World Factbook: Mali", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ml.json"}},
highestPoint('MLI', 'A flat-topped sandstone mountain in the centre of the country.'),
{"label": "Lowest point", "value": "23 m", "note": "On the Senegal River in the west.", "confidence": "official", "source": {"name": "CIA World Factbook: Mali", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ml.json"}},
longestRiver('MLI', 'Full length, from Guinea to Nigeria; it does not all lie in Mali.'),
] },
{ title: "Climate", intro: 'Hot all year, with a short rainy season that grows shorter towards the Sahara.', stats: [
{"label": "Type", "value": "Desert, Semi-arid, Tropical savanna", "note": "Desert (BWh) in the north, semi-arid Sahel (BSh) in the middle, savanna (Aw) in the south.", "confidence": "estimate", "source": {"name": "CIA World Factbook: Mali", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ml.json"}},
{ ...shared["Mean temperature"], note: "Average over the whole territory. One of the hottest countries." },
{ ...shared["Rainfall"], note: "Average over the whole country. The south gets far more than the north." },
{"label": "Record high", "value": "48.5 °C", "year": "2024", "note": "Kayes, 3 April 2024.", "confidence": "estimate", "source": {"name": "Wikipedia: Kayes", "url": "https://en.wikipedia.org/wiki/Kayes"}},
{"label": "Record low", "value": "No comparable figure", "note": "No reliable national record was found.", "confidence": "unavailable"},
{"label": "Main hazard", "value": "Drought", "note": "Repeated droughts hit the Sahel. Dust winds and river floods also occur.", "confidence": "official", "source": {"name": "CIA World Factbook: Mali", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ml.json"}},
] },
{ title: "Terrain", intro: 'Mostly flat or rolling plains, with sandstone cliffs and a few rugged uplands.', stats: [
{"label": "Mean elevation", "value": "343 m", "confidence": "estimate", "source": {"name": "CIA World Factbook: Mali", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ml.json"}},
], items: [{"name": "Saharan plains", "detail": "Sand and gravel across the north."}, {"name": "Adrar des Ifoghas", "detail": "A rocky upland in the north-east."}, {"name": "Inner Niger Delta", "detail": "A vast seasonal floodplain in the centre."}, {"name": "Bandiagara cliffs", "detail": "A long sandstone escarpment in Dogon country."}, {"name": "Hombori mountains", "detail": "Flat-topped towers of rock rising from the plain."}, {"name": "Manding plateau", "detail": "Hills and tablelands of the south-west."}] },
{ title: "Land & resources", stats: [
{ ...shared["Forest cover"], note: "Mostly open woodland in the south." },
{"label": "Commonest tree", "value": "No comparable figure", "note": "No national tree count was found.", "confidence": "unavailable"},
{ ...shared["Agricultural land"], note: "Share of land area, mostly pasture." },
{ ...shared["Protected land"], note: "Share of land under protection, as reported to international databases." },
], items: [{"name": "Gold", "detail": "The main export, from large mines in the south and west."}, {"name": "Cotton", "detail": "A leading cash crop of the south."}, {"name": "Salt", "detail": "Slabs still come from Taoudenni in the Sahara."}, {"name": "Lithium", "detail": "New mines opened in the south in the mid-2020s."}, {"name": "Livestock", "detail": "Large herds of cattle, sheep, goats and camels."}, {"name": "Phosphates", "detail": "Deposits worked for fertiliser."}] },
], landscapes: [{"name": "Inner Niger Delta", "detail": "Wetland that floods each year and draws herders, fishers and birds."}, {"name": "Bandiagara", "detail": "Cliffs with Dogon villages at their feet."}, {"name": "Hand of Fatima", "detail": "Sandstone pinnacles near Hombori, known to climbers."}, {"name": "Sahel", "detail": "Dry grassland and thorn trees."}, {"name": "Sahara", "detail": "Dunes and stony desert in the north."}, {"name": "Gourma", "detail": "Dry country south of the Niger where elephants migrate."}, {"name": "Adrar des Ifoghas", "detail": "Granite hills and dry valleys."}, {"name": "Niger River", "detail": "The great waterway of the south and centre."}], climateNormals: { city: 'Bamako', period: '1991–2020', source: { name: 'Climate normals, via Wikipedia: Bamako', url: 'https://en.wikipedia.org/wiki/Bamako' },
highC: [32.6, 35.7, 38.3, 39.5, 37.9, 34.8, 31.6, 30.6, 31.9, 34.5, 35.4, 33.3],
lowC: [17.2, 20.1, 22.9, 25.1, 25.2, 23.3, 22.0, 21.7, 21.5, 21.1, 17.9, 16.8],
rainMm: [2, 1, 4, 18, 71, 130, 227, 264, 176, 53, 2, 0] } };
