import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
 { title: "Territory", intro: "Twelve regions, the city of Tashkent and the republic of Karakalpakstan, between the Amu Darya and Syr Darya.", stats: [
 { ...shared["Area"], note: "World Bank figure. About the size of Sweden." },
 {"label": "Neighbours", "value": "5 borders", "note": "Kazakhstan, Kyrgyzstan, Tajikistan, Afghanistan and Turkmenistan.", "confidence": "official", "source": {"name": "CIA World Factbook: Uzbekistan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/uz.json"}},
 {"label": "Land border", "value": "6,893 km", "note": "The longest stretch, 2,330 km, is with Kazakhstan.", "confidence": "official", "source": {"name": "CIA World Factbook: Uzbekistan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/uz.json"}},
 {"label": "Coastline", "value": "0 km", "note": "One of two countries that need to cross two others to reach the ocean; Liechtenstein is the other. It has a shore on the Aral Sea.", "confidence": "official", "source": {"name": "CIA World Factbook: Uzbekistan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/uz.json"}},
 {"label": "Sea zone", "value": "None", "note": "Landlocked.", "confidence": "computed", "source": {"name": "Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)", "url": "https://www.marineregions.org/"}},
 highestPoint('UZB', 'On the border with Tajikistan, in the Gissar Range.'),
 {"label": "Lowest point", "value": "−12 m", "note": "Sariqamish Lake, a salt lake on the Turkmen border.", "confidence": "official", "source": {"name": "CIA World Factbook: Uzbekistan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/uz.json"}},
 longestRiver('UZB', 'Full length from the Pamir mountains; it does not all lie in Uzbekistan.'),
] },
 { title: "Climate", intro: "Dry, with very hot summers and cold snaps in winter.", stats: [
 {"label": "Type", "value": "Desert, Semi-arid, Continental", "note": "Desert (BWk) over most of the land, semi-arid foothills, and continental conditions in the mountains and valleys.", "confidence": "estimate", "source": {"name": "Wikipedia: Climate of Uzbekistan", "url": "https://en.wikipedia.org/wiki/Climate_of_Uzbekistan"}},
 { ...shared["Mean temperature"], note: "Average over the whole territory." },
 { ...shared["Rainfall"], note: "Average annual rainfall over the whole country." },
 {"label": "Record high", "value": "No comparable figure", "note": "No confirmed national record was found. Termez in the far south has reached 47 °C.", "confidence": "unavailable"},
 {"label": "Record low", "value": "No comparable figure", "note": "No confirmed national record was found. Tashkent has fallen to −29.5 °C.", "confidence": "unavailable"},
 {"label": "Main hazard", "value": "Droughts", "note": "Earthquakes also strike; one wrecked much of Tashkent in 1966.", "confidence": "estimate", "source": {"name": "CIA World Factbook: Uzbekistan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/uz.json"}},
] },
 { title: "Terrain", intro: "Mostly flat desert, with mountains in the east and south.", items: [
 {"name": "Kyzylkum Desert", "detail": "Red sands between the two great rivers."},
 {"name": "Ustyurt Plateau", "detail": "A stony upland with steep cliffs in the west."},
 {"name": "Aralkum", "detail": "A new desert on the dried bed of the Aral Sea."},
 {"name": "Fergana Valley", "detail": "A rich, crowded basin ringed by mountains."},
 {"name": "Amu Darya and Zeravshan lowlands", "detail": "Irrigated river valleys and oases."},
 {"name": "Tian Shan and Gissar ranges", "detail": "Snowy mountains in the east and south."},
], stats: [
 {"label": "Mean elevation", "value": "No comparable figure", "note": "No comparable figure was found.", "confidence": "unavailable"},
] },
 { title: "Land & resources", items: [
 {"name": "Gold", "detail": "One of the world’s larger producers."},
 {"name": "Natural gas", "detail": "Main fuel for homes and power stations."},
 {"name": "Uranium", "detail": "Mined by leaching in the central desert."},
 {"name": "Copper", "detail": "Mined and smelted at Almalyk."},
 {"name": "Cotton", "detail": "Long the main crop, grown with river water."},
 {"name": "Fruit and vegetables", "detail": "Melons, grapes and apricots from the oases."},
], stats: [
 { ...shared["Forest cover"], note: "Much of it is desert saxaul woodland." },
 {"label": "Commonest tree", "value": "Saxaul", "note": "A small desert tree that holds the sand.", "confidence": "estimate", "source": {"name": "Wikipedia: Haloxylon", "url": "https://en.wikipedia.org/wiki/Haloxylon"}},
 { ...shared["Agricultural land"], note: "Share of land area, mostly desert pasture." },
 { ...shared["Protected land"], note: "Share of land under protection, as reported to international databases." },
] },
], landscapes: [
 {"name": "Kyzylkum Desert", "detail": "Red-tinged sand and gravel plains."},
 {"name": "Aral Sea", "detail": "A shrunken lake, with stranded ships at Muynak."},
 {"name": "Chimgan Mountains", "detail": "Peaks and ski slopes near Tashkent."},
 {"name": "Charvak Reservoir", "detail": "Blue water among the western Tian Shan."},
 {"name": "Fergana Valley", "detail": "Orchards and fields between high ranges."},
 {"name": "Ustyurt Plateau", "detail": "White cliffs and empty steppe."},
 {"name": "Nuratau Mountains", "detail": "Dry ridges with old mountain villages."},
 {"name": "Boysun highlands", "detail": "Canyons and cliffs in the far south."},
], climateNormals: {"city": "Tashkent", "period": "1991–2020", "source": {"name": "Wikipedia: Tashkent", "url": "https://en.wikipedia.org/wiki/Tashkent"}, "highC": [7.2, 9.5, 16.0, 22.3, 28.0, 33.6, 35.9, 34.9, 29.5, 22.2, 14.1, 8.6], "lowC": [-1.3, 0.1, 5.3, 10.1, 14.3, 18.4, 20.1, 18.4, 13.4, 8.3, 3.6, -0.1], "rainMm": [55, 72, 66, 63, 41, 17, 3, 2, 5, 24, 51, 58]} };
