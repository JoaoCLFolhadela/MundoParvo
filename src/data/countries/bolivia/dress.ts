import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import cholita from './dress/cholita.jpg';
import tipoy from './dress/tipoy.jpg';
import chapaca from './dress/chapaca.jpg';

export const dress: Dress[] = [
{ name: 'Pollera and bowler hat', region: 'La Paz highlands', image: cholita, imageCredit: 'CREDIT_cholita', imagePage: 'PAGE_cholita', detail: 'Layered skirts, a fringed shawl and a small bowler hat worn by Aymara and Quechua women.' },
{ name: 'Tipoy', region: 'Eastern lowlands', image: tipoy, imageCredit: 'CREDIT_tipoy', imagePage: 'PAGE_tipoy', detail: 'A loose, light dress of the lowland peoples, now worn for dances and festivals.' },
{ name: 'Chapaca dress', region: 'Tarija', image: chapaca, imageCredit: 'CREDIT_chapaca', imagePage: 'PAGE_chapaca', detail: 'Bright short pollera, embroidered blouse and flowers, worn at valley festivals.' },
];
