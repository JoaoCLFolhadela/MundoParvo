import type { Dress } from '../../types';
import photo0 from './dress/titi.jpg';
import photo1 from './dress/traditional-dance-dress.jpg';
import photo2 from './dress/dance-adornments.jpg';

export const dress: Dress[] = [
  {
    name: 'Titi',
    region: 'Tuvalu',
    detail: 'Fringed skirts are worn for traditional dances.',
    image: photo0,
    imageCredit: 'Avenue, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Dancer,_Tuvalu_stage,_2011_Pasifika_festival.jpg',
  },
  {
    name: 'Traditional dance dress',
    region: 'Tuvalu',
    detail: 'Dancers wear colourful garments and woven adornments.',
    image: photo1,
    imageCredit: 'Alfred Thomas Agate, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Tuvalu_costume.jpg',
  },
  {
    name: 'Dance adornments',
    region: 'Tuvalu',
    detail: 'Performers wear head ornaments and fringed skirts at community festivals.',
    image: photo2,
    imageCredit: 'Adana Dobranis, CC BY 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Tuvalu_performer,_Pasifika_Festival._(PASF-D-2015-087).jpg',
  },
];
