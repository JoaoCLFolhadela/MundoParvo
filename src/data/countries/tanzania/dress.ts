import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kanga from './dress/kanga.jpg';
import shuka from './dress/shuka.jpg';
import kanzu from './dress/kanzu.jpg';

export const dress: Dress[] = [
{ name: 'Kanga', region: 'Coast and nationwide', image: kanga, imageCredit: 'CREDIT_kanga', imagePage: 'PAGE_kanga', detail: 'A pair of bright printed cotton cloths, each carrying a Swahili saying, worn by women.' },
{ name: 'Maasai shuka', region: 'Northern highlands and plains', image: shuka, imageCredit: 'CREDIT_shuka', imagePage: 'PAGE_shuka', detail: 'Red or blue checked cloth wrapped round the body, often with beadwork.' },
{ name: 'Kanzu and kofia', region: 'Zanzibar and the coast', image: kanzu, imageCredit: 'CREDIT_kanzu', imagePage: 'PAGE_kanzu', detail: 'A long white robe with an embroidered cap, worn by men for prayers and weddings.' },
];
