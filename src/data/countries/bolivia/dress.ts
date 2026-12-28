import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import cholita from './dress/cholita.jpg';
import tipoy from './dress/tipoy.jpg';
import chapaca from './dress/chapaca.jpg';

export const dress: Dress[] = [
{ name: 'Pollera and bowler hat', region: 'La Paz highlands', image: cholita, imageCredit: 'Melchior2006, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Cholita2013.jpg', detail: 'Layered skirts, a fringed shawl and a small bowler hat worn by Aymara and Quechua women.' },
{ name: 'Tipoy', region: 'Eastern lowlands', image: tipoy, imageCredit: '', imagePage: '', detail: 'A loose, light dress of the lowland peoples, now worn for dances and festivals.' },
{ name: 'Chapaca dress', region: 'Tarija', image: chapaca, imageCredit: 'Parallelepiped09, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:La_Ciudad_de_Tarija,_Bolivia.jpg', detail: 'Bright short pollera, embroidered blouse and flowers, worn at valley festivals.' },
];
