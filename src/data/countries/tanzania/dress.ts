import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kanga from './dress/kanga.jpg';
import shuka from './dress/shuka.jpg';
import kanzu from './dress/kanzu.jpg';

export const dress: Dress[] = [
{ name: 'Kanga', region: 'Coast and nationwide', image: kanga, imageCredit: 'Sophiestolle, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Two_women_wearing_Kangas.jpg', detail: 'A pair of bright printed cotton cloths, each carrying a Swahili saying, worn by women.' },
{ name: 'Maasai shuka', region: 'Northern highlands and plains', image: shuka, imageCredit: 'Unknown author, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Maasai_tribe.jpg', detail: 'Red or blue checked cloth wrapped round the body, often with beadwork.' },
{ name: 'Kanzu and kofia', region: 'Zanzibar and the coast', image: kanzu, imageCredit: '', imagePage: '', detail: 'A long white robe with an embroidered cap, worn by men for prayers and weddings.' },
];
