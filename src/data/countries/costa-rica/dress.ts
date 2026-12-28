import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import campesina from './dress/campesina.jpg';
import campesino from './dress/campesino.jpg';
import limon from './dress/limon.jpg';

export const dress: Dress[] = [
{ name: 'Campesina dress', region: 'Guanacaste and the Central Valley', image: campesina, imageCredit: 'CREDIT_campesina', imagePage: 'PAGE_campesina', detail: 'A white ruffled blouse and a wide bright skirt, swirled in folk dances.' },
{ name: 'Campesino outfit', region: 'Guanacaste', image: campesino, imageCredit: 'CREDIT_campesino', imagePage: 'PAGE_campesino', detail: 'White shirt, dark trousers, red sash or neckerchief and a straw hat.' },
{ name: 'Limón carnival costume', region: 'Limón', image: limon, imageCredit: 'CREDIT_limon', imagePage: 'PAGE_limon', detail: 'Feathers, sequins and bright colour for the Afro-Caribbean carnival.' },
];
