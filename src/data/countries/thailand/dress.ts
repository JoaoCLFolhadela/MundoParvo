import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import chakkri from './dress/chakkri.jpg';
import phraratchathan from './dress/phraratchathan.jpg';
import mohom from './dress/mohom.jpg';

export const dress: Dress[] = [
{ name: 'Chut thai chakkri', region: 'Central Thailand', image: chakkri, imageCredit: 'Kloptersat, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:%E0%B8%8A%E0%B8%B8%E0%B8%94%E0%B9%84%E0%B8%97%E0%B8%A2_(Chud_Thai).webp', detail: 'A long wrapped silk skirt with a sash over one shoulder, worn by women on formal days.' },
{ name: 'Suea phraratchathan', region: 'Nationwide', image: phraratchathan, imageCredit: 'Kloptersat, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:%E0%B8%8A%E0%B8%B8%E0%B8%94%E0%B9%84%E0%B8%97%E0%B8%A2_(Chud_Thai).webp', detail: 'A buttoned jacket with a low standing collar, the formal national shirt for men.' },
{ name: 'Mo hom', region: 'The north', image: mohom, imageCredit: 'Hanumann, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Thai_boy_with_turtle.jpg', detail: 'A loose indigo cotton shirt once worn by farmers, still popular for festivals.' },
];
