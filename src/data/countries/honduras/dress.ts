import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import lenca from './dress/lenca.jpg';
import garifuna from './dress/garifuna.jpg';
import folk from './dress/folk.jpg';

export const dress: Dress[] = [
{ name: 'Lenca dress', region: 'Intibucá and La Paz', image: lenca, imageCredit: '', imagePage: '', detail: 'Bright headscarves and full skirts worn by Lenca women in the western highlands.' },
{ name: 'Garífuna dress', region: 'Caribbean coast', image: garifuna, imageCredit: '', imagePage: '', detail: 'Checked or bright dresses and matching headwraps, worn for dances and feast days.' },
{ name: 'Folk dance dress', region: 'Nationwide', image: folk, imageCredit: 'Luis Alfredo Romero, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Honduran_traditional_folk_dance_and_costume.jpg', detail: 'Wide coloured skirts with ribbons for women, white clothes, a neckerchief and straw hat for men.' },
];
