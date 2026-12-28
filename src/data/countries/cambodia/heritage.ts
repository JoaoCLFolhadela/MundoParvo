import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import angkor from './heritage/angkor.jpg';
import preahvihear from './heritage/preahvihear.jpg';
import sambor from './heritage/sambor.jpg';
import kohker from './heritage/kohker.jpg';
import memorials from './heritage/memorials.jpg';
import banteaychhmar from './heritage/banteaychhmar.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 5, note: 'The country has five World Heritage sites. Banteay Chhmar is on the tentative list, not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Cambodia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Cambodia' }, sites: [
{ name: "Angkor", place: "Siem Reap", inscribed: "1992", image: angkor, imageCredit: 'Bjørn Christian Tørrissen, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Angkor_Wat.jpg', detail: "The capitals of the Khmer Empire, with Angkor Wat, Angkor Thom and the faces of the Bayon.", wiki: 'https://en.wikipedia.org/wiki/Angkor' },
{ name: "Temple of Preah Vihear", place: "Preah Vihear", inscribed: "2008", image: preahvihear, imageCredit: 'William Brehm, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Preah-vihear.jpg', detail: "A Khmer temple on a clifftop of the Dangrek range, at the Thai border.", wiki: 'https://en.wikipedia.org/wiki/Preah_Vihear_Temple' },
{ name: "Sambor Prei Kuk", place: "Kampong Thom", inscribed: "2017", image: sambor, imageCredit: 'Chanrasmey Miech, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:One_of_many_temples_in_Sambor_Prei_Kuk.jpg', detail: "Brick temples in the forest, remains of the pre-Angkorian capital Ishanapura.", wiki: 'https://en.wikipedia.org/wiki/Sambor_Prei_Kuk' },
{ name: "Koh Ker", place: "Preah Vihear", inscribed: "2023", image: kohker, imageCredit: 'PsamatheM, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:04-Koh_Ker-nX-20.jpg', detail: "A short-lived 10th-century capital with a stepped pyramid.", wiki: 'https://en.wikipedia.org/wiki/Koh_Ker' },
{ name: "Cambodian Memorial Sites", place: "Phnom Penh and nearby", inscribed: "2025", image: memorials, imageCredit: 'Timgray200, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Buddhist_Stupa_at_Choeung_Ek_killing_fields,_Cambodia.JPG', detail: "Tuol Sleng prison, the M-13 prison and the Choeung Ek killing field, remembering the Khmer Rouge years.", wiki: 'https://en.wikipedia.org/wiki/Choeung_Ek' },
{ name: "Banteay Chhmar", place: "Banteay Meanchey", inscribed: "Not inscribed", image: banteaychhmar, imageCredit: 'Andrew Marino - User: (WT-shared) Andrewjmarino at wts wikiv, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Banteay_Chhmar_Temple_Entrance.JPG', detail: "A vast, remote temple of the Angkor age, known for its many-armed reliefs.", wiki: 'https://en.wikipedia.org/wiki/Banteay_Chhmar' },
] };
