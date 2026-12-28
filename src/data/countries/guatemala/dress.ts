import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import huipil from './dress/huipil.jpg';
import todossantos from './dress/todossantos.jpg';
import tocoyal from './dress/tocoyal.jpg';

export const dress: Dress[] = [
{ name: 'Huipil and corte', region: 'The western highlands', image: huipil, imageCredit: 'Daderot, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Huipil,_skirt,_belt_(c.1950),_shawl,_Ixil_Maya,_Nebaj,_mid_to_late_20th_century,_cotton_-_Textile_Museum_of_Canada_-_DSC01351.JPG', detail: 'A woven, often embroidered blouse worn with a long wrapped skirt. Colours and patterns show the wearer’s town.' },
{ name: 'Todos Santos dress', region: 'Todos Santos Cuchumatán', image: todossantos, imageCredit: 'Yves Picq http://veton.picq.fr, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Guatemala_todos_santos_2981a.jpg', detail: 'Men wear red striped trousers, a striped shirt with a broad embroidered collar and a straw hat.' },
{ name: 'Tocoyal headdress', region: 'Santiago Atitlán', image: tocoyal, imageCredit: 'Bjørn Christian Tørrissen, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Volcan-San-Pedro-Panorama.JPG', detail: 'A very long woven ribbon wound round the head into a wide halo.' },
];
