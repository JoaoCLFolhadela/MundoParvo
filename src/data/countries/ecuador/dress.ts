import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import otavalo from './dress/otavalo.jpg';
import cuencana from './dress/cuencana.jpg';
import montubio from './dress/montubio.jpg';

export const dress: Dress[] = [
{ name: 'Otavalo dress', region: 'Imbabura', image: otavalo, imageCredit: 'Yves Picq http://veton.picq.fr, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:EquateurOtavalo_0606.jpg', detail: 'Women wear embroidered white blouses and strings of gilded beads; men white trousers, a dark poncho and a long braid.' },
{ name: 'Chola cuencana', region: 'Azuay', image: cuencana, imageCredit: '', imagePage: '', detail: 'A bright gathered skirt, lace blouse, fringed shawl and straw hat.' },
{ name: 'Montubio dress', region: 'The coastal countryside', image: montubio, imageCredit: '', imagePage: '', detail: 'Straw hat, light shirt and neckerchief, the outfit of riders and farmers at rodeo festivals.' },
];
