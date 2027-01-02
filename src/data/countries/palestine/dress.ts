import type { Dress } from '../../types';
import photo0 from './dress/palestinian-thobe.jpg';
import photo1 from './dress/keffiyeh.jpg';
import photo2 from './dress/embroidered-dress.jpg';

export const dress: Dress[] = [
  {
    name: 'Palestinian thobe',
    region: 'Palestine',
    detail: 'A long dress is decorated with distinctive regional embroidery.',
    image: photo0,
    imageCredit: 'The Metropolitan Museum of Art, CC0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Ramallah_Dress_(Palestinian_Thobe).jpg',
  },
  {
    name: 'Keffiyeh',
    region: 'Palestine',
    detail: 'A patterned square scarf is worn as a head covering.',
    image: photo1,
    imageCredit: 'Abaddon1337, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Palestinian_Kufiyah.jpg',
  },
  {
    name: 'Embroidered dress',
    region: 'Palestine',
    detail: 'Cross-stitch motifs decorate traditional garments.',
    image: photo2,
    imageCredit: "Ma'moun Othman, CC BY-SA 4.0",
    imagePage: 'https://commons.wikimedia.org/wiki/File:Embroidery_from_Beersheba_Dress_(Palestinian_Thobe)_(2).jpg',
  },
];
