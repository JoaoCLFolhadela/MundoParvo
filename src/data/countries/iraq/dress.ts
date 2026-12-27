import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import hashimi from './dress/hashimi.jpg';
import dishdasha from './dress/dishdasha.jpg';
import kurdish from './dress/kurdish.jpg';

export const dress: Dress[] = [
{ name: 'Hashimi dress', region: 'Baghdad and the south', image: hashimi, imageCredit: 'CREDIT_hashimi', imagePage: 'PAGE_hashimi', detail: 'A wide, flowing gown of light, often embroidered cloth, worn by women at celebrations.' },
{ name: 'Dishdasha and headcloth', region: 'Centre, west and south', image: dishdasha, imageCredit: 'CREDIT_dishdasha', imagePage: 'PAGE_dishdasha', detail: 'A long robe for men, worn with a checked or white headcloth held by a black cord.' },
{ name: 'Kurdish dress', region: 'Kurdistan Region', image: kurdish, imageCredit: 'CREDIT_kurdish', imagePage: 'PAGE_kurdish', detail: 'Bright sequinned gowns for women; baggy trousers, short jacket and wide sash for men.' },
];
