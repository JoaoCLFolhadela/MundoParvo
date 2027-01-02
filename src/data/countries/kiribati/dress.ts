import type { Dress } from '../../types';
import photo0 from './dress/dancing-skirt.jpg';
import photo1 from '../micronesia/dress/flower-adornment.jpg';
import photo2 from '../micronesia/dress/lavalava.jpg';

export const dress: Dress[] = [
  {
    name: 'Dancing skirt',
    region: 'Kiribati',
    detail: 'Dancers wear fringed skirts made with local plant fibres.',
    image: photo0,
    imageCredit: 'Nomis Elaws, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:I-Kiribati_dancer.jpg',
  },
  {
    name: 'Flower crown',
    region: 'Kiribati',
    detail: 'Flowers and leaves can form a ceremonial head garland. The photograph illustrates a floral lei.',
    image: photo1,
    imageCredit: 'Amy Lenzo, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Flower_lei.jpg',
  },
  {
    name: 'Wrap skirt',
    region: 'Kiribati',
    detail:
      'A patterned cloth is wrapped around the waist. This photograph shows a Pacific island uniform with a wrap skirt.',
    image: photo2,
    imageCredit: 'Pfc. Vanessa M. American Horse, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:USMC-100414-M-4787A-004.jpg',
  },
];
