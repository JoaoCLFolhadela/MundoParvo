import type { Dress } from '../../types';
import photo0 from './dress/bilas.jpg';
import photo1 from './dress/huli-wig.jpg';
import photo2 from '../micronesia/dress/fibre-dance-skirt.jpg';

export const dress: Dress[] = [
  {
    name: 'Bilas',
    region: 'Papua New Guinea',
    detail: 'Ceremonial adornment varies widely and can include feathers and shell ornaments.',
    image: photo0,
    imageCredit: 'Ruthiefrompng, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Young_Huli_girl_in_Traditional_attire.jpg',
  },
  {
    name: 'Huli wig',
    region: 'Hela Province',
    detail: 'A decorated wig is a distinctive part of Huli ceremonial attire.',
    image: photo1,
    imageCredit: 'Nomadtales, CC BY 2.1 au',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Huli_wigman.jpg',
  },
  {
    name: 'Grass skirt',
    region: 'Papua New Guinea',
    detail: 'Plant fibres are bound into skirts used in some ceremonies. The photo shows a dance in Micronesia.',
    image: photo2,
    imageCredit: 'Dana Lee Ling, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Founding_day_2005_-_FSM_Grass_Skirts_Dance.jpg',
  },
];
