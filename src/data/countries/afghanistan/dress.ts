import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import gand from './dress/gand.jpg';
import perahan from './dress/perahan.jpg';
import chapan from './dress/chapan.jpg';

export const dress: Dress[] = [
{ name: "Gand-e Afghani", region: "Pashtun and other areas", image: gand, imageCredit: 'CREDIT_gand', imagePage: 'PAGE_gand', detail: "A full, richly coloured dress with embroidery and mirror or coin work, worn over trousers at weddings and feasts." },
{ name: "Perahan tunban", region: "Nationwide", image: perahan, imageCredit: 'CREDIT_perahan', imagePage: 'PAGE_perahan', detail: "The long loose shirt and baggy trousers of men, often with a waistcoat and a turban or cap." },
{ name: "Chapan", region: "The north", image: chapan, imageCredit: 'CREDIT_chapan', imagePage: 'PAGE_chapan', detail: "A long striped or quilted coat, loved by Uzbeks, Tajiks and Turkmen." },
];
