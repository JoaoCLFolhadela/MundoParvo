import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import chokha from './dress/chokha.jpg';
import kartuli from './dress/kartuli.jpg';
import adjarian from './dress/adjarian.jpg';

export const dress: Dress[] = [
{ name: 'Chokha', region: 'Kartli and Kakheti', image: chokha, imageCredit: 'CREDIT_chokha', imagePage: 'PAGE_chokha', detail: 'A long fitted wool coat with rows of cartridge holders on the chest, worn with a dagger.' },
{ name: 'Women’s long dress', region: 'Across Georgia', image: kartuli, imageCredit: 'CREDIT_kartuli', imagePage: 'PAGE_kartuli', detail: 'A long belted gown with a veil and a small velvet headband.' },
{ name: 'Adjarian costume', region: 'Adjara and Guria', image: adjarian, imageCredit: 'CREDIT_adjarian', imagePage: 'PAGE_adjarian', detail: 'A short jacket, wide-seated trousers and a wrapped head cloth.' },
];
