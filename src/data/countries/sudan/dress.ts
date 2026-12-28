import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import jalabiya from './dress/jalabiya.jpg';
import toub from './dress/toub.jpg';
import beja from './dress/beja.jpg';

export const dress: Dress[] = [
{ name: 'Jalabiya and imma', region: 'Nationwide', image: jalabiya, imageCredit: 'عبدالرحمن, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Egyptian_galabeya.jpg', detail: 'Men’s long, loose robe, usually white, worn with a wound white turban.' },
{ name: 'Toub', region: 'Nationwide', image: toub, imageCredit: 'Mary Paulose from Muscat, Oman, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Dishdasha.jpg', detail: 'A long length of cloth that women wrap around the body and over the head, from plain cotton to bright fine fabric.' },
{ name: 'Beja waistcoat', region: 'Eastern Sudan', image: beja, imageCredit: 'Amjadhenry, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:%D8%A7%D9%84%D8%A8%D8%AC%D8%A7.jpg', detail: 'Beja men wear a dark waistcoat over a long shirt and loose trousers, often with thick, full hair.' },
];
