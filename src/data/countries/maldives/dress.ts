import type { Dress } from '../../types';
import photo0 from './dress/feyli.jpg';
import photo1 from './dress/bridal-veil.jpg';
import photo2 from './dress/boduberu-attire.jpg';

export const dress: Dress[] = [
  {
    name: 'Feyli',
    region: 'Maldivian islands',
    detail: 'Contrasting stripes edge this dark wrap worn around the waist.',
    image: photo0,
    imageCredit: "Nattu from Male', Maldives, CC BY 2.0",
    imagePage: 'https://commons.wikimedia.org/wiki/File:Maldivian_style_-_Flickr_-_nattu.jpg',
  },
  {
    name: 'Bridal veil',
    region: 'Malé and other islands',
    detail: 'A decorated head covering matches the colour and embroidery of a wedding outfit.',
    image: photo1,
    imageCredit: "Aimee adil from Male', Maldives, CC BY-SA 2.0",
    imagePage: 'https://commons.wikimedia.org/wiki/File:Maldivian_bride.jpg',
  },
  {
    name: 'Boduberu attire',
    region: 'Performance groups',
    detail: 'Light shirts and patterned waist wraps allow drummers to move freely during a performance.',
    image: photo2,
    imageCredit: 'Abdulla Ameer, CC BY-SA 1.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Boduberu_performer.jpg',
  },
];
