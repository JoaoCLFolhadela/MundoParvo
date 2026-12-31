import type { Dress } from '../../types';
import photo0 from './dress/daraa.jpg';
import photo1 from './dress/melhfa.jpg';
import photo2 from './dress/head-wrap.jpg';

export const dress: Dress[] = [
  {
    name: 'Daraa',
    region: 'Mauritania',
    detail: 'A voluminous robe with wide sleeves is often worn over a tunic and trousers.',
    image: photo0,
    imageCredit: 'Ji-Elle, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Chinguetti-Guide.JPG',
  },
  {
    name: 'Melhfa',
    region: 'Moorish women',
    detail: 'A long length of fabric wraps around the body and over the head.',
    image: photo1,
    imageCredit: 'Camelia Khadraoui, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Des_femmes_sahraouies_v%C3%AAtues_de_melhfa_color%C3%A9es.jpg',
  },
  {
    name: 'Head wrap',
    region: 'Adrar',
    detail: 'A long strip of cloth is wound around the head and can be drawn across the face in blowing sand.',
    image: photo2,
    imageCredit: 'Ji-Elle, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Adrar-Mother%26daughter.JPG',
  },
];
