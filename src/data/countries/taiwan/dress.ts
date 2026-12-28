import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import indigenous from './dress/indigenous.jpg';
import hakka from './dress/hakka.jpg';
import qipao from './dress/qipao.jpg';

export const dress: Dress[] = [
{ name: 'Amis festival dress', region: 'The east coast', image: indigenous, imageCredit: 'CREDIT_indigenous', imagePage: 'PAGE_indigenous', detail: 'Red garments with beads and tall feather headdresses, worn at the harvest festival.' },
{ name: 'Hakka blue shirt', region: 'Hakka towns', image: hakka, imageCredit: 'CREDIT_hakka', imagePage: 'PAGE_hakka', detail: 'A plain indigo-dyed tunic with a contrasting front fastening, made for work.' },
{ name: 'Qipao', region: 'Cities', image: qipao, imageCredit: 'CREDIT_qipao', imagePage: 'PAGE_qipao', detail: 'A close-fitting dress with a high collar, brought from the mainland and worn on formal days.' },
];
