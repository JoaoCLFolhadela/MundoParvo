import type { Dress } from '../../types';
import huipil from './dress/huipil.jpg';
import charro from './dress/charro.jpg';
import poblana from './dress/poblana.jpg';

export const dress: Dress[] = [
{ name: 'Huipil', region: 'Southern and central Mexico', image: huipil, imageCredit: 'Unknown author Unknown author, CC BY-SA 3.0, edges extended', imagePage: 'https://commons.wikimedia.org/wiki/File:Huipil-_Stichting_Nationaal_Museum_van_Wereldculturen_-_RV-5075-75.jpg', detail: 'A loose tunic, often richly woven or embroidered, worn by Indigenous women.', wiki: 'https://en.wikipedia.org/wiki/Huipil' },
{ name: 'Charro suit', region: 'Jalisco and the centre-west', image: charro, imageCredit: 'México en Fotos, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:CharroMexicano2115.jpg', detail: 'The horseman’s fitted suit with silver ornaments and a wide hat, also worn by mariachis.', wiki: 'https://en.wikipedia.org/wiki/Charro' },
{ name: 'China poblana', region: 'Puebla', image: poblana, imageCredit: 'Carl Nebel, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Poblanas.jpg', detail: 'An embroidered white blouse and a sequinned skirt, a national dance costume.', wiki: 'https://en.wikipedia.org/wiki/China_poblana' }
];
