import type { Dress } from '../../types';
import photo0 from './dress/imvutano.jpg';
import photo1 from './dress/imbega.jpg';
import photo2 from './dress/drummers-ceremonial-dress.jpg';

export const dress: Dress[] = [
  {
    name: 'Imvutano',
    region: 'Burundian women',
    detail: 'A long skirt, fitted top and one-shouldered sash form a ceremonial outfit.',
    image: photo0,
    imageCredit: 'Ntare David, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Imvutano_au_Burundi.jpg',
  },
  {
    name: 'Imbega',
    region: 'Burundi',
    detail: 'Men wear a draped cloth over one shoulder on formal occasions such as the marriage ceremony shown here.',
    image: photo1,
    imageCredit: 'Ntare David, CC0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Les_habits_qu%27on_pendant_la_dot_Au_Burundi.jpg',
  },
  {
    name: 'Drummers’ ceremonial dress',
    region: 'Burundi',
    detail: 'Royal drum performers wear coordinated cloth in the national colours.',
    image: photo2,
    imageCredit: 'Jordan jetski, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Les_tambours_du_burundi.jpg',
  },
];
