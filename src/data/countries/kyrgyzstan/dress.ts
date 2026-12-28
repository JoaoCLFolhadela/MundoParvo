import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import akkalpak from './dress/akkalpak.jpg';
import elechek from './dress/elechek.jpg';
import chapan from './dress/chapan.jpg';

export const dress: Dress[] = [
{ name: "Ak-kalpak", region: "Men, all over the country", detail: "A tall white felt hat with black trim and stitched patterns, a national emblem.", image: akkalpak, imageCredit: 'CREDIT_akkalpak', imagePage: 'PAGE_akkalpak' },
{ name: "Elechek", region: "Married women", detail: "A tall turban of white cloth wound around the head.", image: elechek, imageCredit: 'CREDIT_elechek', imagePage: 'PAGE_elechek' },
{ name: "Chapan", region: "Worn by men and women", detail: "A long quilted or velvet coat, often embroidered and given as a mark of honour.", image: chapan, imageCredit: 'CREDIT_chapan', imagePage: 'PAGE_chapan' },
];
