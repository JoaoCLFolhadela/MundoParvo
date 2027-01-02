import type { Dress } from '../../types';
import photo0 from './dress/grass-skirt.jpg';
import photo1 from '../micronesia/dress/flower-adornment.jpg';
import photo2 from './dress/traditional-dance-attire.jpg';

export const dress: Dress[] = [
  {
    name: 'Grass skirt',
    region: 'Palau',
    detail: 'Plant-fibre skirts are worn by traditional dancers.',
    image: photo0,
    imageCredit: 'Wang Yu Ching / Office of the President (中華民國總統府), CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Dance_show_in_Palau_2019-03-23.jpg',
  },
  {
    name: 'Flower garland',
    region: 'Palau',
    detail: 'Flowers may be woven into a ceremonial headpiece. The photograph illustrates a floral lei.',
    image: photo1,
    imageCredit: 'Amy Lenzo, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Flower_lei.jpg',
  },
  {
    name: 'Traditional dance attire',
    region: 'Palau',
    detail: 'Dancers wear decorative accessories and woven garments.',
    image: photo2,
    imageCredit: 'TTPI(Trust Territory of the Pacific Islands) Headquarters, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Palauan_women_by_former_K-B_Bridge.jpg',
  },
];
