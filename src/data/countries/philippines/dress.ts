import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import barong from './dress/barong.jpg';
import ternos from './dress/ternos.jpg';
import malong from './dress/malong.jpg';

export const dress: Dress[] = [
{ name: 'Barong Tagalog', region: 'Nationwide', image: barong, imageCredit: 'CREDIT_barong', imagePage: 'PAGE_barong', detail: 'A light, embroidered shirt of sheer fabric, worn untucked as formal dress by men.' },
{ name: 'Maria Clara and terno', region: 'Lowland towns', image: ternos, imageCredit: 'CREDIT_ternos', imagePage: 'PAGE_ternos', detail: 'A long skirt and fine blouse; the later terno is known for its tall butterfly sleeves.' },
{ name: 'Malong', region: 'Mindanao', image: malong, imageCredit: 'CREDIT_malong', imagePage: 'PAGE_malong', detail: 'A wide tube of cloth worn by Muslim Filipinos as skirt, shawl or wrap.' },
];
