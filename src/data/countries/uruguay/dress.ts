import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import gaucho from './dress/gaucho.jpg';
import paisana from './dress/paisana.jpg';
import candombe from './dress/candombe.jpg';

export const dress: Dress[] = [
{ name: 'Gaucho dress', region: 'The countryside', image: gaucho, imageCredit: 'Eugenio Courret, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Gaucho1868b.jpg', detail: 'Wide trousers or bombachas, boots, a broad belt, neckerchief, hat and poncho.' },
{ name: 'Paisana dress', region: 'The countryside', image: paisana, imageCredit: '', imagePage: '', detail: 'A full, long skirted dress worn by women at rural festivals and folk dances.' },
{ name: 'Candombe costume', region: 'Montevideo', image: candombe, imageCredit: 'Larrycox54, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Candombe_Montevideo_Uruguay.jpg', detail: 'Bright outfits of the carnival troupes that parade to drums in the Barrio Sur and Palermo.' },
];
