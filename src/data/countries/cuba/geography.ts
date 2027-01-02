import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
{ title: "Territory", intro: "Fifteen provinces and the Isle of Youth: the largest island in the Caribbean with some 1,600 islets and cays around it.", stats: [
{ ...shared["Area"], note: "World Bank figure for the whole archipelago." },
{ label: "Neighbours", value: "1 border", note: "Only with the United States naval base at Guantánamo Bay. Florida lies about 150 km north.", confidence: "official", source: { name: "CIA World Factbook: Cuba", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/cu.json" } },
{ label: "Land border", value: "29 km", note: "The fence line around Guantánamo Bay.", confidence: "official", source: { name: "CIA World Factbook: Cuba", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/cu.json" } },
{ label: "Coastline", value: "3,735 km", note: "Atlantic to the north, Caribbean to the south.", confidence: "official", source: { name: "CIA World Factbook: Cuba", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/cu.json" } },
{ label: "Sea zone", value: "353,600 km²", note: "Exclusive economic zone around the islands.", confidence: "computed", source: { name: "Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)", url: "https://www.marineregions.org/" } },
highestPoint('CUB', 'In the Sierra Maestra, in the southeast.'),
{ label: "Lowest point", value: "0 m", note: "Sea level on the Caribbean coast.", confidence: "official", source: { name: "CIA World Factbook: Cuba", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/cu.json" } },
longestRiver('CUB', 'It drains the eastern uplands to the Gulf of Guacanayabo.'),
] },
{ title: "Climate", intro: "Warm all year, with a rainy season from May to October and a drier one from November to April.", stats: [
{ label: "Type", value: "Tropical savanna, Tropical monsoon", note: "Wet and dry tropical climate (Aw) over most of the island, with wetter monsoon areas and a dry strip in the southeast.", confidence: "estimate", source: { name: "Wikipedia: Climate of Cuba", url: "https://en.wikipedia.org/wiki/Climate_of_Cuba" } },
{ ...shared["Mean temperature"], note: "Average over the whole territory." },
{ ...shared["Rainfall"], note: "Average annual rainfall over the whole country." },
{ label: "Record high", value: "40.1 °C", year: "2024", note: "Jucarito, Granma, April 2024.", confidence: "official", source: { name: "Prensa Latina: heat record of 40.1 degrees", url: "https://www.prensa-latina.cu/2024/04/12/record-de-calor-en-cuba-de-401-grados/" } },
{ label: "Record low", value: "0.6 °C", year: "1996", note: "Bainoa, east of Havana, February 1996.", confidence: "estimate", source: { name: "Wikipedia: Climate of Cuba", url: "https://en.wikipedia.org/wiki/Climate_of_Cuba" } },
{ label: "Main hazard", value: "Hurricanes", note: "Mostly from August to November. Droughts, floods and earthquakes in the southeast also strike.", confidence: "official", source: { name: "CIA World Factbook: Cuba", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/cu.json" } },
] },
{ title: "Terrain", intro: "Mostly flat or rolling farmland, with three main groups of mountains.", stats: [
{ label: "Mean elevation", value: "108 m", confidence: "estimate", source: { name: "CIA World Factbook: Cuba", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/cu.json" } },
], items: [
{ name: "Sierra Maestra", detail: "The highest range, along the southeast coast." },
{ name: "Escambray Mountains", detail: "Green hills in the centre, above Trinidad." },
{ name: "Guaniguanico range", detail: "Limestone hills in the west." },
{ name: "Central plains", detail: "Wide farm and cattle country." },
{ name: "Zapata lowland", detail: "A great swamp on the south coast." },
{ name: "Coral cays", detail: "Chains of low islands off both coasts." },
] },
{ title: "Land & resources", stats: [
{ ...shared["Forest cover"], note: "Replanting has raised it over the past decades." },
{ label: "Commonest tree", value: "No comparable figure", note: "No count of trees by species was found. The royal palm is the national tree.", confidence: "unavailable" },
{ ...shared["Agricultural land"], note: "Share of land area: cropland and pasture." },
{ ...shared["Protected land"], note: "Share of land under protection, as reported to international databases." },
], items: [
{ name: "Nickel", detail: "Large deposits around Moa in the east." },
{ name: "Cobalt", detail: "Mined together with nickel." },
{ name: "Farmland", detail: "Fertile soils for sugar cane, tobacco and food crops." },
{ name: "Tobacco", detail: "The leaf of Vuelta Abajo is prized for cigars." },
{ name: "Oil and gas", detail: "Modest heavy crude off the north coast." },
{ name: "Salt", detail: "Sea salt and other minerals, including chromium and copper." },
] },
], landscapes: [
{ name: "Viñales Valley", detail: "Steep limestone domes rising over tobacco fields." },
{ name: "Zapata Swamp", detail: "The largest wetland in the Caribbean, home of the Cuban crocodile." },
{ name: "Sierra Maestra", detail: "Misty mountains with coffee farms and cloud forest." },
{ name: "Jardines de la Reina", detail: "Reefs and mangrove cays rich in sharks and fish." },
{ name: "Humboldt forests", detail: "Rainforest with many species found nowhere else." },
{ name: "Topes de Collantes", detail: "Waterfalls and forest in the central hills." },
{ name: "Varadero", detail: "A long white-sand peninsula." },
{ name: "Baracoa coast", detail: "Cacao groves and the flat-topped mountain El Yunque." },
], climateNormals: { city: "Havana", period: "1991–2020", source: { name: "Cuban Institute of Meteorology / WMO normals, via Wikipedia: Havana", url: "https://en.wikipedia.org/wiki/Havana" }, highC: [26.5, 27.2, 28.5, 29.8, 30.8, 31.6, 32.3, 32.4, 31.8, 30.5, 28.6, 27.2], lowC: [19.3, 19.4, 20.3, 21.6, 23.0, 24.1, 24.4, 24.5, 24.1, 23.4, 21.8, 20.3], rainMm: [56, 59, 54, 58, 120, 168, 125, 145, 176, 140, 83, 58] } };
