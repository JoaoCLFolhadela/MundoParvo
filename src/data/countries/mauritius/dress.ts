import type { Dress } from '../../types';
import photo0 from './dress/sega-skirt.jpg';
import photo1 from '../india/dress/sari.jpg';
import photo2 from './dress/kurta.jpg';

export const dress: Dress[] = [
  {
    name: 'Sega skirt',
    region: 'Coastal communities',
    detail: 'A wide skirt follows the dancer’s movements and is often paired with a short blouse.',
    image: photo0,
    imageCredit: 'Andy Carvin, CC BY-SA 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Sega.drumdancer.jpg',
  },
  {
    name: 'Sari',
    region: 'Indo-Mauritian communities',
    detail: 'A long cloth is pleated and draped over one shoulder. The photograph illustrates Indian draping styles.',
    image: photo1,
    imageCredit: 'Suyash.dwivedi, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Sari_on_mannequin_for_demo.jpg',
  },
  {
    name: 'Kurta',
    region: 'Indo-Mauritian communities',
    detail: 'A long tunic with side slits is worn over trousers, particularly at celebrations.',
    image: photo2,
    imageCredit: 'Purva4u ( talk ) ( Uploads ), CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Blue_khadi_kurta.jpg',
  },
];
