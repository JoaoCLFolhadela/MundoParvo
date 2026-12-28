import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import pollera from './dress/pollera.jpg';
import montuno from './dress/montuno.jpg';
import mola from './dress/mola.jpg';

export const dress: Dress[] = [
{ name: 'Pollera', region: 'Azuero and nationwide', image: pollera, imageCredit: 'Anelsalas at English Wikipedia, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:PanamenianPollera.JPG', detail: 'A flowing white embroidered two-piece dress worn with gold jewellery and pearl hair ornaments.' },
{ name: 'Montuno', region: 'The countryside', image: montuno, imageCredit: '', imagePage: '', detail: 'A men’s embroidered or fringed cotton shirt with short trousers and a woven straw hat.' },
{ name: 'Guna mola dress', region: 'Guna Yala', image: mola, imageCredit: 'Markus Leupold-Löwenthal, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:KunaWomanSellingMolas.jpg', detail: 'A blouse with layered cloth panels, worn with a wrap skirt, headscarf and beaded arm and leg bands.' },
];
