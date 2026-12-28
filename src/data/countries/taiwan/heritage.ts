import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import taroko from './heritage/taroko.jpg';
import alishan from './heritage/alishan.jpg';
import sunmoon from './heritage/sunmoon.jpg';
import museum from './heritage/museum.jpg';
import chihkan from './heritage/chihkan.jpg';
import jiufen from './heritage/jiufen.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 0, note: 'Taiwan has no World Heritage site: it is not part of the UNESCO convention. These are well-known places that are not inscribed.', source: { name: 'Wikipedia: List of potential World Heritage Sites in Taiwan', url: 'https://en.wikipedia.org/wiki/List_of_potential_World_Heritage_Sites_in_Taiwan' }, sites: [
{ name: 'Taroko Gorge', place: 'Hualien', inscribed: 'Not inscribed', image: taroko, imageCredit: 'CREDIT_taroko', imagePage: 'PAGE_taroko', detail: 'A river gorge cut through marble cliffs, badly shaken by the 2024 earthquake.', wiki: 'https://en.wikipedia.org/wiki/Taroko_National_Park' },
{ name: 'Alishan Forest Railway', place: 'Chiayi', inscribed: 'Not inscribed', image: alishan, imageCredit: 'CREDIT_alishan', imagePage: 'PAGE_alishan', detail: 'A mountain line built under Japanese rule to haul timber, climbing through forest.', wiki: 'https://en.wikipedia.org/wiki/Alishan_Forest_Railway' },
{ name: 'Sun Moon Lake', place: 'Nantou', inscribed: 'Not inscribed', image: sunmoon, imageCredit: 'CREDIT_sunmoon', imagePage: 'PAGE_sunmoon', detail: 'A lake ringed by hills and temples, home of the Thao people.', wiki: 'https://en.wikipedia.org/wiki/Sun_Moon_Lake' },
{ name: 'National Palace Museum', place: 'Taipei', inscribed: 'Not inscribed', image: museum, imageCredit: 'CREDIT_museum', imagePage: 'PAGE_museum', detail: 'A vast collection of Chinese imperial art brought over from the mainland.', wiki: 'https://en.wikipedia.org/wiki/National_Palace_Museum' },
{ name: 'Chihkan Tower', place: 'Tainan', inscribed: 'Not inscribed', image: chihkan, imageCredit: 'CREDIT_chihkan', imagePage: 'PAGE_chihkan', detail: 'A Chinese pavilion on the remains of a Dutch fort from the 1650s.', wiki: 'https://en.wikipedia.org/wiki/Fort_Provintia' },
{ name: 'Jiufen', place: 'New Taipei', inscribed: 'Not inscribed', image: jiufen, imageCredit: 'CREDIT_jiufen', imagePage: 'PAGE_jiufen', detail: 'An old gold-mining town of steep lanes, teahouses and red lanterns.', wiki: 'https://en.wikipedia.org/wiki/Jiufen' },
] };
