import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import habeshakemis from './dress/habeshakemis.jpg';
import gabi from './dress/gabi.jpg';
import oromo from './dress/oromo.jpg';

export const dress: Dress[] = [
{ name: 'Habesha kemis', region: 'The highlands', image: habeshakemis, imageCredit: 'msafari2425, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Habesha_woman-b.jpg', detail: 'A long white cotton dress with a coloured woven border, worn with a fine shawl on feast days.' },
{ name: 'Gabi', region: 'The highlands', image: gabi, imageCredit: 'Ed Schipul, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Houston_IFest_2008_Ethiopian_Fashion_4.jpg', detail: 'A thick hand-woven white cotton wrap, worn over the shoulders against the highland cold.' },
{ name: 'Oromo dress', region: 'Oromia', image: oromo, imageCredit: 'Mekonnen B.Gedefa, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Oromo_Cultural_dressing.jpg', detail: 'Cloth and ornaments often showing black, red and white, with beadwork that varies by district.' },
];
