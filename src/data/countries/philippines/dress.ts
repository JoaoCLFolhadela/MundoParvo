import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import barong from './dress/barong.jpg';
import ternos from './dress/ternos.jpg';
import malong from './dress/malong.jpg';

export const dress: Dress[] = [
{ name: 'Barong Tagalog', region: 'Nationwide', image: barong, imageCredit: 'Irvin Parco Sto. Tomas, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Barong_made_of_pi%C3%B1a_fabric_displayed_at_the_National_Museum_in_the_Philippines.jpg', detail: 'A light, embroidered shirt of sheer fabric, worn untucked as formal dress by men.' },
{ name: 'Maria Clara and terno', region: 'Lowland towns', image: ternos, imageCredit: 'Underwood & Underwood (Strohmeyer & Wyman, publishers, New Y, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Maria_Clara_Gown.jpg', detail: 'A long skirt and fine blouse; the later terno is known for its tall butterfly sleeves.' },
{ name: 'Malong', region: 'Mindanao', image: malong, imageCredit: 'BrokenSphere, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Parangal_Dance_Co._performing_Kappa_Malong_Malong_at_14th_AF-AFC_07.JPG', detail: 'A wide tube of cloth worn by Muslim Filipinos as skirt, shawl or wrap.' },
];
