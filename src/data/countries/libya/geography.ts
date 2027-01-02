import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A long Mediterranean coast backed by a vast stretch of the Sahara.', stats: [
{ ...shared["Area"], note: "World Bank figure. Mostly desert." },
{"label": "Neighbours", "value": "6 borders", "note": "Egypt, Sudan, Chad, Niger, Algeria and Tunisia.", "confidence": "official", "source": {"name": "CIA World Factbook: Libya", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ly.json"}},
{"label": "Land border", "value": "4,339 km", "note": "The longest stretch, 1,115 km, is with Egypt.", "confidence": "official", "source": {"name": "CIA World Factbook: Libya", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ly.json"}},
{"label": "Coastline", "value": "1,770 km", "note": "All on the Mediterranean.", "confidence": "official", "source": {"name": "CIA World Factbook: Libya", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ly.json"}},
{"label": "Sea zone", "value": "364,700 km²", "note": "Waters that would fall to Libya; some limits are disputed.", "confidence": "computed", "source": {"name": "Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)", "url": "https://www.marineregions.org/"}},
highestPoint('LBY', 'In the Tibesti, on the border with Chad.'),
{"label": "Lowest point", "value": "−47 m", "note": "Sabkhat Ghuzayyil, a salt flat south of the Gulf of Sidra.", "confidence": "official", "source": {"name": "CIA World Factbook: Libya", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ly.json"}},
longestRiver('LBY', 'There are no rivers that flow all year, only dry valleys that flood after rain.'),
] },
{ title: 'Climate', intro: 'Desert almost everywhere, with a milder, wetter strip along parts of the coast.', stats: [
{"label": "Type", "value": "Desert, Mediterranean, Semi-arid", "note": "Desert (BWh) inland, Mediterranean in the Jebel Akhdar, semi-arid (BSh) around Tripoli and the Nafusa hills.", "confidence": "estimate", "source": {"name": "Wikipedia: Geography of Libya", "url": "https://en.wikipedia.org/wiki/Geography_of_Libya"}},
{ ...shared["Mean temperature"], note: "Average over the whole territory." },
{ ...shared["Rainfall"], note: "Average annual rainfall over the whole country." },
{"label": "Record high", "value": "No comparable figure", "note": "The famous 57.8 °C reading at El Azizia in 1922 was rejected in 2012, and no national replacement was confirmed.", "confidence": "unavailable"},
{"label": "Record low", "value": "No comparable figure", "note": "No confirmed national figure was found.", "confidence": "unavailable"},
{"label": "Main hazard", "value": "Floods", "note": "In 2023 two dams burst above Derna, killing thousands. Dust storms and drought are also common.", "confidence": "estimate", "source": {"name": "Wikipedia: Derna dam collapse", "url": "https://en.wikipedia.org/wiki/Derna_dam_collapse"}},
] },
{ title: 'Terrain', intro: 'Flat plains and stony plateaus, sand seas, and hills near the coast.', stats: [
{"label": "Mean elevation", "value": "423 m", "confidence": "estimate", "source": {"name": "CIA World Factbook: Libya", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ly.json"}},
], items: [
{"name": "Coastal plain", "detail": "The Jefara around Tripoli, where many people live."},
{"name": "Nafusa Mountains", "detail": "A western escarpment with Amazigh towns."},
{"name": "Jebel Akhdar", "detail": "The green highland of the northeast."},
{"name": "Sirte Basin", "detail": "Low desert holding the main oil fields."},
{"name": "Fezzan sand seas", "detail": "Great dune fields and oases in the southwest."},
{"name": "Tibesti foothills", "detail": "Rocky uplands on the border with Chad."},
] },
{ title: 'Land & resources', stats: [
{ ...shared["Forest cover"], note: "Very little, mostly in the Jebel Akhdar." },
{"label": "Commonest tree", "value": "No comparable figure", "note": "No national tree count was found. Date palms and olives are the best-known trees.", "confidence": "unavailable"},
{ ...shared["Agricultural land"], note: "Share of land area, mostly grazing." },
{ ...shared["Protected land"], note: "Share of land under protection, as reported to international databases." },
], items: [
{"name": "Oil", "detail": "The largest proven reserves in Africa."},
{"name": "Natural gas", "detail": "Piped to Italy under the sea."},
{"name": "Fossil groundwater", "detail": "Ancient water under the Sahara, pumped to the coast."},
{"name": "Gypsum", "detail": "Quarried for building."},
{"name": "Sunshine", "detail": "Great and barely used potential for solar power."},
{"name": "Fisheries", "detail": "A long coast with tuna and other fish."},
] },
], landscapes: [
{"name": "Ubari lakes", "detail": "Salty lakes ringed by palms among high dunes."},
{"name": "Tadrart Acacus", "detail": "Dark rock towers and prehistoric paintings."},
{"name": "Waw an Namus", "detail": "A black volcanic crater with small lakes."},
{"name": "Jebel Akhdar", "detail": "Green hills, gorges and farmland above the sea."},
{"name": "Nafusa Mountains", "detail": "Cliffs with old fortified granaries."},
{"name": "Kufra oases", "detail": "Palms and round irrigated fields deep in the desert."},
{"name": "Great sand sea", "detail": "Endless dunes along the Egyptian border."},
], climateNormals: {"city": "Tripoli", "period": "1991–2020", "source": {"name": "Wikipedia: Tripoli (World Meteorological Organization normals)", "url": "https://en.wikipedia.org/wiki/Tripoli,_Libya"}, "highC": [18.4, 19.5, 21.8, 24.9, 28.5, 32.1, 33.2, 34.0, 32.4, 29.1, 24.0, 19.8], "lowC": [9.2, 9.7, 11.4, 14.0, 17.1, 20.5, 22.0, 23.0, 22.0, 18.7, 14.0, 10.4], "rainMm": [59, 33, 29, 14, 5, 1, 0, 0, 11, 42, 57, 67]} };
