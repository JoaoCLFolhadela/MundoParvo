import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import wrapper from './dress/wrapper.jpg';
import agbada from './dress/agbada.jpg';
import smock from './dress/smock.jpg';

export const dress: Dress[] = [
{ name: 'Wrapper and headtie', region: 'Mainly the south', image: wrapper, imageCredit: 'CREDIT_wrapper', imagePage: 'PAGE_wrapper', detail: 'A length of bright printed cloth tied at the waist, with a fitted top and a folded headtie.' },
{ name: 'Boubou (agbada)', region: 'South-east and towns', image: agbada, imageCredit: 'CREDIT_agbada', imagePage: 'PAGE_agbada', detail: 'A wide flowing embroidered gown worn by men over a shirt and trousers for ceremonies.' },
{ name: 'Woven smock', region: 'The north', image: smock, imageCredit: 'CREDIT_smock', imagePage: 'PAGE_smock', detail: 'A loose tunic of hand-woven striped strips, worn by Bariba and neighbouring men, especially at festivals.' },
];
