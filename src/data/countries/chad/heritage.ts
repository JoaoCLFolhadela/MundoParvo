import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import ounianga from './heritage/ounianga.jpg';
import ennedi from './heritage/ennedi.jpg';
import zakouma from './heritage/zakouma.jpg';
import ouara from './heritage/ouara.jpg';
import emikoussi from './heritage/emikoussi.jpg';
import lakeChad from './heritage/lake-chad.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 2,
  note: 'Chad has two World Heritage sites. The other cards are places on its waiting list or well-known landscapes.',
  source: { name: 'Wikipedia: List of World Heritage Sites in Chad', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Chad' },
  sites: [
    { name: 'Lakes of Ounianga', place: 'Ennedi', inscribed: '2012', image: ounianga, imageCredit: 'anmede, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Lake_Yoa_2018_01.jpg', detail: 'Eighteen linked lakes, salt and fresh, fed by groundwater in the heart of the Sahara.', wiki: 'https://en.wikipedia.org/wiki/Lakes_of_Ounianga' },
    { name: 'Ennedi Massif', place: 'Ennedi', inscribed: '2016', image: ennedi, imageCredit: 'Desertman, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:24_Kamele_ziehen_zur_Wasserstelle_im_Ennedi-Gebirge_im_Tschad.jpg', detail: 'Sandstone canyons, arches and one of the Sahara’s great collections of rock art.', wiki: 'https://en.wikipedia.org/wiki/Ennedi_Plateau' },
    { name: 'Zakouma National Park', place: 'Salamat', inscribed: 'Not inscribed', image: zakouma, imageCredit: 'inyathi, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Tiang_at_Rigueik,_Zakouma_National_Park,_Chad.jpg', detail: 'A refuge for elephants, giraffes, buffalo and lions, rescued from heavy poaching.', wiki: 'https://en.wikipedia.org/wiki/Zakouma_National_Park' },
    { name: 'Ruins of Ouara', place: 'Ouaddaï', inscribed: 'Not inscribed', image: ouara, imageCredit: 'Robertgrafl, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Ancienne_ville_d%27Ouara,_Ouadda%C3%AF,_Chad.jpg', detail: 'Brick remains of the old capital of the Wadai sultans.', wiki: 'https://en.wikipedia.org/wiki/Ouara' },
    { name: 'Emi Koussi', place: 'Tibesti', inscribed: 'Not inscribed', image: emikoussi, imageCredit: 'ISS Expedition 26 crew, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Emi_Koussi_Volcano,_Chad_From_ISS.JPG', detail: 'A vast, broad volcano crowned by two craters, one inside the other.', wiki: 'https://en.wikipedia.org/wiki/Emi_Koussi' },
    { name: 'Lake Chad', place: 'Lac', inscribed: 'Not inscribed', image: lakeChad, imageCredit: '', detail: 'A shallow inland lake of islands and reeds, far smaller than it once was.', wiki: 'https://en.wikipedia.org/wiki/Lake_Chad' },
  ],
};
