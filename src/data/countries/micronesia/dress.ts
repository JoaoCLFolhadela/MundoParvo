import type { Dress } from '../../types';
import photo0 from './dress/lavalava.jpg';
import photo1 from './dress/fibre-dance-skirt.jpg';
import photo2 from './dress/flower-adornment.jpg';

export const dress: Dress[] = [
  {
    name: 'Lavalava',
    region: 'Micronesia',
    detail:
      'A colourful wrap is tied around the waist. This photograph shows a Pacific island uniform with a wrap skirt.',
    image: photo0,
    imageCredit: 'Pfc. Vanessa M. American Horse, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:USMC-100414-M-4787A-004.jpg',
  },
  {
    name: 'Fibre dance skirt',
    region: 'Chuuk',
    detail: 'Long fibres move with the steps of the dancers at this cultural celebration in Micronesia.',
    image: photo1,
    imageCredit: 'Dana Lee Ling, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Founding_day_2005_-_FSM_Grass_Skirts_Dance.jpg',
  },
  {
    name: 'Flower adornment',
    region: 'Micronesia',
    detail: 'Flowers may be worn in the hair at celebrations. The photograph illustrates a floral lei.',
    image: photo2,
    imageCredit: 'Amy Lenzo, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Flower_lei.jpg',
  },
];
