import type { Dress } from '../../types';
import photo0 from './dress/pano-de-pente.jpg';
import photo1 from '../senegal/dress/boubou.jpg';
import photo2 from '../nigeria/dress/gele.jpg';

export const dress: Dress[] = [
  {
    name: 'Pano de pente',
    region: 'Guinea-Bissau',
    detail: 'Narrow woven strips are sewn together into a patterned cloth.',
    image: photo0,
    imageCredit: 'Solange Mula Cá, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Panu_di_Pinti.jpg',
  },
  {
    name: 'Boubou',
    region: 'Guinea-Bissau',
    detail: 'A loose robe is worn on festive occasions. A West African example is shown.',
    image: photo1,
    imageCredit: 'White House photo by Eric Draper, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Mamadou_Tandja_2005.jpg',
  },
  {
    name: 'Headwrap',
    region: 'Guinea-Bissau',
    detail: 'A patterned cloth can be tied around the head.',
    image: photo2,
    imageCredit: 'Jamie Tubers, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:A_Nigerian_Yoruba_lady_in_a_Buba_and_Gele_headtie.jpg',
  },
];
