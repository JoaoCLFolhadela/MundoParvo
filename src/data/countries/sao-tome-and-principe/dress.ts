import type { Dress } from '../../types';
import photo0 from '../dr-congo/dress/pagne.jpg';
import photo1 from '../central-african-republic/dress/headwrap.jpg';
import photo2 from './dress/tchiloli-costume.jpg';

export const dress: Dress[] = [
  {
    name: 'Pano',
    region: 'São Tomé and Príncipe',
    detail:
      'Printed cloth can be wrapped into a skirt for cultural events. The photo shows a regional example from the Congo basin.',
    image: photo0,
    imageCredit: 'Josué kanda batakila, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Deux_magnifiques_congolaises_%C3%A0_Kinshasa.jpg',
  },
  {
    name: 'Headwrap',
    region: 'São Tomé and Príncipe',
    detail: 'A folded cloth is worn around the head. The image shows a regional example.',
    image: photo1,
    imageCredit: 'Dili Osuhor ( Teemages ), CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Colors_of_africa.jpg',
  },
  {
    name: 'Tchiloli costume',
    region: 'Central Africa',
    detail: 'Performers wear elaborate costumes to enact a court drama with roots in Portuguese theatre.',
    image: photo2,
    imageCredit: 'Ji-Elle, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Tchiloli_%C3%A0_S%C3%A3o_Tom%C3%A9_(48).jpg',
  },
];
