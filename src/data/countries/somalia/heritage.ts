import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import laasgeel from './heritage/laasgeel.jpg';
import hamarweyne from './heritage/hamarweyne.jpg';
import zeila from './heritage/zeila.jpg';
import taleh from './heritage/taleh.jpg';
import berbera from './heritage/berbera.jpg';
import arbaaRukunMosque from './heritage/arbaa-rukun-mosque.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 0, note: 'The country has no World Heritage sites yet. These are well-known places.', source: {"name": "Wikipedia: List of World Heritage Sites in Somalia", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Somalia"}, sites: [
{ name: "Laas Geel", place: "Woqooyi Galbeed, Somaliland", inscribed: 'Not inscribed', image: laasgeel, imageCredit: 'Abdullah Geelah, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Laas_Geel.jpg', detail: "Painted rock shelters with cattle and people, thousands of years old.", wiki: "https://en.wikipedia.org/wiki/Laas_Geel" },
{ name: "Hamar Weyne", place: "Mogadishu", inscribed: 'Not inscribed', image: hamarweyne, imageCredit: 'AMISOM, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Lido_beach_from_the_sea_in_Mogadishu.jpg', detail: "The old stone quarter of the capital, facing the sea.", wiki: "https://en.wikipedia.org/wiki/Mogadishu" },
{ name: "Arba’a Rukun Mosque", place: "Mogadishu", inscribed: 'Not inscribed', image: arbaaRukunMosque, frame: 'top', imageCredit: '', detail: "One of the old mosques of the city, from the 13th century.", wiki: "https://en.wikipedia.org/wiki/Arba'a_Rukun_Mosque" },
{ name: "Old town of Zeila", place: "Awdal, Somaliland", inscribed: 'Not inscribed', image: zeila, imageCredit: 'islamic-art-and-quotes.tumblr.com, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Zeila,_Somaliland.jpg', detail: "An ancient port on the Gulf of Aden, once seat of a sultanate.", wiki: "https://en.wikipedia.org/wiki/Zeila" },
{ name: "Taleh fortresses", place: "Sool", inscribed: 'Not inscribed', image: taleh, imageCredit: 'Scoobycentric, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Taleh_Castle.jpg', detail: "Stone forts of the Dervish state, damaged by British bombing in 1920.", wiki: "https://en.wikipedia.org/wiki/Taleh" },
{ name: "Berbera old town", place: "Sahil, Somaliland", inscribed: 'Not inscribed', image: berbera, imageCredit: 'Seepsimon, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Berbera_6666.png', detail: "A historic harbour with Ottoman-era houses.", wiki: "https://en.wikipedia.org/wiki/Berbera" },
] };
