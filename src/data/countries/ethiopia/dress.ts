import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import habeshakemis from './dress/habeshakemis.jpg';
import gabi from './dress/gabi.jpg';
import oromo from './dress/oromo.jpg';

export const dress: Dress[] = [
{ name: 'Habesha kemis', region: 'The highlands', image: habeshakemis, imageCredit: 'CREDIT_habeshakemis', imagePage: 'PAGE_habeshakemis', detail: 'A long white cotton dress with a coloured woven border, worn with a fine shawl on feast days.' },
{ name: 'Gabi', region: 'The highlands', image: gabi, imageCredit: 'CREDIT_gabi', imagePage: 'PAGE_gabi', detail: 'A thick hand-woven white cotton wrap, worn over the shoulders against the highland cold.' },
{ name: 'Oromo dress', region: 'Oromia', image: oromo, imageCredit: 'CREDIT_oromo', imagePage: 'PAGE_oromo', detail: 'Cloth and ornaments often showing black, red and white, with beadwork that varies by district.' },
];
