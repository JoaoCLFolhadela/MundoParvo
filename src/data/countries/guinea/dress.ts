import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import boubou from './dress/boubou.jpg';
import leppi from './dress/leppi.jpg';
import indigo from './dress/indigo.jpg';

export const dress: Dress[] = [
{ name: 'Grand boubou', region: 'Worn across the country', image: boubou, imageCredit: 'CREDIT_boubou', imagePage: 'PAGE_boubou', detail: 'A wide flowing robe, often embroidered, for Fridays, weddings and feasts.' },
{ name: 'Leppi', region: 'Fouta Djallon', image: leppi, imageCredit: 'CREDIT_leppi', imagePage: 'PAGE_leppi', detail: 'A Fula cloth of narrow hand-woven indigo-striped bands, sewn into robes and wraps.' },
{ name: 'Indigo-dyed cloth', region: 'Kindia and Fouta Djallon', image: indigo, imageCredit: 'CREDIT_indigo', imagePage: 'PAGE_indigo', detail: 'Cotton tied or stitched before dyeing to make deep blue patterns, worn as wraps and dresses.' },
];
