import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import sulaiman from './heritage/sulaiman.jpg';
import burana from './heritage/burana.jpg';
import sarychelek from './heritage/sarychelek.jpg';
import tashrabat from './heritage/tashrabat.jpg';
import issykkul from './heritage/issykkul.jpg';
import alaarcha from './heritage/alaarcha.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'Kyrgyzstan has three World Heritage sites. The other cards are well-known places that are not inscribed.', source: {"name": "Wikipedia: List of World Heritage Sites in Kyrgyzstan", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Kyrgyzstan"}, sites: [
{ name: "Sulaiman-Too Sacred Mountain", place: "Osh", inscribed: "2009", detail: "A rocky hill above the city, visited by pilgrims for centuries, with caves, rock carvings and shrines.", wiki: "https://en.wikipedia.org/wiki/Sulayman_Mountain", image: sulaiman, imageCredit: 'CREDIT_sulaiman', imagePage: 'PAGE_sulaiman' },
{ name: "Silk Roads: Burana and nearby towns", place: "Chüy Valley", inscribed: "2014", detail: "Remains of trading cities on the Silk Road, among them Balasagun with its brick Burana Tower.", wiki: "https://en.wikipedia.org/wiki/Burana_Tower", image: burana, imageCredit: 'CREDIT_burana', imagePage: 'PAGE_burana' },
{ name: "Western Tien-Shan", place: "Jalal-Abad", inscribed: "2016", detail: "Mountain reserves rich in plant life, shared with Kazakhstan and Uzbekistan.", wiki: "https://en.wikipedia.org/wiki/Sary-Chelek_Nature_Reserve", image: sarychelek, imageCredit: 'CREDIT_sarychelek', imagePage: 'PAGE_sarychelek' },
{ name: "Tash Rabat", place: "Naryn", inscribed: "Not inscribed", detail: "A stone caravan inn in a remote high valley near the road to China.", wiki: "https://en.wikipedia.org/wiki/Tash_Rabat", image: tashrabat, imageCredit: 'CREDIT_tashrabat', imagePage: 'PAGE_tashrabat' },
{ name: "Issyk-Kul", place: "Issyk-Kul", inscribed: "Not inscribed", detail: "The great lake with snowy ranges on both sides, the favourite summer shore.", wiki: "https://en.wikipedia.org/wiki/Issyk-Kul", image: issykkul, imageCredit: 'CREDIT_issykkul', imagePage: 'PAGE_issykkul' },
{ name: "Ala Archa National Park", place: "Chüy", inscribed: "Not inscribed", detail: "A gorge of river, juniper and glaciers, a short drive from the capital.", wiki: "https://en.wikipedia.org/wiki/Ala_Archa_National_Park", image: alaarcha, imageCredit: 'CREDIT_alaarcha', imagePage: 'PAGE_alaarcha' },
] };
