import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import aodai from './dress/aodai.jpg';
import tuthan from './dress/tuthan.jpg';
import baba from './dress/baba.jpg';

export const dress: Dress[] = [
{ name: 'Áo dài', region: 'All over Vietnam', image: aodai, imageCredit: 'CREDIT_aodai', imagePage: 'PAGE_aodai', detail: 'A long fitted tunic split at the sides, worn over loose trousers for weddings, Tết and school.' },
{ name: 'Áo tứ thân', region: 'Northern Vietnam', image: tuthan, imageCredit: 'CREDIT_tuthan', imagePage: 'PAGE_tuthan', detail: 'A four-panel gown over a bodice, often with a flat palm hat; seen at folk festivals.' },
{ name: 'Áo bà ba', region: 'Mekong Delta', image: baba, imageCredit: 'CREDIT_baba', imagePage: 'PAGE_baba', detail: 'A simple buttoned blouse and trousers, made for work on the water and in the fields.' },
];
