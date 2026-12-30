import type { Dress } from '../../types';
import photo0 from './dress/garifuna-festival-dress.jpg';
import photo1 from '../guatemala/dress/huipil.jpg';
import photo2 from './dress/mennonite-plain-dress.jpg';

export const dress: Dress[] = [
  {
    name: 'Garifuna festival dress',
    region: 'Dangriga',
    detail: 'Full skirts swing with the rhythm of drums and are often paired with a headwrap.',
    image: photo0,
    imageCredit: 'Rick Goldman, CC BY-SA 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Garifuna_dancers_in_Dangriga,_Belize.jpg',
  },
  {
    name: 'Huipil',
    region: 'Maya communities',
    detail: 'The woven blouse takes different forms across the Maya region. This museum example comes from Guatemala.',
    image: photo1,
    imageCredit: 'Daderot, CC0',
    imagePage:
      'https://commons.wikimedia.org/wiki/File:Huipil,_skirt,_belt_(c.1950),_shawl,_Ixil_Maya,_Nebaj,_mid_to_late_20th_century,_cotton_-_Textile_Museum_of_Canada_-_DSC01351.JPG',
  },
  {
    name: 'Mennonite plain dress',
    region: 'New River',
    detail:
      'Some Mennonite communities favour broad hats, plain shirts and long dresses. The photograph shows a group travelling by boat.',
    image: photo2,
    imageCredit: 'Ibeefus, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Mennonites_on_New_River,_Belize.jpg',
  },
];
