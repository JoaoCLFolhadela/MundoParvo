import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import campesina from './dress/campesina.jpg';
import campesino from './dress/campesino.jpg';
import limon from './dress/limon.jpg';

export const dress: Dress[] = [
{ name: 'Campesina dress', region: 'Guanacaste and the Central Valley', image: campesina, imageCredit: 'WAvegetarian at English Wikipedia, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Stone_sphere.jpg', detail: 'A white ruffled blouse and a wide bright skirt, swirled in folk dances.' },
{ name: 'Campesino outfit', region: 'Guanacaste', image: campesino, imageCredit: '', imagePage: '', detail: 'White shirt, dark trousers, red sash or neckerchief and a straw hat.' },
{ name: 'Limón carnival costume', region: 'Limón', image: limon, imageCredit: 'AndSalx95, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Lim%C3%B3n_-_Panoramic_view_from_Downtown_Lim%C3%B3n.jpg', detail: 'Feathers, sequins and bright colour for the Afro-Caribbean carnival.' },
];
