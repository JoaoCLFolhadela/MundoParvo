import type { Dress } from '../../types';
import photo0 from './dress/jaki-ed.jpg';
import photo1 from '../micronesia/dress/lavalava.jpg';
import photo2 from '../micronesia/dress/flower-adornment.jpg';

export const dress: Dress[] = [
  {
    name: 'Jaki-ed',
    region: 'Marshall Islands',
    detail: 'Intricate woven mats are worn as clothing and presented on special occasions.',
    image: photo0,
    imageCredit: 'Hiart, CC0',
    imagePage:
      'https://commons.wikimedia.org/wiki/File:Woman%27s_skirt_from_the_Marshall_Islands,_Honolulu_Museum_of_Art.jpg',
  },
  {
    name: 'Wrap skirt',
    region: 'Marshall Islands',
    detail:
      'A cloth is wrapped and tied around the waist. This photograph shows a Pacific island uniform with a wrap skirt.',
    image: photo1,
    imageCredit: 'Pfc. Vanessa M. American Horse, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:USMC-100414-M-4787A-004.jpg',
  },
  {
    name: 'Flower garland',
    region: 'Marshall Islands',
    detail: 'Local flowers are woven into festive head adornments. The photograph illustrates a floral lei.',
    image: photo2,
    imageCredit: 'Amy Lenzo, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Flower_lei.jpg',
  },
];
