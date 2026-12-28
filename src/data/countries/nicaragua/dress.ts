import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import mestizaje from './dress/mestizaje.jpg';
import gueguense from './dress/gueguense.jpg';
import cotona from './dress/cotona.jpg';

export const dress: Dress[] = [
{ name: 'Mestizaje dress', region: 'Pacific side', image: mestizaje, imageCredit: 'CREDIT_mestizaje', imagePage: 'PAGE_mestizaje', detail: 'A white blouse and wide flounced skirt, with flowers in the hair and strings of beads.' },
{ name: 'Güegüense costume', region: 'Diriamba', image: gueguense, imageCredit: 'CREDIT_gueguense', imagePage: 'PAGE_gueguense', detail: 'Carved masks, ribboned hats and embroidered capes worn in the dance drama.' },
{ name: 'Cotona and straw hat', region: 'The countryside', image: cotona, imageCredit: 'CREDIT_cotona', imagePage: 'PAGE_cotona', detail: 'A loose cotton shirt and trousers with a hat, neckerchief and sandals.' },
];
