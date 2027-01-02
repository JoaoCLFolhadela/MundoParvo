import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
{ title: "Territory", intro: 'Twenty-six provinces filling much of the middle of Africa.', stats: [
{ ...shared["Area"], note: "The second largest country in Africa, after Algeria." },
{"label": "Neighbours", "value": "9 borders", "note": "Angola, Republic of the Congo, Central African Republic, South Sudan, Uganda, Rwanda, Burundi, Tanzania and Zambia.", "confidence": "official", "source": {"name": "CIA World Factbook: Congo, Democratic Republic of the", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cg.json"}},
{"label": "Land border", "value": "11,027 km", "note": "The longest stretch, 2,646 km, is with Angola.", "confidence": "official", "source": {"name": "CIA World Factbook: Congo, Democratic Republic of the", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cg.json"}},
{"label": "Coastline", "value": "37 km", "note": "A short strip on the Atlantic at the mouth of the Congo River.", "confidence": "official", "source": {"name": "CIA World Factbook: Congo, Democratic Republic of the", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cg.json"}},
{"label": "Sea zone", "value": "13,400 km²", "note": "A small exclusive economic zone off the river mouth.", "confidence": "computed", "source": {"name": "Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)", "url": "https://www.marineregions.org/"}},
highestPoint('COD', 'In the Rwenzori Mountains, on the Ugandan border.'),
{"label": "Lowest point", "value": "0 m", "note": "Sea level on the Atlantic coast.", "confidence": "official", "source": {"name": "CIA World Factbook: Congo, Democratic Republic of the", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cg.json"}},
longestRiver('COD', 'Full length; most of its course and basin lie in the country.'),
] },
{ title: "Climate", intro: 'Hot and humid on the equator, with a dry season that flips between north and south.', stats: [
{"label": "Type", "value": "Tropical rainforest, Tropical savanna", "note": "Rainforest across the central basin, savanna to the north and south; cooler highlands in the east.", "confidence": "estimate", "source": {"name": "Wikipedia: Geography of the Democratic Republic of the Congo", "url": "https://en.wikipedia.org/wiki/Geography_of_the_Democratic_Republic_of_the_Congo"}},
{ ...shared["Mean temperature"], note: "Average over the whole territory." },
{ ...shared["Rainfall"], note: "Average annual rainfall over the whole country." },
{"label": "Record high", "value": "No comparable figure", "note": "No checked national record. Kinshasa has reached 38 °C.", "confidence": "unavailable", "source": {"name": "Wikipedia: Climate of the Democratic Republic of the Congo", "url": "https://en.wikipedia.org/wiki/Climate_of_the_Democratic_Republic_of_the_Congo"}},
{"label": "Record low", "value": "No comparable figure", "note": "No checked national record. The high peaks of the Rwenzori freeze.", "confidence": "unavailable", "source": {"name": "Wikipedia: Climate of the Democratic Republic of the Congo", "url": "https://en.wikipedia.org/wiki/Climate_of_the_Democratic_Republic_of_the_Congo"}},
{"label": "Main hazard", "value": "Floods", "note": "The Congo and its tributaries flood by season. The south has droughts and the east active volcanoes.", "confidence": "estimate", "source": {"name": "CIA World Factbook: Congo, Democratic Republic of the", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cg.json"}},
] },
{ title: 'Terrain', intro: 'A great forest basin ringed by plateaus, with high mountains in the east.', stats: [
{"label": "Mean elevation", "value": "726 m", "confidence": "estimate", "source": {"name": "CIA World Factbook: Congo, Democratic Republic of the", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cg.json"}},
], items: [{"name": "Congo Basin", "detail": "A vast low plateau of forest, swamp and river in the centre."}, {"name": "Albertine Rift", "detail": "A chain of mountains and deep lakes along the east."}, {"name": "Rwenzori Mountains", "detail": "Snow and small glaciers near the equator."}, {"name": "Virunga volcanoes", "detail": "Includes the very active Nyiragongo and Nyamulagira."}, {"name": "Katanga plateaus", "detail": "High savanna in the southeast, rich in metals."}, {"name": "Lower Congo", "detail": "Hills and rapids between Kinshasa and the sea."}] },
{ title: 'Land & resources', stats: [
{ ...shared["Forest cover"], note: "The larger part of the Congo rainforest." },
{"label": "Commonest tree", "value": "No comparable figure", "note": "No national count. Limbali forms wide single-species stands in the forest.", "confidence": "unavailable"},
{ ...shared["Agricultural land"], note: "Share of land area." },
{ ...shared["Protected land"], note: "Share of land under protection, as reported to international databases." },
], items: [{"name": "Cobalt", "detail": "By far the largest producer in the world."}, {"name": "Copper", "detail": "Rich deposits in the Lualaba and Haut-Katanga provinces."}, {"name": "Coltan", "detail": "A source of tantalum, used in electronics."}, {"name": "Diamonds", "detail": "Mostly from the Kasai region."}, {"name": "Gold", "detail": "Much is dug by hand in the east."}, {"name": "Water power", "detail": "The Congo could drive far more dams than it does."}] },
], landscapes: [{"name": "Congo rainforest", "detail": "The second largest tropical forest on Earth."}, {"name": "Cuvette Centrale", "detail": "Huge swamp forests that hold thick peat."}, {"name": "Congo River", "detail": "Broad, island-strewn and very deep."}, {"name": "Nyiragongo", "detail": "A volcano with a lake of lava in its crater."}, {"name": "Rwenzori", "detail": "Misty peaks with giant heathers and lobelias."}, {"name": "Lake Tanganyika", "detail": "One of the deepest lakes in the world, on the eastern border."}, {"name": "Boyoma Falls", "detail": "A long run of cataracts near Kisangani."}, {"name": "Southern savanna", "detail": "Grassland and open woodland on the Katanga plateaus."}], climateNormals: {"city": "Kinshasa", "period": "Long-term average", "source": {"name": "Wikipedia: Kinshasa", "url": "https://en.wikipedia.org/wiki/Kinshasa"}, "highC": [30.6, 31.2, 31.6, 31.6, 30.8, 28.9, 27.3, 28.5, 30.2, 30.4, 30.1, 30.0], "lowC": [21.2, 21.6, 21.6, 21.8, 21.6, 19.3, 17.5, 17.9, 20.0, 21.0, 21.3, 21.2], "rainMm": [138, 148, 184, 220, 131, 6, 3, 4, 33, 138, 236, 171]} };
