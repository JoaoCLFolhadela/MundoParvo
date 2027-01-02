import type { Dress } from '../../types';
import photo0 from './dress/kalaallisuut.jpg';
import photo1 from './dress/kamiks.jpg';
import photo2 from './dress/anorak.jpg';

export const dress: Dress[] = [
  {
    name: 'Kalaallisuut',
    region: 'Greenland',
    detail: 'The women’s national costume may feature a broad multicoloured beaded collar.',
    image: photo0,
    imageCredit: 'Francesco Bini, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Groenlandia,_costume_tradizionale_femminile.jpg',
  },
  {
    name: 'Kamiks',
    region: 'Greenland',
    detail: 'Decorated sealskin boots form part of the national costume.',
    image: photo1,
    imageCredit: 'Karlbrix, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Women%27s_boots_for_the_national_costume_of_Greenland.jpg',
  },
  {
    name: 'Anorak',
    region: 'Greenland',
    detail: 'A hooded outer garment protects against cold weather. The photo shows a modern parka.',
    image: photo2,
    imageCredit: 'Adenosine Triphosphate, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:The_North_Face_Arctic_Swirl_Down_Parka.jpg',
  },
];
