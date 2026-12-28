import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import merengue from './dress/merengue.jpg';
import chacabana from './dress/chacabana.jpg';
import cojuelo from './dress/cojuelo.jpg';

export const dress: Dress[] = [
{ name: 'Merengue dress', region: 'Across the country', image: merengue, imageCredit: 'Diego argento, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Dominicanos_en_Plaza_de_Mayo_de_Buenos_Aires,_Argentina.jpg', detail: 'A full, ruffled skirt and fitted or off-shoulder blouse, often in red, white and blue, worn to dance on feast days.' },
{ name: 'Chacabana', region: 'Across the country', image: chacabana, imageCredit: 'No machine-readable author provided. Maurice Marcellin~commo, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Guayaberas.jpg', detail: 'A light pleated shirt worn outside the trousers, smart enough for weddings in the heat.' },
{ name: 'Diablo Cojuelo', region: 'La Vega', image: cojuelo, imageCredit: 'No machine-readable author provided. Das Nili assumed (based, CC BY-SA 2.5', imagePage: 'https://commons.wikimedia.org/wiki/File:Carneval_La_Vega.jpg', detail: 'The limping devil of carnival: a horned mask, a bright suit with cape and bells, and an inflated bladder for swatting bystanders.' },
];
