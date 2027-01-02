import type { Dress } from '../../types';
import photo0 from './dress/yemenite-jewish-clothing.jpg';
import photo1 from './dress/kippah.jpg';
import photo2 from './dress/tallit.jpg';

export const dress: Dress[] = [
  {
    name: 'Yemenite Jewish clothing',
    region: 'Israel',
    detail: 'Traditional Yemenite Jewish dress includes distinctive embroidered garments and jewellery.',
    image: photo0,
    imageCredit: 'Yiḥye Ḥaybi, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Typical_Yemeni_Jewish_dress.jpg',
  },
  {
    name: 'Kippah',
    region: 'Israel',
    detail: 'A small head covering is worn by many Jewish men.',
    image: photo1,
    imageCredit: 'galit hadari, CC BY 2.5',
    imagePage: 'https://commons.wikimedia.org/wiki/File:PikiWiki_Israel_38772_Vacation_Experience.JPG',
  },
  {
    name: 'Tallit',
    region: 'Israel',
    detail: 'A fringed prayer shawl is worn during prayer.',
    image: photo2,
    imageCredit: 'US gov, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Tallit.png',
  },
];
