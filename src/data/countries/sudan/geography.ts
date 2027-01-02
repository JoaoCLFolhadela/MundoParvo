import type { Geography } from '../../types';
import { shared } from './shared';
import { longestRiver } from '../../rivers';
import { highestPoint } from '../../peaks';

export const geography: Geography = { sections: [
{ title: 'Territory', intro: 'Eighteen states in north-eastern Africa, along the Nile and the Red Sea.', stats: [
{ ...shared['Area'], note: "World Bank figure. It was Africa’s largest country until South Sudan left in 2011." },
{"label": "Neighbours", "value": "7 borders", "note": "Egypt, Libya, Chad, the Central African Republic, South Sudan, Ethiopia and Eritrea.", "confidence": "official", "source": {"name": "CIA World Factbook: Sudan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/su.json"}},
{"label": "Land border", "value": "6,819 km", "note": "The longest stretch, 2,158 km, is with South Sudan and not fully agreed.", "confidence": "official", "source": {"name": "CIA World Factbook: Sudan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/su.json"}},
{"label": "Coastline", "value": "853 km", "note": "All on the Red Sea.", "confidence": "official", "source": {"name": "CIA World Factbook: Sudan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/su.json"}},
{"label": "Sea zone", "value": "63,000 km²", "note": "Exclusive economic zone in the Red Sea.", "confidence": "computed", "source": {"name": "Marine Regions, Maritime Boundaries v11 (Flanders Marine Institute)", "url": "https://www.marineregions.org/"}},
highestPoint('SDN', 'A volcano in the Marrah Mountains of Darfur.'),
{"label": "Lowest point", "value": "0 m", "note": "Sea level on the Red Sea coast.", "confidence": "official", "source": {"name": "CIA World Factbook: Sudan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/su.json"}},
longestRiver('SDN', 'Full length; the White and Blue Nile meet at Khartoum.'),
] },
{ title: 'Climate', intro: 'Desert in the north, with a summer rainy season that grows longer towards the south.', stats: [
{"label": "Type", "value": "Desert, Semi-arid, Tropical savanna", "note": "Desert (BWh) in the north, semi-arid (BSh) across the middle and savanna in the far south.", "confidence": "estimate", "source": {"name": "Wikipedia: Geography of Sudan", "url": "https://en.wikipedia.org/wiki/Geography_of_Sudan"}},
{ ...shared['Mean temperature'], note: "Average over the whole territory." },
{ ...shared['Rainfall'], note: "Average over the whole country; the far north gets almost none." },
{"label": "Record high", "value": "49.7 °C", "year": "2010", "note": "Dongola, 22 June 2010.", "confidence": "estimate", "source": {"name": "Wikipedia: Dongola", "url": "https://en.wikipedia.org/wiki/Dongola"}},
{"label": "Record low", "value": "No comparable figure", "note": "No reliable national record was found.", "confidence": "unavailable"},
{"label": "Main hazard", "value": "Drought", "note": "Dry years hit farmers and herders. Dust storms and Nile floods also strike.", "confidence": "estimate", "source": {"name": "CIA World Factbook: Sudan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/su.json"}}
] },
{ title: 'Terrain', intro: 'Mostly a broad, flat plain, with mountains in the west and along the Red Sea.', stats: [
{"label": "Mean elevation", "value": "568 m", "confidence": "estimate", "source": {"name": "CIA World Factbook: Sudan", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/africa/su.json"}}
], items: [
{ name: 'Nubian Desert', detail: 'Stony desert between the Nile and the Red Sea.' },
{ name: 'Libyan Desert', detail: 'Sand and rock in the north-west.' },
{ name: 'Nile valley', detail: 'A green ribbon where much of the population lives.' },
{ name: 'Red Sea Hills', detail: 'A rugged range behind the coast.' },
{ name: 'Marrah Mountains', detail: 'A cooler volcanic range in Darfur.' },
{ name: 'Nuba Mountains', detail: 'Rocky hills in South Kordofan.' },
] },
{ title: 'Land & resources', stats: [
{ ...shared['Forest cover'], note: "Mostly dry woodland in the south." },
{"label": "Commonest tree", "value": "No comparable figure", "note": "No national tree count by species was found.", "confidence": "unavailable"},
{ ...shared['Agricultural land'], note: "Share of land area, mostly pasture." },
{ ...shared['Protected land'], note: "Share of land under protection, as reported to international databases." }
], items: [
{ name: 'Gold', detail: 'A leading export, much of it dug by small miners.' },
{ name: 'Oil', detail: 'Modest fields; most of the old reserves went with South Sudan.' },
{ name: 'Gum arabic', detail: 'Tapped from acacia trees; Sudan is a leading supplier.' },
{ name: 'Farmland', detail: 'Large irrigated and rain-fed lands for sorghum and sesame.' },
{ name: 'Livestock', detail: 'Great herds of sheep, goats, cattle and camels.' },
{ name: 'Nile water', detail: 'Feeds irrigation and hydropower dams.' },
] },
], landscapes: [
{ name: 'Confluence of the Niles', detail: 'The White and Blue Nile meet at Khartoum.' },
{ name: 'Gezira', detail: 'Irrigated plain between the two Niles.' },
{ name: 'Great Bend of the Nile', detail: 'The river loops through the Nubian Desert.' },
{ name: 'Deriba Caldera', detail: 'Crater lakes on top of Jebel Marra.' },
{ name: 'Dinder National Park', detail: 'Wetlands and woodland near Ethiopia.' },
{ name: 'Sanganeb Atoll', detail: 'A ring of coral far out in the Red Sea.' },
{ name: 'Taka Mountains', detail: 'Smooth granite domes above Kassala.' },
{ name: 'Bayuda Desert', detail: 'Black volcanic cones inside the Nile bend.' },
], climateNormals: { city: 'Khartoum', period: '1991–2020', source: { name: 'World Meteorological Organization normals, via Wikipedia: Khartoum', url: 'https://en.wikipedia.org/wiki/Khartoum' },
highC: [31.0, 33.7, 37.0, 40.6, 42.1, 41.5, 38.8, 36.9, 38.9, 39.5, 35.6, 32.1],
lowC: [16.1, 18.0, 21.1, 24.9, 27.9, 28.2, 26.7, 25.4, 26.5, 26.4, 22.0, 18.0],
rainMm: [0.0, 0.0, 0.0, 0.4, 4.7, 3.4, 24.9, 53.1, 24.5, 9.1, 0.3, 0.0] } };
