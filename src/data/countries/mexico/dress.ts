import type { Dress } from '../../types';
import huipil from './dress/huipil.jpg';
import charro from './dress/charro.jpg';
import poblana from './dress/poblana.jpg';
import rebozo from './dress/rebozo.jpg';
import sarape from './dress/sarape.jpg';
import quechquemitl from './dress/quechquemitl.jpg';

export const dress: Dress[] = [
{ name: 'Huipil', region: 'Southern and central Mexico', image: huipil, imageCredit: 'Hans Gadow, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Embroidered_%22Huipiles%22_Tlapaneca_Tribe.png', detail: 'A loose tunic, often richly woven or embroidered, worn by Indigenous women.', wiki: 'https://en.wikipedia.org/wiki/Huipil' },
{ name: 'Charro suit', region: 'Jalisco and the centre-west', image: charro, imageCredit: 'México en Fotos, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:CharroMexicano2115.jpg', detail: 'The horseman’s fitted suit with silver ornaments and a wide hat, also worn by mariachis.', wiki: 'https://en.wikipedia.org/wiki/Charro' },
{ name: 'China poblana', region: 'Puebla', image: poblana, imageCredit: 'Carl Nebel, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Poblanas.jpg', detail: 'An embroidered white blouse and a sequinned skirt, a national dance costume.', wiki: 'https://en.wikipedia.org/wiki/China_poblana' },
{ name: 'Rebozo', region: 'Across the country', image: rebozo, imageCredit: 'Juan Rodríguez Juárez, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Dama_con_rebozo,_Juan_Rodr%C3%ADguez_Ju%C3%A1rez.jpg', detail: 'A long woven shawl used for warmth and to carry babies.', wiki: 'https://en.wikipedia.org/wiki/Rebozo' },
{ name: 'Sarape', region: 'Coahuila and the highlands', image: sarape, imageCredit: 'Unknown Navajo weaver, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Sarape_1850.jpg', detail: 'A bright striped blanket worn over the shoulders.', wiki: 'https://en.wikipedia.org/wiki/Serape' },
{ name: 'Quechquemitl', region: 'Central and eastern highlands', image: quechquemitl, imageCredit: 'Makeyourself at English Wikipedia, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Quezquemetl.jpg', detail: 'A pointed shoulder cape of pre-Hispanic origin.', wiki: 'https://en.wikipedia.org/wiki/Quechquemitl' }
];
