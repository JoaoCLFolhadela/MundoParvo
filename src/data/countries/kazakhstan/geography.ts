import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'A land of steppe, desert and mountains, the largest without an ocean coast.', stats: [
{ ...shared["Area"], note: "The ninth largest country in the world." },
{"label": "Neighbours", "value": "5 borders", "note": "Russia, China, Kyrgyzstan, Uzbekistan and Turkmenistan.", "confidence": "official", "source": {"name": "CIA World Factbook: Kazakhstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kz.json"}},
{"label": "Land border", "value": "13,364 km", "note": "The longest stretch, 7,644 km, is with Russia.", "confidence": "official", "source": {"name": "CIA World Factbook: Kazakhstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kz.json"}},
{"label": "Coastline", "value": "0 km", "note": "No ocean coast. It has 1,894 km of shore on the Caspian Sea.", "confidence": "official", "source": {"name": "CIA World Factbook: Kazakhstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kz.json"}},
{"label": "Sea zone", "value": "None", "note": "Landlocked. It does have waters in the Caspian, a closed sea.", "confidence": "computed", "source": {"name": "Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)", "url": "https://www.marineregions.org/"}},
highestPoint('KAZ', 'On the border with Kyrgyzstan.'),
{"label": "Lowest point", "value": "−132 m", "note": "The Karagiye depression, near the Caspian Sea.", "confidence": "official", "source": {"name": "CIA World Factbook: Kazakhstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kz.json"}},
longestRiver('KAZ', 'Full length, from China through Kazakhstan to Russia.'),
] },
{ title: 'Climate', intro: 'Sharply continental: hot, dry summers and long, hard winters.', stats: [
{"label": "Type", "value": "Semi-arid, Continental, Desert", "note": "Dry steppe over much of the country, colder and moister in the north, desert in the south and west.", "confidence": "estimate", "source": {"name": "Wikipedia: Geography of Kazakhstan", "url": "https://en.wikipedia.org/wiki/Geography_of_Kazakhstan"}},
{ ...shared["Mean temperature"], note: "Average over the whole territory." },
{ ...shared["Rainfall"], note: "Average annual rainfall over the whole country." },
{"label": "Record high", "value": "No comparable figure", "note": "Published records disagree and no official national figure was found.", "confidence": "unavailable"},
{"label": "Record low", "value": "−57.2 °C", "note": "Near Atbasar, north-west of Astana.", "confidence": "estimate", "source": {"name": "Informburo: extremes of Kazakhstan’s nature", "url": "https://informburo.kz/stati/ot-57-do-57-po-celsiyu-kazahstancy-ekstremaly-ot-prirody.html"}},
{"label": "Main hazard", "value": "Earthquakes", "note": "Mostly in the south; mudslides threaten Almaty.", "confidence": "estimate", "source": {"name": "CIA World Factbook: Kazakhstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kz.json"}},
] },
{ title: 'Terrain', intro: 'Mostly flat or gently rolling, rising to high mountains in the south-east.', stats: [
{"label": "Mean elevation", "value": "387 m", "confidence": "estimate", "source": {"name": "CIA World Factbook: Kazakhstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kz.json"}},
], items: [
{"name": "Kazakh Steppe", "detail": "Vast grassland across the north and centre."},
{"name": "Caspian Depression", "detail": "Low plains, partly below sea level, in the west."},
{"name": "Turan deserts", "detail": "The Kyzylkum and other sands of the south."},
{"name": "Kazakh Uplands", "detail": "Low, old rocky hills in the centre and east."},
{"name": "Tian Shan", "detail": "High snowy ranges along the south-east."},
{"name": "Altai", "detail": "Forested mountains in the far east."},
] },
{ title: 'Land & resources', stats: [
{ ...shared["Forest cover"], note: "Much of it is desert scrub and mountain woodland." },
{"label": "Commonest tree", "value": "Saxaul", "note": "A tough desert tree that covers wide areas of the south.", "confidence": "estimate", "source": {"name": "Wikipedia: Haloxylon ammodendron", "url": "https://en.wikipedia.org/wiki/Haloxylon_ammodendron"}},
{ ...shared["Agricultural land"], note: "Share of land area, mostly pasture." },
{ ...shared["Protected land"], note: "Share of land under protection." },
], items: [
{"name": "Oil", "detail": "Large fields such as Tengiz and Kashagan."},
{"name": "Uranium", "detail": "The largest producer in the world."},
{"name": "Coal", "detail": "Big open pits at Ekibastuz and around Karaganda."},
{"name": "Chromium", "detail": "Some of the largest reserves known."},
{"name": "Copper", "detail": "Old mining centres such as Zhezkazgan."},
{"name": "Wheat land", "detail": "Wide northern fields that export grain and flour."},
] },
], landscapes: [
{"name": "Charyn Canyon", "detail": "Red rock towers carved by the Charyn River."},
{"name": "Altyn-Emel", "detail": "Desert park with a sand dune that hums."},
{"name": "Kolsai Lakes", "detail": "Blue mountain lakes among spruce forest."},
{"name": "Lake Balkhash", "detail": "Fresh water in one half, salty in the other."},
{"name": "Bozzhyra", "detail": "White chalk cliffs and spires in Mangystau."},
{"name": "Burabay", "detail": "Lakes, pines and granite rocks in the northern steppe."},
{"name": "Aral Sea", "detail": "A shrunken sea whose northern part is recovering."},
], climateNormals: { city: 'Astana', period: '1991–2020', source: { name: "Wikipedia: Astana climate table", url: "https://en.wikipedia.org/wiki/Astana" },
highC: [-10.3, -8.8, -1.5, 12.2, 20.9, 25.8, 26.6, 25.5, 18.9, 10.4, -1.3, -8],
lowC: [-18.7, -18, -10.4, 1.2, 8.2, 13.4, 14.9, 13, 6.8, 0.5, -8.7, -16],
rainMm: [18, 17, 20, 22, 33, 40, 56, 31, 21, 26, 29, 25] } };
