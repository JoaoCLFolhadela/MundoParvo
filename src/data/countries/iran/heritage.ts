import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import persepolis from './heritage/persepolis.jpg';
import isfahan from './heritage/isfahan.jpg';
import chogha from './heritage/chogha.jpg';
import golestan from './heritage/golestan.jpg';
import yazd from './heritage/yazd.jpg';
import lut from './heritage/lut.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 30, source: { name: 'Wikipedia: List of World Heritage Sites in Iran', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Iran' }, sites: [
{ name: 'Persepolis', place: 'Fars', inscribed: '1979', image: persepolis, imageCredit: 'CREDIT_persepolis', imagePage: 'PAGE_persepolis', detail: 'The great ceremonial terrace of the Achaemenid kings, with carved stairways and tall columns.', wiki: 'https://en.wikipedia.org/wiki/Persepolis' },
{ name: 'Meidan Emam, Isfahan', place: 'Isfahan', inscribed: '1979', image: isfahan, imageCredit: 'CREDIT_isfahan', imagePage: 'PAGE_isfahan', detail: 'A vast Safavid square ringed by mosques, a palace and the bazaar.', wiki: 'https://en.wikipedia.org/wiki/Naqsh-e_Jahan_Square' },
{ name: 'Tchogha Zanbil', place: 'Khuzestan', inscribed: '1979', image: chogha, imageCredit: 'CREDIT_chogha', imagePage: 'PAGE_chogha', detail: 'A brick stepped temple of the Elamites, more than 3,000 years old.', wiki: 'https://en.wikipedia.org/wiki/Chogha_Zanbil' },
{ name: 'Golestan Palace', place: 'Tehran', inscribed: '2013', image: golestan, imageCredit: 'CREDIT_golestan', imagePage: 'PAGE_golestan', detail: 'The tiled and mirrored palace of the Qajar shahs, damaged by air strikes in 2026.', wiki: 'https://en.wikipedia.org/wiki/Golestan_Palace' },
{ name: 'Historic City of Yazd', place: 'Yazd', inscribed: '2017', image: yazd, imageCredit: 'CREDIT_yazd', imagePage: 'PAGE_yazd', detail: 'A desert city of mud-brick lanes, windcatchers and underground channels.', wiki: 'https://en.wikipedia.org/wiki/Yazd' },
{ name: 'Lut Desert', place: 'Kerman', inscribed: '2016', image: lut, imageCredit: 'CREDIT_lut', imagePage: 'PAGE_lut', detail: 'A scorching desert of wind-carved ridges and huge dunes.', wiki: 'https://en.wikipedia.org/wiki/Lut_Desert' },
] };
