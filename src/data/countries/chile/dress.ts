import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import huaso from './dress/huaso.jpg';
import china from './dress/china.jpg';
import mapuche from './dress/mapuche.jpg';

export const dress: Dress[] = [
{ name: 'Huaso outfit', region: 'Central Chile', image: huaso, imageCredit: 'CREDIT_huaso', imagePage: 'PAGE_huaso', detail: 'A flat-brimmed hat, short jacket or striped poncho, and long spurs.' },
{ name: 'China dress', region: 'Central Chile', image: china, imageCredit: 'CREDIT_china', imagePage: 'PAGE_china', detail: 'The flowered, full-skirted dress worn to dance the cueca.' },
{ name: 'Mapuche dress', region: 'Araucanía', image: mapuche, imageCredit: 'CREDIT_mapuche', imagePage: 'PAGE_mapuche', detail: 'A dark wrapped gown with shining silver jewellery for women; woven ponchos for men.' },
];
