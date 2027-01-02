import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Seven regions and two cities of national rank, almost all in the mountains.', stats: [
{ ...shared["Area"], note: "World Bank figure, lakes included." },
{"label": "Neighbours", "value": "4 borders", "note": "Kazakhstan, China, Tajikistan and Uzbekistan.", "confidence": "official", "source": {"name": "CIA World Factbook: Kyrgyzstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kg.json"}},
{"label": "Land border", "value": "4,573 km", "note": "The longest stretch, 1,314 km, is with Uzbekistan.", "confidence": "official", "source": {"name": "CIA World Factbook: Kyrgyzstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kg.json"}},
{"label": "Coastline", "value": "None", "note": "The country is landlocked.", "confidence": "official", "source": {"name": "CIA World Factbook: Kyrgyzstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kg.json"}},
{"label": "Sea zone", "value": "None", "note": "No sea coast, so no sea zone.", "confidence": "official", "source": {"name": "CIA World Factbook: Kyrgyzstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kg.json"}},
highestPoint('KGZ', 'Also called Pobeda Peak, on the border with China.'),
{"label": "Lowest point", "value": "132 m", "note": "On the Kara-Darya river in the southwest.", "confidence": "official", "source": {"name": "CIA World Factbook: Kyrgyzstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kg.json"}},
longestRiver('KGZ', 'Full length; it flows on into Kazakhstan.'),
] },
{ title: 'Climate', intro: 'Sunny and continental, changing sharply with height.', stats: [
{"label": "Type", "value": "Continental, Mountain, Semi-arid", "note": "Cold winters inland, much colder high in the Tien Shan, dry in the lower basins.", "confidence": "estimate", "source": {"name": "CIA World Factbook: Kyrgyzstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kg.json"}},
{ ...shared["Mean temperature"], note: "Average over the whole territory, pulled down by high mountains." },
{ ...shared["Rainfall"], note: "Average over the whole country." },
{"label": "Record high", "value": "No comparable figure", "note": "No official national record was found.", "confidence": "unavailable"},
{"label": "Record low", "value": "No comparable figure", "note": "No official national record was found.", "confidence": "unavailable"},
{"label": "Main hazard", "value": "Earthquakes", "note": "Floods from melting snow and landslides also strike.", "confidence": "official", "source": {"name": "CIA World Factbook: Kyrgyzstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kg.json"}},
] },
{ title: 'Terrain', intro: 'Ranges running mostly east to west, with valleys and basins between them.', stats: [
{"label": "Mean elevation", "value": "2,988 m", "confidence": "official", "source": {"name": "CIA World Factbook: Kyrgyzstan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/kg.json"}},
], items: [
{"name": "Tien Shan", "detail": "The great mountain system that fills most of the country."},
{"name": "Pamir-Alay", "detail": "High ranges along the southern border."},
{"name": "Issyk-Kul basin", "detail": "A deep hollow holding a large lake between two ranges."},
{"name": "Chüy Valley", "detail": "Farmland in the north, around Bishkek."},
{"name": "Fergana Valley edge", "detail": "Warm, low and crowded land in the southwest."},
{"name": "Naryn highlands", "detail": "Cold high valleys and summer pastures in the centre."},
] },
{ title: 'Land & resources', stats: [
{ ...shared["Forest cover"], note: "Share of land area." },
{"label": "Commonest tree", "value": "Juniper", "note": "Juniper woods cover the largest forest area; spruce and wild walnut forests are also well known.", "confidence": "estimate", "source": {"name": "Wikipedia: Geography of Kyrgyzstan", "url": "https://en.wikipedia.org/wiki/Geography_of_Kyrgyzstan"}},
{ ...shared["Agricultural land"], note: "Share of land area, mostly mountain pasture." },
{ ...shared["Protected land"], note: "Share of land under protection." },
], items: [
{"name": "Water", "detail": "Snow and glaciers feed rivers used far downstream."},
{"name": "Hydropower", "detail": "Dams on the Naryn supply most electricity."},
{"name": "Gold", "detail": "Kumtor is the best-known mine."},
{"name": "Coal", "detail": "Mined locally, including at Kara-Keche."},
{"name": "Rare earths and metals", "detail": "Deposits include mercury, antimony, lead and zinc."},
{"name": "Pasture", "detail": "Summer meadows for sheep and horses."},
] },
], landscapes: [
{"name": "Issyk-Kul", "detail": "A large salty mountain lake that does not freeze over."},
{"name": "Song-Kul", "detail": "A high lake ringed by summer yurt camps."},
{"name": "Ala Archa", "detail": "A steep gorge with glaciers close to Bishkek."},
{"name": "Jeti-Oguz", "detail": "Red sandstone cliffs named for seven bulls."},
{"name": "Arslanbob", "detail": "A very large wild walnut forest."},
{"name": "Sary-Chelek", "detail": "A deep blue lake in a forest reserve."},
{"name": "Inylchek Glacier", "detail": "One of the longest glaciers of the Tien Shan."},
], climateNormals: { city: 'Bishkek', period: '1991–2020', source: {"name": "Bishkek climate normals, via Wikipedia", "url": "https://en.wikipedia.org/wiki/Bishkek"},
highC: [2.9, 5.1, 12.1, 18.7, 24.1, 29.5, 32.4, 31.4, 25.6, 18.5, 10.3, 4.6],
lowC: [-7.1, -4.9, 1.0, 6.9, 11.2, 16.1, 18.4, 16.9, 11.7, 5.6, -0.5, -5.2],
rainMm: [28, 36, 48, 71, 59, 34, 19, 15, 18, 37, 45, 37] } };
