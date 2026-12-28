import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import ounianga from './heritage/ounianga.jpg';
import ennedi from './heritage/ennedi.jpg';
import zakouma from './heritage/zakouma.jpg';
import ouara from './heritage/ouara.jpg';
import emikoussi from './heritage/emikoussi.jpg';
import lakechad from './heritage/lakechad.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 2,
  note: 'Chad has two World Heritage sites. The other cards are places on its waiting list or well-known landscapes.',
  source: { name: 'Wikipedia: List of World Heritage Sites in Chad', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Chad' },
  sites: [
    { name: 'Lakes of Ounianga', place: 'Ennedi', inscribed: '2012', image: ounianga, imageCredit: 'CREDIT_Ounianga', imagePage: 'PAGE_Ounianga', detail: 'Eighteen linked lakes, salt and fresh, fed by groundwater in the heart of the Sahara.', wiki: 'https://en.wikipedia.org/wiki/Lakes_of_Ounianga' },
    { name: 'Ennedi Massif', place: 'Ennedi', inscribed: '2016', image: ennedi, imageCredit: 'CREDIT_Ennedi', imagePage: 'PAGE_Ennedi', detail: 'Sandstone canyons, arches and one of the Sahara’s great collections of rock art.', wiki: 'https://en.wikipedia.org/wiki/Ennedi_Plateau' },
    { name: 'Zakouma National Park', place: 'Salamat', inscribed: 'Not inscribed', image: zakouma, imageCredit: 'CREDIT_Zakouma', imagePage: 'PAGE_Zakouma', detail: 'A refuge for elephants, giraffes, buffalo and lions, rescued from heavy poaching.', wiki: 'https://en.wikipedia.org/wiki/Zakouma_National_Park' },
    { name: 'Ruins of Ouara', place: 'Ouaddaï', inscribed: 'Not inscribed', image: ouara, imageCredit: 'CREDIT_Ouara', imagePage: 'PAGE_Ouara', detail: 'Brick remains of the old capital of the Wadai sultans.', wiki: 'https://en.wikipedia.org/wiki/Ouara' },
    { name: 'Emi Koussi', place: 'Tibesti', inscribed: 'Not inscribed', image: emikoussi, imageCredit: 'CREDIT_EmiKoussi', imagePage: 'PAGE_EmiKoussi', detail: 'A vast, broad volcano crowned by two craters, one inside the other.', wiki: 'https://en.wikipedia.org/wiki/Emi_Koussi' },
    { name: 'Lake Chad', place: 'Lac', inscribed: 'Not inscribed', image: lakechad, imageCredit: 'CREDIT_LakeChad', imagePage: 'PAGE_LakeChad', detail: 'A shallow inland lake of islands and reeds, far smaller than it once was.', wiki: 'https://en.wikipedia.org/wiki/Lake_Chad' },
  ],
};
