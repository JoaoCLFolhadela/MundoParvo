import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import mestizaje from './dress/mestizaje.jpg';
import gueguense from './dress/gueguense.jpg';
import cotona from './dress/cotona.jpg';

export const dress: Dress[] = [
{ name: 'Mestizaje dress', region: 'Pacific side', image: mestizaje, imageCredit: '', imagePage: '', detail: 'A white blouse and wide flounced skirt, with flowers in the hair and strings of beads.' },
{ name: 'Güegüense costume', region: 'Diriamba', image: gueguense, imageCredit: 'Pasionyanhelo, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:El_G%C3%BCeg%C3%BCense.jpg', detail: 'Carved masks, ribboned hats and embroidered capes worn in the dance drama.' },
{ name: 'Cotona and straw hat', region: 'The countryside', image: cotona, imageCredit: '', imagePage: '', detail: 'A loose cotton shirt and trousers with a hat, neckerchief and sandals.' },
];
