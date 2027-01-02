import type { Dress } from '../../types';
import photo0 from './dress/pagne.jpg';
import photo1 from '../senegal/dress/boubou.jpg';
import photo2 from './dress/headwrap.jpg';

export const dress: Dress[] = [
  {
    name: 'Pagne',
    region: 'Central African Republic',
    detail: 'Printed cloth is wrapped around the body as a skirt or dress.',
    image: photo0,
    imageCredit: 'hdptcar, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Group_of_Peul_women_in_Paoua.jpg',
  },
  {
    name: 'Boubou',
    region: 'Central Africa',
    detail: 'A loose robe is worn for formal occasions. A West African example is shown.',
    image: photo1,
    imageCredit: 'White House photo by Eric Draper, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Mamadou_Tandja_2005.jpg',
  },
  {
    name: 'Headwrap',
    region: 'Central Africa',
    detail: 'Printed cloth can be folded and tied around the head. The image shows a regional example.',
    image: photo2,
    imageCredit: 'Dili Osuhor ( Teemages ), CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Colors_of_africa.jpg',
  },
];
