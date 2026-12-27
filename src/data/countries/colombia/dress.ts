import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import cumbia from './dress/cumbia.jpg';
import arriero from './dress/arriero.jpg';
import sanjuanero from './dress/sanjuanero.jpg';

export const dress: Dress[] = [
{ name: 'Cumbia pollera', region: 'The Caribbean coast', image: cumbia, imageCredit: 'Luis Pérez, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Bailando_Cumbia.jpg', detail: 'A wide, swirling skirt and flowers in the hair, danced with a partner in white and a woven hat.' },
{ name: 'Paisa muleteer dress', region: 'Antioquia and the coffee region', image: arriero, imageCredit: 'Benjamín de la Calle Muñoz (1869-1934), Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Arriero-Benjam%C3%ADn_de_la_Calle_Mu%C3%B1oz_(1869-1934).jpg', detail: 'Hat, poncho and a leather satchel called a carriel, as worn by the mule drivers.' },
{ name: 'Sanjuanero costume', region: 'Huila and Tolima', image: sanjuanero, imageCredit: 'Mendezma38, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Sanjuanero_Dance.jpg', detail: 'A skirt covered in appliqué flowers and a lace blouse, for the June festival dances.' },
];
