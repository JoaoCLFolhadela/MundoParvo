import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kita from './dress/kita.jpg';
import boubou from './dress/boubou.jpg';
import zaouli from './dress/zaouli.jpg';

export const dress: Dress[] = [
{ name: 'Kita cloth', region: 'The Akan south and centre', image: kita, imageCredit: 'Bottracker, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kent_wove.jpg', detail: 'Bright woven strips sewn into a large wrap, worn draped for weddings and ceremonies.' },
{ name: 'Grand boubou', region: 'The Malinké and Dioula north', image: boubou, imageCredit: 'Neverdie225, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Le_port_du_Boubou_et_chapeau_traditionnel_en_pays_Yacouba.JPG', detail: 'A wide, flowing embroidered robe worn with a cap, especially for Friday prayers and feasts.' },
{ name: 'Zaouli costume', region: 'Guro country, central west', image: zaouli, imageCredit: 'Zenman, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Cizaouli.jpg', detail: 'A painted mask, bright fabric and fibre fringes for a dance of very fast footwork.' },
];
