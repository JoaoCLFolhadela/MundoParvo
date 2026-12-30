import type { Dress } from '../../types';
import photo0 from './dress/junkanoo-suit.jpg';
import photo1 from './dress/junkanoo-headpiece.jpg';
import photo2 from './dress/straw-hats.jpg';

export const dress: Dress[] = [
  {
    name: 'Junkanoo suit',
    region: 'Nassau',
    detail: 'Fringed paper and brilliant colour transform light frames into moving parade costumes.',
    image: photo0,
    imageCredit: 'Rüdiger Stehn from Kiel, Deutschland, CC BY-SA 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Bahamas_1988_(121)_New_Providence_Junkanoo_(22938141304).jpg',
  },
  {
    name: 'Junkanoo headpiece',
    region: 'New Providence',
    detail: 'An elaborate circular frame surrounds the face in this festival display.',
    image: photo1,
    imageCredit: 'Frank Kovalchek from Anchorage, Alaska, USA, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Cool_mask_(14350938194).jpg',
  },
  {
    name: 'Straw hats',
    region: 'Nassau',
    detail: 'Strips of plaited palm are joined in rings to make broad-brimmed sun hats sold at the Straw Market.',
    image: photo2,
    imageCredit: 'ArnoldReinhold, CC BY 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Straw_Market_Nassau.agr.jpg',
  },
];
