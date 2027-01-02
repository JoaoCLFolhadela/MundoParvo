import type { Dress } from '../../types';
import photo0 from './dress/dance-attire.jpg';
import photo1 from '../senegal/dress/boubou.jpg';
import photo2 from '../central-african-republic/dress/headwrap.jpg';

export const dress: Dress[] = [
  {
    name: 'Dance attire',
    region: 'Equatorial Guinea',
    detail: 'Performers wear matching costumes for a traditional dance in Equatorial Guinea.',
    image: photo0,
    imageCredit: 'Virgilio Brice, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Danza_tradicional_de_Guinea_Ecuatorial.jpg',
  },
  {
    name: 'Formal robe',
    region: 'Equatorial Guinea',
    detail: 'A loose robe is worn for special occasions in the region. A West African example is shown.',
    image: photo1,
    imageCredit: 'White House photo by Eric Draper, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Mamadou_Tandja_2005.jpg',
  },
  {
    name: 'Headwrap',
    region: 'Equatorial Guinea',
    detail: 'Printed fabric can be tied to complement a dress. The image shows a regional example.',
    image: photo2,
    imageCredit: 'Dili Osuhor ( Teemages ), CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Colors_of_africa.jpg',
  },
];
