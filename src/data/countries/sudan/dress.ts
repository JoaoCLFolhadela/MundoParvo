import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import jalabiya from './dress/jalabiya.jpg';
import toub from './dress/toub.jpg';
import beja from './dress/beja.jpg';

export const dress: Dress[] = [
{ name: 'Jalabiya and imma', region: 'Nationwide', image: jalabiya, imageCredit: 'CREDIT_jalabiya', imagePage: 'PAGE_jalabiya', detail: 'Men’s long, loose robe, usually white, worn with a wound white turban.' },
{ name: 'Toub', region: 'Nationwide', image: toub, imageCredit: 'CREDIT_toub', imagePage: 'PAGE_toub', detail: 'A long length of cloth that women wrap around the body and over the head, from plain cotton to bright fine fabric.' },
{ name: 'Beja waistcoat', region: 'Eastern Sudan', image: beja, imageCredit: 'CREDIT_beja', imagePage: 'PAGE_beja', detail: 'Beja men wear a dark waistcoat over a long shirt and loose trousers, often with thick, full hair.' },
];
