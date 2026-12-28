import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kente from './dress/kente.jpg';
import smock from './dress/smock.jpg';
import kaba from './dress/kaba.jpg';

export const dress: Dress[] = [
{ name: 'Kente', region: 'Asante and Ewe lands', image: kente, imageCredit: 'Bottracker, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kent_wove.jpg', detail: 'Narrow woven strips sewn into bright cloth, worn for great occasions.' },
{ name: 'Smock (fugu)', region: 'The north', image: smock, imageCredit: 'Masssly, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Tamale_fashion_week_2020_2.jpg', detail: 'A loose striped tunic of handwoven strips, also called batakari.' },
{ name: 'Kaba and slit', region: 'Nationwide', image: kaba, imageCredit: '', imagePage: '', detail: 'A fitted blouse and long skirt, often in wax print, tailored to order.' },
];
