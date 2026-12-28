import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import deel from './dress/deel.jpg';
import gutal from './dress/gutal.jpg';
import headdress from './dress/headdress.jpg';

export const dress: Dress[] = [
{ name: 'Deel', region: 'All of Mongolia', image: deel, imageCredit: 'CREDIT_deel', imagePage: 'PAGE_deel', detail: 'A long wrapped robe tied with a sash, padded or lined with sheepskin in winter.' },
{ name: 'Gutal boots', region: 'All of Mongolia', image: gutal, imageCredit: 'CREDIT_gutal', imagePage: 'PAGE_gutal', detail: 'Sturdy leather boots, often with upturned toes, worn over thick felt socks.' },
{ name: 'Khalkha headdress', region: 'Central Mongolia', image: headdress, imageCredit: 'CREDIT_headdress', imagePage: 'PAGE_headdress', detail: 'The sweeping wings of hair and silver once worn by married women.' },
];
