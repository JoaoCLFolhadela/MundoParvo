import type { Dress } from '../../types';
import photo0 from './dress/dirac.jpg';
import photo1 from './dress/macawiis.jpg';
import photo2 from './dress/afar-wrapped-dress.jpg';

export const dress: Dress[] = [
  {
    name: 'Dirac',
    region: 'Djibouti',
    detail: 'A light, flowing dress is worn over a slip for celebrations. The photograph shows a regional Somali wedding.',
    image: photo0,
    imageCredit: 'Farah Omar, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Somali_Wedding.jpg',
  },
  {
    name: 'Macawiis',
    region: 'Somali communities',
    detail: 'A patterned cloth is wrapped around the waist and worn with a shirt.',
    image: photo1,
    imageCredit: 'Ismail4all, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Nin_Soomaali_macawiis.jpg',
  },
  {
    name: 'Afar wrapped dress',
    region: 'Djibouti',
    detail: 'Colourful cloth is wrapped around the body for everyday or festive wear.',
    image: photo2,
    imageCredit: 'Middayexpress, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:An_Afar_nomad.jpg',
  },
];
