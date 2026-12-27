import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import capulana from './dress/capulana.jpg';
import tufo from './dress/tufo.jpg';
import mapiko from './dress/mapiko.jpg';

export const dress: Dress[] = [
{ name: 'Capulana', region: 'The whole country', image: capulana, imageCredit: 'CREDIT_capulana', imagePage: 'PAGE_capulana', detail: 'A bright printed cloth wrapped as a skirt or dress, often with a headscarf, and also used to carry babies.' },
{ name: 'Tufo dance dress', region: 'Nampula and the northern coast', image: tufo, imageCredit: 'CREDIT_tufo', imagePage: 'PAGE_tufo', detail: 'Women dancers wear matching capulanas, blouses, headscarves and jewellery.' },
{ name: 'Mapiko costume', region: 'The Makonde of Cabo Delgado', image: mapiko, imageCredit: 'CREDIT_mapiko', imagePage: 'PAGE_mapiko', detail: 'A carved wooden mask and layers of cloth that hide the dancer completely.' },
];
