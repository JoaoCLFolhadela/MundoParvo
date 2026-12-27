import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import marinera from './dress/marinera.jpg';
import chinchero from './dress/chinchero.jpg';
import shipibo from './dress/shipibo.jpg';

export const dress: Dress[] = [
{ name: 'Marinera dress', region: 'The north coast', image: marinera, imageCredit: 'Tomas Sobek, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Marinera_dance_with_Peruvian_Paso_horse.jpg', detail: 'Wide skirts or a long loose tunic for women, poncho and straw hat for men, danced with handkerchiefs.' },
{ name: 'Highland Quechua dress', region: 'Cusco', image: chinchero, imageCredit: 'Creator:James Pan, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Jill_Biden_visits_Peru,_June,_2016_07.jpg', detail: 'Bright woven shawls and ponchos, full skirts and flat or fringed hats that tell one village from another.' },
{ name: 'Shipibo-Konibo dress', region: 'Ucayali, in the Amazon', image: shipibo, imageCredit: 'Aetheling1125, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Shipibo_ladies.jpg', detail: 'Skirts and blouses with fine geometric designs, painted or embroidered, worn with beadwork.' },
];
