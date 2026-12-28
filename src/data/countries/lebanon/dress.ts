import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import tantour from './dress/tantour.jpg';
import sherwal from './dress/sherwal.jpg';
import labbade from './dress/labbade.jpg';

export const dress: Dress[] = [
{ name: 'Tantour', region: 'Mount Lebanon', image: tantour, imageCredit: 'CREDIT_tantour', imagePage: 'PAGE_tantour', detail: 'A tall cone-shaped headdress, often silver, worn with a veil by married women of rank until the 1800s.' },
{ name: 'Sherwal and vest', region: 'Mountain villages', image: sherwal, imageCredit: 'CREDIT_sherwal', imagePage: 'PAGE_sherwal', detail: 'Men’s baggy trousers with a sash and short jacket, seen today in dabke dancing.' },
{ name: 'Labbade', region: 'Mountain villages', image: labbade, imageCredit: 'CREDIT_labbade', imagePage: 'PAGE_labbade', detail: 'A rounded felt cap of undyed wool worn by village men.' },
];
