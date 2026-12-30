import type { Dress } from '../../types';
import photo0 from './dress/mokorotlo.jpg';
import photo1 from './dress/basotho-blanket.jpg';
import photo2 from './dress/initiation-dress.jpg';

export const dress: Dress[] = [
  {
    name: 'Mokorotlo',
    region: 'Lesotho',
    detail: 'A tall loop of woven fibre finishes the crown of the conical straw hat.',
    image: photo0,
    imageCredit: 'Vanellus Foto, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Mokorotlo.jpg',
  },
  {
    name: 'Basotho blanket',
    region: 'Highlands',
    detail: 'A heavy patterned blanket wraps around the shoulders and fastens at the front.',
    image: photo1,
    imageCredit: 'VirtualSteve, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Parade_of_Basotho_women.jpg',
  },
  {
    name: 'Initiation dress',
    region: 'Basotho communities',
    detail: 'Graduation from initiation school can be marked by a distinctive way of wrapping the body in a blanket.',
    image: photo2,
    imageCredit: 'Tefo Maphale, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Thee_Graduation_Day.jpg',
  },
];
