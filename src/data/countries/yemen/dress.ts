import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import futa from './dress/futa.jpg';
import sitara from './dress/sitara.jpg';
import madhalla from './dress/madhalla.jpg';

export const dress: Dress[] = [
{ name: 'Futa and jambiya', region: 'Northern highlands', image: futa, imageCredit: 'CREDIT_futa', imagePage: 'PAGE_futa', detail: 'A wrapped skirt or long shirt worn with a jacket, a head cloth and a curved dagger on a wide belt.' },
{ name: 'Sitara', region: 'Sanaa', image: sitara, imageCredit: 'CREDIT_sitara', imagePage: 'PAGE_sitara', detail: 'A large, brightly patterned cloth that older city custom wraps over a woman’s head and body.' },
{ name: 'Herder’s straw hat', region: 'Hadramawt', image: madhalla, imageCredit: 'CREDIT_madhalla', imagePage: 'PAGE_madhalla', detail: 'A very tall, pointed palm-straw hat worn by women tending goats, over black robes, to keep the head cool.' },
];
