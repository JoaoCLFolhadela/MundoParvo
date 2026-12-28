import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import chokha from './dress/chokha.jpg';
import kartuli from './dress/kartuli.jpg';
import adjarian from './dress/adjarian.jpg';

export const dress: Dress[] = [
{ name: 'Chokha', region: 'Kartli and Kakheti', image: chokha, imageCredit: 'Pyotr Gankevich, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:%D0%9A%D0%BE%D0%BD%D1%81%D1%82%D0%B0%D0%BD%D1%82%D0%B8%D0%BD_%D0%93%D0%B5%D0%BB%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8_(A).JPG', detail: 'A long fitted wool coat with rows of cartridge holders on the chest, worn with a dagger.' },
{ name: 'Women’s long dress', region: 'Across Georgia', image: kartuli, imageCredit: '', imagePage: '', detail: 'A long belted gown with a veil and a small velvet headband.' },
{ name: 'Adjarian costume', region: 'Adjara and Guria', image: adjarian, imageCredit: 'Surprizi, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Adjarian_men%27s_clothing.jpg', detail: 'A short jacket, wide-seated trousers and a wrapped head cloth.' },
];
