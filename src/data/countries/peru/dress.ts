import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import marinera from './dress/marinera.jpg';
import chinchero from './dress/chinchero.jpg';
import shipibo from './dress/shipibo.jpg';

export const dress: Dress[] = [
{ name: 'Marinera dress', region: 'The north coast', image: marinera, imageCredit: 'CREDIT_marinera', imagePage: 'PAGE_marinera', detail: 'Wide skirts or a long loose tunic for women, poncho and straw hat for men, danced with handkerchiefs.' },
{ name: 'Highland Quechua dress', region: 'Cusco', image: chinchero, imageCredit: 'CREDIT_chinchero', imagePage: 'PAGE_chinchero', detail: 'Bright woven shawls and ponchos, full skirts and flat or fringed hats that tell one village from another.' },
{ name: 'Shipibo-Konibo dress', region: 'Ucayali, in the Amazon', image: shipibo, imageCredit: 'CREDIT_shipibo', imagePage: 'PAGE_shipibo', detail: 'Skirts and blouses with fine geometric designs, painted or embroidered, worn with beadwork.' },
];
