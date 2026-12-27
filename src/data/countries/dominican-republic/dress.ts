import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import merengue from './dress/merengue.jpg';
import chacabana from './dress/chacabana.jpg';
import cojuelo from './dress/cojuelo.jpg';

export const dress: Dress[] = [
{ name: 'Merengue dress', region: 'Across the country', image: merengue, imageCredit: 'CREDIT_merengue', imagePage: 'PAGE_merengue', detail: 'A full, ruffled skirt and fitted or off-shoulder blouse, often in red, white and blue, worn to dance on feast days.' },
{ name: 'Chacabana', region: 'Across the country', image: chacabana, imageCredit: 'CREDIT_chacabana', imagePage: 'PAGE_chacabana', detail: 'A light pleated shirt worn outside the trousers, smart enough for weddings in the heat.' },
{ name: 'Diablo Cojuelo', region: 'La Vega', image: cojuelo, imageCredit: 'CREDIT_cojuelo', imagePage: 'PAGE_cojuelo', detail: 'The limping devil of carnival: a horned mask, a bright suit with cape and bells, and an inflated bladder for swatting bystanders.' },
];
