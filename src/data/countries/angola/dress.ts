import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import bessangana from './dress/bessangana.jpg';
import mwila from './dress/mwila.jpg';
import samakaka from './dress/samakaka.jpg';

export const dress: Dress[] = [
{ name: 'Bessangana', region: 'Luanda and its coast', image: bessangana, imageCredit: 'CREDIT_bessangana', imagePage: 'PAGE_bessangana', detail: 'Layered wraps and a headscarf worn by women, a mark of respect and age.' },
{ name: 'Mwila adornment', region: 'Huíla', image: mwila, imageCredit: 'Paul Holden Lubango Angola, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Mumuila_Girl.jpg', detail: 'Thick bead collars and shaped hairstyles that show a woman’s stage of life.' },
{ name: 'Samakaka cloth', region: 'Southern Angola', image: samakaka, imageCredit: 'CREDIT_samakaka', imagePage: 'PAGE_samakaka', detail: 'Bold red, black, yellow and white patterns, now a national emblem in fashion.' },
];
