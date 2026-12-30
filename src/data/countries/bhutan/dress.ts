import type { Dress } from '../../types';
import photo0 from './dress/gho.jpg';
import photo1 from './dress/kira.jpg';
import photo2 from './dress/kabney.jpg';

export const dress: Dress[] = [
  {
    name: 'Gho',
    region: 'Across Bhutan',
    detail: 'A belt gathers the robe at the waist to form a large pocket above the knee.',
    image: photo0,
    imageCredit: 'Keith Mason, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Boys_in_Bhutan_national_dress.jpg',
  },
  {
    name: 'Kira',
    region: 'Across Bhutan',
    detail: 'A woven cloth forms a long dress worn with a short jacket.',
    image: photo1,
    imageCredit: 'Christopher J. Fynn, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Bhutanese_Girls_in_National_Dress.jpg',
  },
  {
    name: 'Kabney',
    region: 'Formal occasions',
    detail: 'A scarf worn over the gho uses colour to indicate the wearer’s office.',
    image: photo2,
    imageCredit: 'Royal Family of Bhutan, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:King_Jigme_Khesar_Namgyel_Wangchuck_(edit).jpg',
  },
];
