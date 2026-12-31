import type { Dress } from '../../types';
import photo0 from './dress/wedding-dress.jpg';
import photo1 from './dress/regimental-attire.jpg';
import photo2 from './dress/incwala-regalia.jpg';

export const dress: Dress[] = [
  {
    name: 'Wedding dress',
    region: 'Eswatini',
    detail: 'Groups of wedding guests wear coordinated traditional wraps to accompany the bridal party.',
    image: photo0,
    imageCredit: 'Anthonybutz, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Traditional_Swazi_Wedding_Procession.jpg',
  },
  {
    name: 'Regimental attire',
    region: 'Eswatini',
    detail: 'Swazi regiments assemble in coordinated traditional dress for national ceremonies.',
    image: photo1,
    imageCredit: 'Delimavs, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Swazi_regiments.jpg',
  },
  {
    name: 'Incwala regalia',
    region: 'Royal residences',
    detail: 'Participants carry shields and wear ceremonial regalia at the annual kingship ceremony.',
    image: photo2,
    imageCredit: 'Swaziland Tourism, CC0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Swazi_Warriors.jpg',
  },
];
