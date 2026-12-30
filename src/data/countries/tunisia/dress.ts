import type { Dress } from '../../types';
import photo0 from './dress/jebba.jpg';
import photo1 from './dress/chechia.jpg';
import photo2 from './dress/burnous.jpg';

export const dress: Dress[] = [
  {
    name: 'Jebba',
    region: 'Tunis',
    detail: 'A loose outer tunic has an embroidered opening at the chest.',
    image: photo0,
    imageCredit: 'Noomen9, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:La_djebba.JPG',
  },
  {
    name: 'Chechia',
    region: 'Testour',
    detail: 'A soft felt cap is shaped by washing, fulling and brushing knitted wool.',
    image: photo1,
    imageCredit: 'Unknown author, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Chechia_testouriya.jpg',
  },
  {
    name: 'Burnous',
    region: 'Maghreb',
    detail:
      'A hooded wool cloak protects against the cold. The engraving shows an Algerian example of this regional garment.',
    image: photo2,
    imageCredit: 'Rozet, Claude-Antoine (1798-1858), Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Femme_et_homme_arabe,_avec_bournous..jpg',
  },
];
