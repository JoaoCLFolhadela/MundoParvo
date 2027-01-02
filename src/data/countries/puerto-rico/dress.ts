import type { Dress } from '../../types';
import photo0 from './dress/jibaro-clothing.jpg';
import photo1 from './dress/folkloric-dance-dress.jpg';
import photo2 from './dress/pava.jpg';

export const dress: Dress[] = [
  {
    name: 'Jíbaro clothing',
    region: 'Puerto Rico',
    detail:
      'A straw hat and light clothing evoke the rural jíbaro tradition. The photograph shows the Jíbaro monument.',
    image: photo0,
    imageCredit: 'CaravaggioFan, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Jibaro_Monument.jpg',
  },
  {
    name: 'Folkloric dance dress',
    region: 'Puerto Rico',
    detail: 'Dancers wear full skirts and colourful accents.',
    image: photo1,
    imageCredit: 'TechyLibrarian, CC BY 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Bomba_Dancer_and_Drummers.jpg',
  },
  {
    name: 'Pava',
    region: 'Puerto Rico',
    detail: 'A wide-brimmed woven straw hat protects rural workers from the sun.',
    image: photo2,
    imageCredit: 'Dennishidalgo, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Pava_Puertorrique%C3%B1a.jpg',
  },
];
