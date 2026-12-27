import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import shuka from './dress/shuka.jpg';
import kanga from './dress/kanga.jpg';
import kikoi from './dress/kikoi.jpg';

export const dress: Dress[] = [
{ name: 'Maasai shuka', region: 'The southern Rift Valley', image: shuka, imageCredit: 'CREDIT_shuka', imagePage: 'PAGE_shuka', detail: 'Bold red or checked cloth wrapped round the body, often with rows of bright beadwork.' },
{ name: 'Kanga', region: 'The coast, and nationwide', image: kanga, imageCredit: 'CREDIT_kanga', imagePage: 'PAGE_kanga', detail: 'A printed cotton wrap worn by women, usually in pairs, carrying a Swahili saying.' },
{ name: 'Kikoi', region: 'The coast', image: kikoi, imageCredit: 'CREDIT_kikoi', imagePage: 'PAGE_kikoi', detail: 'A striped woven cloth tied at the waist, long worn by Swahili men.' },
];
