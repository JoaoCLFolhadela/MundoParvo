import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import laasgeel from './heritage/laasgeel.jpg';
import hamarweyne from './heritage/hamarweyne.jpg';
import arbarukun from './heritage/arbarukun.jpg';
import zeila from './heritage/zeila.jpg';
import taleh from './heritage/taleh.jpg';
import berbera from './heritage/berbera.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 0, note: 'The country has no World Heritage sites yet. These are well-known places.', source: {"name": "Wikipedia: List of World Heritage Sites in Somalia", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Somalia"}, sites: [
{ name: "Laas Geel", place: "Woqooyi Galbeed, Somaliland", inscribed: 'Not inscribed', image: laasgeel, imageCredit: 'CREDIT_laasgeel', imagePage: 'PAGE_laasgeel', detail: "Painted rock shelters with cattle and people, thousands of years old.", wiki: "https://en.wikipedia.org/wiki/Laas_Geel" },
{ name: "Hamar Weyne", place: "Mogadishu", inscribed: 'Not inscribed', image: hamarweyne, imageCredit: 'CREDIT_hamarweyne', imagePage: 'PAGE_hamarweyne', detail: "The old stone quarter of the capital, facing the sea.", wiki: "https://en.wikipedia.org/wiki/Mogadishu" },
{ name: "Arba’a Rukun Mosque", place: "Mogadishu", inscribed: 'Not inscribed', image: arbarukun, imageCredit: 'CREDIT_arbarukun', imagePage: 'PAGE_arbarukun', detail: "One of the old mosques of the city, from the 13th century.", wiki: "https://en.wikipedia.org/wiki/Arba'a_Rukun_Mosque" },
{ name: "Old town of Zeila", place: "Awdal, Somaliland", inscribed: 'Not inscribed', image: zeila, imageCredit: 'CREDIT_zeila', imagePage: 'PAGE_zeila', detail: "An ancient port on the Gulf of Aden, once seat of a sultanate.", wiki: "https://en.wikipedia.org/wiki/Zeila" },
{ name: "Taleh fortresses", place: "Sool", inscribed: 'Not inscribed', image: taleh, imageCredit: 'CREDIT_taleh', imagePage: 'PAGE_taleh', detail: "Stone forts of the Dervish state, damaged by British bombing in 1920.", wiki: "https://en.wikipedia.org/wiki/Taleh" },
{ name: "Berbera old town", place: "Sahil, Somaliland", inscribed: 'Not inscribed', image: berbera, imageCredit: 'CREDIT_berbera', imagePage: 'PAGE_berbera', detail: "A historic harbour with Ottoman-era houses.", wiki: "https://en.wikipedia.org/wiki/Berbera" },
] };
