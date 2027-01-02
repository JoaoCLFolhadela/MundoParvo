import type { Dress } from '../../types';
import photo0 from './dress/telpek.jpg';
import photo1 from './dress/traditional-dress.jpg';
import photo2 from './dress/embroidered-robe.jpg';

export const dress: Dress[] = [
  {
    name: 'Telpek',
    region: 'Turkmenistan',
    detail: 'A large sheepskin hat is worn by Turkmen men.',
    image: photo0,
    imageCredit: 'Gulzar Nurlyyeva, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Turkmen_headdress(Telpek).jpg',
  },
  {
    name: 'Traditional dress',
    region: 'Turkmenistan',
    detail: 'Long dresses are decorated with elaborate embroidery.',
    image: photo1,
    imageCredit: 'Moein Motlagh, CC BY 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Turkmen_women.jpg',
  },
  {
    name: 'Embroidered robe',
    region: 'Turkmenistan',
    detail: 'Decorative stitching embellishes the edges of traditional garments.',
    image: photo2,
    imageCredit: 'Gulzar Nurlyyeva, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Traditional_turkmen_women_clothes.jpg',
  },
];
