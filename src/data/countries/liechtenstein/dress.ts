import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import bodice from './dress/bodice.jpg';
import bonnet from './dress/bonnet.jpg';
import set from './dress/set.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;
const PARADE = 'The_Princely_Liechtenstein_Tattoo_Parade_in_Schaan_2015_-_';

export const dress: Dress[] = [
  { name: 'Laced bodice and white sleeves', region: 'Schaan', image: bodice, imageCredit: 'Shesmax, CC BY-SA 4.0', imagePage: commons(`${PARADE}031.jpg`), detail: 'A red or dark embroidered bodice laced over a white blouse with puffed sleeves.' },
  { name: 'Wheel bonnet', region: 'Schaan', image: bonnet, imageCredit: 'Shesmax, CC BY-SA 4.0', imagePage: commons(`${PARADE}035.jpg`), detail: 'The striking black headdress stands up behind the head like a wheel or halo.' },
  { name: 'Men’s and women’s outfits', region: 'Museum display', image: set, imageCredit: 'Pauloleong2002, CC BY-SA 4.0', imagePage: commons('National_costumes_of_Liechtenstein.jpg'), detail: 'Costumes on show at the Communications Museum in Macau: a dark blue jacket with red waistcoat for men and red-skirted dresses for women.' },
];
