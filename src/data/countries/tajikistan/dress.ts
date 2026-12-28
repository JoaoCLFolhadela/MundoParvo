import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import chakan from './dress/chakan.jpg';
import atlas from './dress/atlas.jpg';
import joma from './dress/joma.jpg';

export const dress: Dress[] = [
{ name: "Chakan dress", region: 'Khatlon, in the south', image: chakan, imageCredit: 'CREDIT_chakan', imagePage: 'PAGE_chakan', detail: "A loose dress covered in bright hand embroidery of flowers and suns, worn at weddings and Navruz." },
{ name: "Atlas silk dress", region: 'Nationwide', image: atlas, imageCredit: 'CREDIT_atlas', imagePage: 'PAGE_atlas', detail: "A straight tunic over trousers in shimmering tie-dyed silk with flowing patterns." },
{ name: "Joma and toqi", region: 'Nationwide', image: joma, imageCredit: 'CREDIT_joma', imagePage: 'PAGE_joma', detail: "A man’s long quilted robe, tied with a sash and worn with an embroidered skullcap." },
];
