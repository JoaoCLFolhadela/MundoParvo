import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import parade from './dress/parade.jpg';
import bodice from './dress/bodice.jpg';
import apron from './dress/apron.jpg';
import bonnet from './dress/bonnet.jpg';
import set from './dress/set.jpg';
import historic from './dress/historic.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;
const PARADE = 'The_Princely_Liechtenstein_Tattoo_Parade_in_Schaan_2015_-_';

export const dress: Dress[] = [
  { name: 'Costume societies on parade', region: 'Schaan', image: parade, imageCredit: 'Shesmax, CC BY-SA 4.0', imagePage: commons(`${PARADE}030.jpg`), detail: 'Costume societies keep the dress alive and walk together at festivals: white blouses, dark full skirts and aprons.' },
  { name: 'Laced bodice and white sleeves', region: 'Schaan', image: bodice, imageCredit: 'Shesmax, CC BY-SA 4.0', imagePage: commons(`${PARADE}031.jpg`), detail: 'A red or dark embroidered bodice laced over a white blouse with puffed sleeves.' },
  { name: 'Skirt and apron', region: 'Schaan', image: apron, imageCredit: 'Shesmax, CC BY-SA 4.0', imagePage: commons(`${PARADE}038.jpg`), detail: 'A long skirt with a coloured apron, white stockings and buckled shoes, with a small bag on the arm.' },
  { name: 'Wheel bonnet', region: 'Schaan', image: bonnet, imageCredit: 'Shesmax, CC BY-SA 4.0', imagePage: commons(`${PARADE}035.jpg`), detail: 'The striking black headdress stands up behind the head like a wheel or halo.' },
  { name: 'Men’s and women’s outfits', region: 'Museum display', image: set, imageCredit: 'Pauloleong2002, CC BY-SA 4.0', imagePage: commons('National_costumes_of_Liechtenstein.jpg'), detail: 'Costumes on show at the Communications Museum in Macau: a dark blue jacket with red waistcoat for men and red-skirted dresses for women.' },
  { name: 'Costume in an old photograph', region: 'Rhine valley', image: historic, imageCredit: 'Adolf Buck, public domain', imagePage: commons('Adolf_Buck_Liechtenstein_Gasthof_Dux.jpg'), detail: 'Two women in costume in front of an inn, photographed by Adolf Buck.' },
];
