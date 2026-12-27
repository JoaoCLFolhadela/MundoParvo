import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import osun from './heritage/osun.jpg';
import sukur from './heritage/sukur.jpg';
import zuma from './heritage/zuma.jpg';
import olumo from './heritage/olumo.jpg';
import rumfa from './heritage/rumfa.jpg';
import yankari from './heritage/yankari.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 2, note: 'Nigeria has two World Heritage sites, Sukur and the Osun-Osogbo grove. The other cards are well-known places that are not on the list.', source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/ng' }, sites: [
{ name: 'Osun-Osogbo Sacred Grove', place: 'Osun State', inscribed: '2005', image: osun, imageCredit: 'CREDIT_osun', imagePage: 'PAGE_osun', detail: 'A forest of shrines and sculptures by the river, home of the Yoruba goddess Osun.', wiki: 'https://en.wikipedia.org/wiki/Osun-Osogbo' },
{ name: 'Sukur Cultural Landscape', place: 'Adamawa State', inscribed: '1999', image: sukur, imageCredit: 'CREDIT_sukur', imagePage: 'PAGE_sukur', detail: 'A hilltop chief’s palace, stone terraces and the remains of iron works.', wiki: 'https://en.wikipedia.org/wiki/Sukur' },
{ name: 'Zuma Rock', place: 'Niger State, near Abuja', inscribed: 'Not inscribed', image: zuma, imageCredit: 'CREDIT_zuma', imagePage: 'PAGE_zuma', detail: 'A massive granite dome rising above the road into the capital.', wiki: 'https://en.wikipedia.org/wiki/Zuma_Rock' },
{ name: 'Olumo Rock', place: 'Abeokuta, Ogun State', inscribed: 'Not inscribed', image: olumo, imageCredit: 'CREDIT_olumo', imagePage: 'PAGE_olumo', detail: 'A granite outcrop whose caves sheltered the Egba people in times of war.', wiki: 'https://en.wikipedia.org/wiki/Olumo_Rock' },
{ name: 'Gidan Rumfa, Emir’s Palace', place: 'Kano', inscribed: 'Not inscribed', image: rumfa, imageCredit: 'CREDIT_rumfa', imagePage: 'PAGE_rumfa', detail: 'A walled royal palace begun in the 15th century and still in use.', wiki: 'https://en.wikipedia.org/wiki/Gidan_Rumfa' },
{ name: 'Yankari Game Reserve', place: 'Bauchi State', inscribed: 'Not inscribed', image: yankari, imageCredit: 'CREDIT_yankari', imagePage: 'PAGE_yankari', detail: 'Savanna with elephants, waterbuck and the warm clear Wikki spring.', wiki: 'https://en.wikipedia.org/wiki/Yankari_Game_Reserve' },
] };
