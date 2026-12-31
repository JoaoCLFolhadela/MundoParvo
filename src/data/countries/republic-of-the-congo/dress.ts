import type { Dress } from '../../types';
import photo0 from './dress/sapeur-dress.jpg';
import photo1 from './dress/kongo-court-attire.jpg';
import photo2 from '../dr-congo/dress/pagne.jpg';

export const dress: Dress[] = [
  {
    name: 'Sapeur dress',
    region: 'Brazzaville',
    detail:
      'Sapeurs coordinate suits, hats and accessories. The photograph shows a participant in a documentary about the city.',
    image: photo0,
    imageCredit: 'Enric Bach, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Flickr_-_enric_bach_-_Entrevista_a_Mangrokoto_Bayaya.jpg',
  },
  {
    name: 'Kongo court attire',
    region: 'Lower Congo region',
    detail: 'A historical illustration shows wrapped cloth and insignia worn by a chief and his attendants.',
    image: photo1,
    imageCredit: 'After a photo by R. P. Kraft, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Congo_Chief_with_servants.jpg',
  },
  {
    name: 'Pagne',
    region: 'Congo River cities',
    detail:
      'Printed fabric can be tied as a wrap or tailored into a fitted dress. The regional example is from across the Congo River.',
    image: photo2,
    imageCredit: 'Josué kanda batakila, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Deux_magnifiques_congolaises_%C3%A0_Kinshasa.jpg',
  },
];
