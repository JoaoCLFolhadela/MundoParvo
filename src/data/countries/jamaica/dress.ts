import type { Dress } from '../../types';
import photo0 from './dress/quadrille-dress.jpg';
import photo1 from './dress/jonkonnu-costume.jpg';
import photo2 from './dress/knitted-tam.jpg';

export const dress: Dress[] = [
  {
    name: 'Quadrille dress',
    region: 'Island festivals',
    detail: 'Dancers lift a wide skirt to mark the figures of a set dance.',
    image: photo0,
    imageCredit: 'Mattnad, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Charles_Camilla_Jamaica_2008.jpg',
  },
  {
    name: 'Jonkonnu costume',
    region: 'Christmas celebrations',
    detail: 'Masqueraders use elaborate headpieces, masks and strips of coloured fabric.',
    image: photo1,
    imageCredit: 'WikiPedant, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:John_Canoe_Dancers_Jamaica_1975_Dec_ver06.jpg',
  },
  {
    name: 'Knitted tam',
    region: 'Rastafari communities',
    detail: 'A roomy cap can hold long locks and often carries red, gold and green bands.',
    image: photo2,
    imageCredit: 'Mattstone911, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Rastafarian_Man_In_Rasta_Cap.jpg',
  },
];
