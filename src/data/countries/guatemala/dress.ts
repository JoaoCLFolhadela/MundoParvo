import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import huipil from './dress/huipil.jpg';
import todossantos from './dress/todossantos.jpg';
import tocoyal from './dress/tocoyal.jpg';

export const dress: Dress[] = [
{ name: 'Huipil and corte', region: 'The western highlands', image: huipil, imageCredit: 'CREDIT_huipil', imagePage: 'PAGE_huipil', detail: 'A woven, often embroidered blouse worn with a long wrapped skirt. Colours and patterns show the wearer’s town.' },
{ name: 'Todos Santos dress', region: 'Todos Santos Cuchumatán', image: todossantos, imageCredit: 'CREDIT_todossantos', imagePage: 'PAGE_todossantos', detail: 'Men wear red striped trousers, a striped shirt with a broad embroidered collar and a straw hat.' },
{ name: 'Tocoyal headdress', region: 'Santiago Atitlán', image: tocoyal, imageCredit: 'CREDIT_tocoyal', imagePage: 'PAGE_tocoyal', detail: 'A very long woven ribbon wound round the head into a wide halo.' },
];
