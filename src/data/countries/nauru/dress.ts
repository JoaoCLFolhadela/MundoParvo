import type { Dress } from '../../types';
import photo0 from './dress/grass-skirt.jpg';
import photo1 from '../micronesia/dress/lavalava.jpg';
import photo2 from '../micronesia/dress/flower-adornment.jpg';

export const dress: Dress[] = [
  {
    name: 'Grass skirt',
    region: 'Nauru',
    detail: 'Plant-fibre skirts are worn in traditional dances.',
    image: photo0,
    imageCredit: 'TJ McMahon (1864-1933), Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:2women_Nauru_(1917).jpg',
  },
  {
    name: 'Lavalava',
    region: 'Nauru',
    detail:
      'A colourful wrap is worn around the waist. This photograph shows a Pacific island uniform with a wrap skirt.',
    image: photo1,
    imageCredit: 'Pfc. Vanessa M. American Horse, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:USMC-100414-M-4787A-004.jpg',
  },
  {
    name: 'Flower garland',
    region: 'Nauru',
    detail: 'Flower garlands are worn at celebrations. The photograph illustrates a floral lei.',
    image: photo2,
    imageCredit: 'Amy Lenzo, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Flower_lei.jpg',
  },
];
