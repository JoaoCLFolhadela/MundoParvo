import type { Dress } from '../../types';
import photo0 from './dress/puletasi.jpg';
import photo1 from '../micronesia/dress/lavalava.jpg';
import photo2 from './dress/ie-toga.jpg';

export const dress: Dress[] = [
  {
    name: 'Puletasi',
    region: 'Samoa',
    detail: 'A fitted blouse and long skirt form a formal outfit.',
    image: photo0,
    imageCredit: 'Amolioo, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Puletasi.jpg',
  },
  {
    name: 'Lavalava',
    region: 'Samoa',
    detail:
      'A rectangular cloth is wrapped around the waist. This photograph shows a Pacific island uniform with a wrap skirt.',
    image: photo1,
    imageCredit: 'Pfc. Vanessa M. American Horse, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:USMC-100414-M-4787A-004.jpg',
  },
  {
    name: 'ʻIe tōga',
    region: 'Samoa',
    detail: 'Finely woven mats are presented as gifts during important family ceremonies.',
    image: photo2,
    imageCredit: 'Sarah Kelemen, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Samoa_traditional_mat.jpg',
  },
];
