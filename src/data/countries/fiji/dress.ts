import type { Dress } from '../../types';
import photo0 from './dress/sulu-vakataga.jpg';
import photo1 from './dress/masi.jpg';
import photo2 from './dress/meke-costume.jpg';

export const dress: Dress[] = [
  {
    name: 'Sulu vakataga',
    region: 'Formal wear',
    detail: 'A tailored wrap with pockets can be worn with a jacket. The palace guard wears a uniform variant.',
    image: photo0,
    imageCredit: 'Jared Wiltshire, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Fiji_palace_guard.jpg',
  },
  {
    name: 'Masi',
    region: 'Ceremonial dress',
    detail: 'Decorated barkcloth is wrapped around the body for important occasions.',
    image: photo1,
    imageCredit: 'Wmpearl, CC0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Fijian_royal_tapa_cloth,_19th_century,_Neiman_Marcus_Collection.JPG',
  },
  {
    name: 'Meke costume',
    region: 'Village celebrations',
    detail: 'This historic postcard shows a group in performance dress for a meke.',
    image: photo2,
    imageCredit: 'Unknown author, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Fiji._%22%22Meke-Meke%22%22_(National_Dance)_(NBY_441324).jpg',
  },
];
