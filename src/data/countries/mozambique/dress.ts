import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import capulana from './dress/capulana.jpg';
import tufo from './dress/tufo.jpg';
import mapiko from './dress/mapiko.jpg';

export const dress: Dress[] = [
{ name: 'Capulana', region: 'The whole country', image: capulana, imageCredit: 'Steve Evans from Citizen of the World, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Mozambique_01200_(5054130545).jpg', detail: 'A bright printed cloth wrapped as a skirt or dress, often with a headscarf, and also used to carry babies.' },
{ name: 'Tufo dance dress', region: 'Nampula and the northern coast', image: tufo, imageCredit: 'JCPBFerreira, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Tofo_Danse_-_2.jpg', detail: 'Women dancers wear matching capulanas, blouses, headscarves and jewellery.' },
{ name: 'Mapiko costume', region: 'The Makonde of Cabo Delgado', image: mapiko, imageCredit: 'Ethan Doyle White, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Mapiko_Lapiko_Mask_(2)_in_the_National_Ethnographic_Museum,_Warsaw.jpg', detail: 'A carved wooden mask and layers of cloth that hide the dancer completely.' },
];
