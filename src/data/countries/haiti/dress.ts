import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import karabela from './dress/karabela.jpg';
import shirtjacket from './dress/shirtjacket.jpg';
import headwrap from './dress/headwrap.jpg';

export const dress: Dress[] = [
{ name: 'Karabela dress', region: 'Nationwide, for folk dance and feasts', image: karabela, imageCredit: 'CREDIT_karabela', imagePage: 'PAGE_karabela', detail: 'A full skirt and ruffled blouse, often in blue denim or bright cotton with lace.' },
{ name: 'Karabela shirt', region: 'Nationwide', image: shirtjacket, imageCredit: 'CREDIT_shirtjacket', imagePage: 'PAGE_shirtjacket', detail: 'The men’s partner to the dress: a loose, light shirt, often of blue cloth with trim.' },
{ name: 'Headwrap', region: 'Nationwide', image: headwrap, imageCredit: 'CREDIT_headwrap', imagePage: 'PAGE_headwrap', detail: 'A cloth tied over the hair, worn daily by many women and in Vodou ceremonies, where its colour can honour a spirit.' },
];
