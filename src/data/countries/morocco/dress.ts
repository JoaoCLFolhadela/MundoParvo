import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import djellaba from './dress/djellaba.jpg';
import caftan from './dress/caftan.jpg';
import amazigh from './dress/amazigh.jpg';

export const dress: Dress[] = [
{ name: 'Djellaba', region: 'All Morocco', image: djellaba, imageCredit: 'CREDIT_djellaba', imagePage: 'PAGE_djellaba', detail: 'A long hooded robe with wide sleeves, worn by men and women, often with soft leather slippers.' },
{ name: 'Caftan and takchita', region: 'The cities, above all Fez', image: caftan, imageCredit: 'CREDIT_caftan', imagePage: 'PAGE_caftan', detail: 'Richly embroidered gowns for weddings and feasts; the takchita has two layers held by a wide belt.' },
{ name: 'Amazigh festive dress', region: 'Atlas and Souss', image: amazigh, imageCredit: 'CREDIT_amazigh', imagePage: 'PAGE_amazigh', detail: 'Draped cloth with heavy silver, amber and coral jewellery, differing from valley to valley.' },
];
