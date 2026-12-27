import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kente from './dress/kente.jpg';
import smock from './dress/smock.jpg';
import kaba from './dress/kaba.jpg';

export const dress: Dress[] = [
{ name: 'Kente', region: 'Asante and Ewe lands', image: kente, imageCredit: 'CREDIT_kente', imagePage: 'PAGE_kente', detail: 'Narrow woven strips sewn into bright cloth, worn for great occasions.' },
{ name: 'Smock (fugu)', region: 'The north', image: smock, imageCredit: 'CREDIT_smock', imagePage: 'PAGE_smock', detail: 'A loose striped tunic of handwoven strips, also called batakari.' },
{ name: 'Kaba and slit', region: 'Nationwide', image: kaba, imageCredit: 'CREDIT_kaba', imagePage: 'PAGE_kaba', detail: 'A fitted blouse and long skirt, often in wax print, tailored to order.' },
];
