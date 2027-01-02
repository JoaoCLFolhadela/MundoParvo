import type { Dress } from '../../types';
import photo0 from './dress/taovala.jpg';
import photo1 from './dress/ngatu.jpg';
import photo2 from './dress/traditional-dress.jpg';

export const dress: Dress[] = [
  {
    name: 'Taʻovala',
    region: 'Tonga',
    detail: 'A woven mat is wrapped around the waist over formal clothing.',
    image: photo0,
    imageCredit: 'Carlyashaffer, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Tongan_church_missionaries_wearing_traditional_ta%27ovala.jpg',
  },
  {
    name: 'Ngatu',
    region: 'Tonga',
    detail:
      'Decorated barkcloth is used on important ceremonial occasions. The image shows a Fijian example of barkcloth.',
    image: photo1,
    imageCredit: 'Los Angeles County Museum of Art, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Wedding_Tapa_(Gatu_Vakaviti)_LACMA_M.2010.160.jpg',
  },
  {
    name: 'Traditional dress',
    region: 'Tonga',
    detail: 'A long wrap skirt is worn with formal clothing.',
    image: photo2,
    imageCredit: 'Smita Biswas, CC BY 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Tongan_Lakalaka_dance,_ASB_Polyfest._(POLY-D-2015-091).jpg',
  },
];
