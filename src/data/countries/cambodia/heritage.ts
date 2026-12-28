import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import angkor from './heritage/angkor.jpg';
import preahvihear from './heritage/preahvihear.jpg';
import sambor from './heritage/sambor.jpg';
import kohker from './heritage/kohker.jpg';
import memorials from './heritage/memorials.jpg';
import banteaychhmar from './heritage/banteaychhmar.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 5, note: 'The country has five World Heritage sites. Banteay Chhmar is on the tentative list, not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Cambodia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Cambodia' }, sites: [
{ name: "Angkor", place: "Siem Reap", inscribed: "1992", image: angkor, imageCredit: 'CREDIT_angkor', imagePage: 'PAGE_angkor', detail: "The capitals of the Khmer Empire, with Angkor Wat, Angkor Thom and the faces of the Bayon.", wiki: 'https://en.wikipedia.org/wiki/Angkor' },
{ name: "Temple of Preah Vihear", place: "Preah Vihear", inscribed: "2008", image: preahvihear, imageCredit: 'CREDIT_preahvihear', imagePage: 'PAGE_preahvihear', detail: "A Khmer temple on a clifftop of the Dangrek range, at the Thai border.", wiki: 'https://en.wikipedia.org/wiki/Preah_Vihear_Temple' },
{ name: "Sambor Prei Kuk", place: "Kampong Thom", inscribed: "2017", image: sambor, imageCredit: 'CREDIT_sambor', imagePage: 'PAGE_sambor', detail: "Brick temples in the forest, remains of the pre-Angkorian capital Ishanapura.", wiki: 'https://en.wikipedia.org/wiki/Sambor_Prei_Kuk' },
{ name: "Koh Ker", place: "Preah Vihear", inscribed: "2023", image: kohker, imageCredit: 'CREDIT_kohker', imagePage: 'PAGE_kohker', detail: "A short-lived 10th-century capital with a stepped pyramid.", wiki: 'https://en.wikipedia.org/wiki/Koh_Ker' },
{ name: "Cambodian Memorial Sites", place: "Phnom Penh and nearby", inscribed: "2025", image: memorials, imageCredit: 'CREDIT_memorials', imagePage: 'PAGE_memorials', detail: "Tuol Sleng prison, the M-13 prison and the Choeung Ek killing field, remembering the Khmer Rouge years.", wiki: 'https://en.wikipedia.org/wiki/Choeung_Ek' },
{ name: "Banteay Chhmar", place: "Banteay Meanchey", inscribed: "Not inscribed", image: banteaychhmar, imageCredit: 'CREDIT_banteaychhmar', imagePage: 'PAGE_banteaychhmar', detail: "A vast, remote temple of the Angkor age, known for its many-armed reliefs.", wiki: 'https://en.wikipedia.org/wiki/Banteay_Chhmar' },
] };
