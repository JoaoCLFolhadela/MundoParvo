import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import deel from './dress/deel.jpg';
import gutal from './dress/gutal.jpg';
import headdress from './dress/headdress.jpg';

export const dress: Dress[] = [
{ name: 'Deel', region: 'All of Mongolia', image: deel, imageCredit: 'Unknown author, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Mongols_clothes_man_and_woman.jpg', detail: 'A long wrapped robe tied with a sash, padded or lined with sheepskin in winter.' },
{ name: 'Gutal boots', region: 'All of Mongolia', image: gutal, imageCredit: '', imagePage: '', detail: 'Sturdy leather boots, often with upturned toes, worn over thick felt socks.' },
{ name: 'Khalkha headdress', region: 'Central Mongolia', image: headdress, imageCredit: '', imagePage: '', detail: 'The sweeping wings of hair and silver once worn by married women.' },
];
