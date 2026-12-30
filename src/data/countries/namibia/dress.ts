import type { Dress } from '../../types';
import photo0 from './dress/herero-dress.jpg';
import photo1 from './dress/himba-dress.jpg';
import photo2 from './dress/kitenge.jpg';

export const dress: Dress[] = [
  {
    name: 'Herero dress',
    region: 'Central Namibia',
    detail: 'A long full skirt and a horn-shaped headpiece recall the importance of cattle.',
    image: photo0,
    imageCredit: 'Thomas Schoch, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Herero_Woman_Namibia(1).jpg',
  },
  {
    name: 'Himba dress',
    region: 'Kunene',
    detail: 'Hide garments, braids and jewellery accompany the use of red ochre paste.',
    image: photo1,
    imageCredit: 'Hans Stieglitz, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Himba-Hirten.jpg',
  },
  {
    name: 'Kitenge',
    region: 'Zambezi Region',
    detail: 'Printed cotton wraps carry bright repeating designs.',
    image: photo2,
    imageCredit: 'Martin Hipangwa, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Elder_women_from_Zambezi_wearing_kitenges.jpg',
  },
];
