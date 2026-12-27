import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import agbada from './dress/agbada.jpg';
import isiagu from './dress/isiagu.jpg';
import gele from './dress/gele.jpg';

export const dress: Dress[] = [
{ name: 'Agbada', region: 'Yoruba southwest, worn widely', image: agbada, imageCredit: 'CREDIT_agbada', imagePage: 'PAGE_agbada', detail: 'A wide, flowing robe, often embroidered, worn over a shirt and trousers.' },
{ name: 'Isiagu', region: 'Igbo southeast', image: isiagu, imageCredit: 'William Murphy, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Igbo_hat_and_Isiagu.jpg', detail: 'A pullover shirt patterned with lion heads, often worn with a red cap by titled men and grooms.' },
{ name: 'Gele with iro and buba', region: 'Yoruba southwest', image: gele, imageCredit: 'CREDIT_gele', imagePage: 'PAGE_gele', detail: 'A tall, sculpted head tie over a blouse and wrapper, the pride of weddings and parties.' },
];
