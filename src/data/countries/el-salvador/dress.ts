import type { Dress } from '../../types';
import photo0 from './dress/festival-dress.jpg';
import photo1 from './dress/izalco-clothing.jpg';
import photo2 from './dress/guayabera.jpg';

export const dress: Dress[] = [
  {
    name: 'Festival dress',
    region: 'Folk dance',
    detail: 'A dancer spreads a long, bright skirt to accent the steps of the dance.',
    image: photo0,
    imageCredit: 'Albolara, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Colorido_Nacional.jpg',
  },
  {
    name: 'Izalco clothing',
    region: 'Sonsonate',
    detail: 'An archival family portrait records everyday clothing in an Indigenous community in western El Salvador.',
    image: photo1,
    imageCredit: 'Carl V. Hartman, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Familia_de_indigenas_%22Izalcos%22_en_Sonsonate.jpg',
  },
  {
    name: 'Guayabera',
    region: 'Formal wear',
    detail: 'Vertical tucks and pockets distinguish this light shirt. The examples pictured are Mexican.',
    image: photo2,
    imageCredit: 'Maurice Marcellin~commo (attributed), CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Guayaberas.jpg',
  },
];
