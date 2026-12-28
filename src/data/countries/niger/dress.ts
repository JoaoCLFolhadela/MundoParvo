import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import tagelmust from './dress/tagelmust.jpg';
import wodaabe from './dress/wodaabe.jpg';
import babbanriga from './dress/babbanriga.jpg';

export const dress: Dress[] = [
{ name: "Tagelmust and robe", region: "Aïr and the north", image: tagelmust, imageCredit: 'CREDIT_tagelmust', imagePage: 'PAGE_tagelmust', detail: "Tuareg men wrap a long veil, often indigo, round head and face over a flowing robe." },
{ name: "Wodaabe festival dress", region: "Central Niger", image: wodaabe, imageCredit: 'CREDIT_wodaabe', imagePage: 'PAGE_wodaabe', detail: "Painted faces, beads, feathers and embroidered cloth worn by young herders at the Gerewol dances." },
{ name: "Babban riga", region: "Hausa south", image: babbanriga, imageCredit: 'CREDIT_babbanriga', imagePage: 'PAGE_babbanriga', detail: "A wide embroidered gown worn with a cap or turban at feasts." },
];
