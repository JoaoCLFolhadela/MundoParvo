import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import akkalpak from './dress/akkalpak.jpg';
import elechek from './dress/elechek.jpg';
import chapan from './dress/chapan.jpg';

export const dress: Dress[] = [
{ name: "Ak-kalpak", region: "Men, all over the country", detail: "A tall white felt hat with black trim and stitched patterns, a national emblem.", image: akkalpak, imageCredit: 'Petar Milošević, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kyrgyz_man_with_ak-kalpak_hat_(%D0%B0%D0%BA-%D0%BA%D0%B0%D0%BB%D0%BF%D0%B0%D0%BA_%D1%88%D0%B0%D0%BF%D0%BAa).jpg' },
{ name: "Elechek", region: "Married women", detail: "A tall turban of white cloth wound around the head.", image: elechek, imageCredit: '', imagePage: '' },
{ name: "Chapan", region: "Worn by men and women", detail: "A long quilted or velvet coat, often embroidered and given as a mark of honour.", image: chapan, imageCredit: '', imagePage: '' },
];
