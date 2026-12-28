import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import retso from './dress/retso.jpg';
import nhembe from './dress/nhembe.jpg';
import amabheshu from './dress/amabheshu.jpg';

export const dress: Dress[] = [
{ name: 'Retso cloth', region: 'Shona areas', image: retso, imageCredit: '', imagePage: '', detail: 'Black, white and red printed cloth wrapped or tailored for ceremonies and tied to the ancestors.' },
{ name: 'Nhembe', region: 'Shona areas', image: nhembe, imageCredit: '', imagePage: '', detail: 'Aprons of soft animal hide, the old everyday dress, now worn for dances and rites.' },
{ name: 'Amabhetshu', region: 'Matabeleland', image: amabheshu, imageCredit: '', imagePage: '', detail: 'Ndebele men’s skin aprons, worn by dancers at festivals and weddings.' },
];
