import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import chakkri from './dress/chakkri.jpg';
import phraratchathan from './dress/phraratchathan.jpg';
import mohom from './dress/mohom.jpg';

export const dress: Dress[] = [
{ name: 'Chut thai chakkri', region: 'Central Thailand', image: chakkri, imageCredit: 'CREDIT_chakkri', imagePage: 'PAGE_chakkri', detail: 'A long wrapped silk skirt with a sash over one shoulder, worn by women on formal days.' },
{ name: 'Suea phraratchathan', region: 'Nationwide', image: phraratchathan, imageCredit: 'CREDIT_phraratchathan', imagePage: 'PAGE_phraratchathan', detail: 'A buttoned jacket with a low standing collar, the formal national shirt for men.' },
{ name: 'Mo hom', region: 'The north', image: mohom, imageCredit: 'CREDIT_mohom', imagePage: 'PAGE_mohom', detail: 'A loose indigo cotton shirt once worn by farmers, still popular for festivals.' },
];
