import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import boubou from './dress/boubou.jpg';
import leppi from './dress/leppi.jpg';
import indigo from './dress/indigo.jpg';

export const dress: Dress[] = [
{ name: 'Grand boubou', region: 'Worn across the country', image: boubou, imageCredit: '', imagePage: '', detail: 'A wide flowing robe, often embroidered, for Fridays, weddings and feasts.' },
{ name: 'Leppi', region: 'Fouta Djallon', image: leppi, imageCredit: '', imagePage: '', detail: 'A Fula cloth of narrow hand-woven indigo-striped bands, sewn into robes and wraps.' },
{ name: 'Indigo-dyed cloth', region: 'Kindia and Fouta Djallon', image: indigo, imageCredit: '', imagePage: '', detail: 'Cotton tied or stitched before dyeing to make deep blue patterns, worn as wraps and dresses.' },
];
