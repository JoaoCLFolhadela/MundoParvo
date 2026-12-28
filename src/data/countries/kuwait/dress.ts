import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import dishdasha from './dress/dishdasha.jpg';
import bisht from './dress/bisht.jpg';
import thobnashal from './dress/thobnashal.jpg';

export const dress: Dress[] = [
{ name: "Dishdasha", region: "Everyday, nationwide", image: dishdasha, imageCredit: 'Mary Paulose from Muscat, Oman, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Dishdasha.jpg', detail: "A long white robe for men, worn with a headcloth and black cord; darker cloth in winter." },
{ name: "Bisht", region: "Feasts and formal occasions", image: bisht, imageCredit: '', imagePage: '', detail: "A flowing cloak, often edged in gold thread, worn over the robe on great days." },
{ name: "Thawb al-nashal", region: "Women’s festive wear", image: thobnashal, imageCredit: '', imagePage: '', detail: "A wide, sheer gown rich with gold embroidery, worn at weddings and national feasts." },
];
