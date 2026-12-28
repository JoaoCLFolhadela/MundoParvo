import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import portobelo from './heritage/portobelo.jpg';
import darien from './heritage/darien.jpg';
import amistad from './heritage/amistad.jpg';
import viejo from './heritage/viejo.jpg';
import coiba from './heritage/coiba.jpg';
import cruces from './heritage/cruces.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 6, source: { name: 'Wikipedia: List of World Heritage Sites in Panama', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Panama' }, sites: [
{ name: 'Fortifications of Portobelo and San Lorenzo', place: 'Colón', inscribed: '1980', image: portobelo, imageCredit: 'CREDIT_portobelo', imagePage: 'PAGE_portobelo', detail: 'Stone forts that guarded Spain’s treasure route on the Caribbean coast.', wiki: 'https://en.wikipedia.org/wiki/Portobelo,_Colón' },
{ name: 'Darién National Park', place: 'Darién', inscribed: '1981', image: darien, imageCredit: 'CREDIT_darien', imagePage: 'PAGE_darien', detail: 'A vast wild forest linking the wildlife of two continents.', wiki: 'https://en.wikipedia.org/wiki/Darién_National_Park' },
{ name: 'La Amistad and Talamanca Range', place: 'Shared with Costa Rica', inscribed: '1983', image: amistad, imageCredit: 'CREDIT_amistad', imagePage: 'PAGE_amistad', detail: 'Mountain forests rich in species found nowhere else.', wiki: 'https://en.wikipedia.org/wiki/La_Amistad_International_Park' },
{ name: 'Panamá Viejo and the Historic District', place: 'Panama City', inscribed: '1997', image: viejo, imageCredit: 'CREDIT_viejo', imagePage: 'PAGE_viejo', detail: 'The ruins of the first city and the old quarter that replaced it.', wiki: 'https://en.wikipedia.org/wiki/Panamá_Viejo' },
{ name: 'Coiba National Park', place: 'Veraguas', inscribed: '2005', image: coiba, imageCredit: 'CREDIT_coiba', imagePage: 'PAGE_coiba', detail: 'Islands and seas with sharks, whales and untouched forest.', wiki: 'https://en.wikipedia.org/wiki/Coiba' },
{ name: 'Colonial Transisthmian Route', place: 'Across the isthmus', inscribed: '2025', image: cruces, imageCredit: 'CREDIT_cruces', imagePage: 'PAGE_cruces', detail: 'The old trails and towns that carried goods between the two oceans.', wiki: 'https://en.wikipedia.org/wiki/Camino_de_Cruces' },
] };
