import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import agbada from './dress/agbada.jpg';
import isiagu from './dress/isiagu.jpg';
import gele from './dress/gele.jpg';

export const dress: Dress[] = [
{ name: 'Agbada', region: 'Yoruba southwest, worn widely', image: agbada, imageCredit: 'InfoATemeagwaliDOTcom, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Philip_Emeagwali_in_white_%22agbada.%22.jpg', detail: 'A wide, flowing robe, often embroidered, worn over a shirt and trousers.' },
{ name: 'Isiagu', region: 'Igbo southeast', image: isiagu, imageCredit: 'William Murphy, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Igbo_hat_and_Isiagu.jpg', detail: 'A pullover shirt patterned with lion heads, often worn with a red cap by titled men and grooms.' },
{ name: 'Gele with iro and buba', region: 'Yoruba southwest', image: gele, imageCredit: 'Jamie Tubers, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:A_Nigerian_Yoruba_lady_in_a_Buba_and_Gele_headtie.jpg', detail: 'A tall, sculpted head tie over a blouse and wrapper, the pride of weddings and parties.' },
];
