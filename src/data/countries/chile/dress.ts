import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import huaso from './dress/huaso.jpg';
import china from './dress/china.jpg';
import mapuche from './dress/mapuche.jpg';

export const dress: Dress[] = [
{ name: 'Huaso outfit', region: 'Central Chile', image: huaso, imageCredit: 'Unknown author, CC BY 2.5', imagePage: 'https://commons.wikimedia.org/wiki/File:Joven_de_Vicu%C3%B1a,_Chile,_vestido_de_huaso_para_las_celebraciones_conmemorativas_del_Combate_Naval_de_Iquique.jpg', detail: 'A flat-brimmed hat, short jacket or striped poncho, and long spurs.' },
{ name: 'China dress', region: 'Central Chile', image: china, imageCredit: 'Osmar Valdebenito, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Cueca_en_La_Moneda.jpg', detail: 'The flowered, full-skirted dress worn to dance the cueca.' },
{ name: 'Mapuche dress', region: 'Araucanía', image: mapuche, imageCredit: 'Desconocido - Revista En Viaje, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Joven_Mapuche_(1936).JPG', detail: 'A dark wrapped gown with shining silver jewellery for women; woven ponchos for men.' },
];
