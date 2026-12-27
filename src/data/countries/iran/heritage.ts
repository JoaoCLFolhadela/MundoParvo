import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import persepolis from './heritage/persepolis.jpg';
import isfahan from './heritage/isfahan.jpg';
import chogha from './heritage/chogha.jpg';
import golestan from './heritage/golestan.jpg';
import yazd from './heritage/yazd.jpg';
import lut from './heritage/lut.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 30, source: { name: 'Wikipedia: List of World Heritage Sites in Iran', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Iran' }, sites: [
{ name: 'Persepolis', place: 'Fars', inscribed: '1979', image: persepolis, imageCredit: 'Laurens R. Krol, CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:2018-09-21_Iran,_Persepolis,_Tachara_(from_the_southeast).jpg', detail: 'The great ceremonial terrace of the Achaemenid kings, with carved stairways and tall columns.', wiki: 'https://en.wikipedia.org/wiki/Persepolis' },
{ name: 'Meidan Emam, Isfahan', place: 'Isfahan', inscribed: '1979', image: isfahan, imageCredit: 'احمد جمالی مقدم, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Naqsh-i_Jahan_Square,_Jan._2018.jpg', detail: 'A vast Safavid square ringed by mosques, a palace and the bazaar.', wiki: 'https://en.wikipedia.org/wiki/Naqsh-e_Jahan_Square' },
{ name: 'Tchogha Zanbil', place: 'Khuzestan', inscribed: '1979', image: chogha, imageCredit: 'Mobina ghanbaryan, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:%D8%B2%DB%8C%DA%AF%D9%88%D8%B1%D8%A7%D8%AA_%DA%86%D8%BA%D8%A7_%D8%B2%D9%86%D8%A8%DB%8C%D9%84.jpg', detail: 'A brick stepped temple of the Elamites, more than 3,000 years old.', wiki: 'https://en.wikipedia.org/wiki/Chogha_Zanbil' },
{ name: 'Golestan Palace', place: 'Tehran', inscribed: '2013', image: golestan, imageCredit: 'ZarlokX, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Palais_du_Golestan,_T%C3%A9h%C3%A9ran_(5).jpg', detail: 'The tiled and mirrored palace of the Qajar shahs, damaged by air strikes in 2026.', wiki: 'https://en.wikipedia.org/wiki/Golestan_Palace' },
{ name: 'Historic City of Yazd', place: 'Yazd', inscribed: '2017', image: yazd, imageCredit: 'Ninara from Helsinki, Finland, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Iran_1343_Yazd_(8665215641).jpg', detail: 'A desert city of mud-brick lanes, windcatchers and underground channels.', wiki: 'https://en.wikipedia.org/wiki/Yazd' },
{ name: 'Lut Desert', place: 'Kerman', inscribed: '2016', image: lut, imageCredit: 'Ninaras, CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Dasht-e_Lut_Desert_in_Kerman_Province_02.jpg', detail: 'A scorching desert of wind-carved ridges and huge dunes.', wiki: 'https://en.wikipedia.org/wiki/Lut_Desert' },
] };
