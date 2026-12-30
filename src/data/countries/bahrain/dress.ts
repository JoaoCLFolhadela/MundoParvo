import type { Dress } from '../../types';
import photo0 from './dress/thobe.jpg';
import photo1 from './dress/bisht.jpg';
import photo2 from './dress/abaya.jpg';

export const dress: Dress[] = [
  {
    name: 'Thobe',
    region: 'Gulf region',
    detail: 'An ankle-length garment, often white, is worn with a headcloth. This example comes from Oman.',
    image: photo0,
    imageCredit: 'Mary Paulose from Muscat, Oman, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Dishdasha.jpg',
  },
  {
    name: 'Bisht',
    region: 'Formal occasions',
    detail:
      'A flowing cloak edged with braid is worn over the thobe. The historical portrait illustrates the wider Gulf tradition.',
    image: photo1,
    imageCredit: 'Unidentified photographer, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:His_Highness_Sheikh_Chassib.jpg',
  },
  {
    name: 'Abaya',
    region: 'Across Bahrain',
    detail: 'A loose outer garment can be plain or embroidered along the opening and sleeves.',
    image: photo2,
    imageCredit: 'Hijabis4ever, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Islamic_Clothing_Abaya.jpg',
  },
];
