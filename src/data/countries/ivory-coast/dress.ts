import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kita from './dress/kita.jpg';
import boubou from './dress/boubou.jpg';
import zaouli from './dress/zaouli.jpg';

export const dress: Dress[] = [
{ name: 'Kita cloth', region: 'The Akan south and centre', image: kita, imageCredit: 'CREDIT_kita', imagePage: 'PAGE_kita', detail: 'Bright woven strips sewn into a large wrap, worn draped for weddings and ceremonies.' },
{ name: 'Grand boubou', region: 'The Malinké and Dioula north', image: boubou, imageCredit: 'CREDIT_boubou', imagePage: 'PAGE_boubou', detail: 'A wide, flowing embroidered robe worn with a cap, especially for Friday prayers and feasts.' },
{ name: 'Zaouli costume', region: 'Guro country, central west', image: zaouli, imageCredit: 'CREDIT_zaouli', imagePage: 'PAGE_zaouli', detail: 'A painted mask, bright fabric and fibre fringes for a dance of very fast footwork.' },
];
