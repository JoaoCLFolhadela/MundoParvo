import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import huaso from './dress/huaso.jpg';
import china from './dress/china.jpg';
import mapuche from './dress/mapuche.jpg';

export const dress: Dress[] = [
{ name: 'Huaso outfit', region: 'Central Chile', image: huaso, imageCredit: 'Toni Frissell, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Gauchowheat_edit2.jpg', detail: 'A flat-brimmed hat, short jacket or striped poncho, and long spurs.' },
{ name: 'China dress', region: 'Central Chile', image: china, imageCredit: 'Osmar Valdebenito, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Cueca_en_La_Moneda.jpg', detail: 'The flowered, full-skirted dress worn to dance the cueca.' },
{ name: 'Mapuche dress', region: 'Araucanía', image: mapuche, imageCredit: 'CREDIT_mapuche', imagePage: 'PAGE_mapuche', detail: 'A dark wrapped gown with shining silver jewellery for women; woven ponchos for men.' },
];
