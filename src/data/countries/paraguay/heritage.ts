import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import trinidad from './heritage/trinidad.jpg';
import panteon from './heritage/panteon.jpg';
import palacio from './heritage/palacio.jpg';
import caacupe from './heritage/caacupe.jpg';
import itaipu from './heritage/itaipu.jpg';
import monday from './heritage/monday.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 1, note: 'Paraguay has one World Heritage site. The other cards are well-known landmarks that are not inscribed.', source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/py' }, sites: [
{ name: 'Jesuit Missions of Trinidad and Jesús', place: 'Itapúa', inscribed: '1993', image: trinidad, imageCredit: 'CREDIT_trinidad', imagePage: 'PAGE_trinidad', detail: 'Red stone ruins of two mission towns where Jesuits and Guarani lived in the 1700s.', wiki: 'https://en.wikipedia.org/wiki/Jesuit_Missions_of_La_Sant%C3%ADsima_Trinidad_de_Paran%C3%A1_and_Jes%C3%BAs_de_Tavarang%C3%BCe' },
{ name: 'National Pantheon of the Heroes', place: 'Asunción', inscribed: 'Not inscribed', image: panteon, imageCredit: 'CREDIT_panteon', imagePage: 'PAGE_panteon', detail: 'A domed chapel that holds the remains of national heroes.', wiki: 'https://en.wikipedia.org/wiki/National_Pantheon_of_the_Heroes' },
{ name: 'Palace of the López', place: 'Asunción', inscribed: 'Not inscribed', image: palacio, imageCredit: 'CREDIT_palacio', imagePage: 'PAGE_palacio', detail: 'The 19th-century palace by the bay that serves as seat of government.', wiki: 'https://en.wikipedia.org/wiki/Palacio_de_los_L%C3%B3pez' },
{ name: 'Basilica of Caacupé', place: 'Cordillera', inscribed: 'Not inscribed', image: caacupe, imageCredit: 'CREDIT_caacupe', imagePage: 'PAGE_caacupe', detail: 'The national shrine, where huge crowds walk each December.', wiki: 'https://en.wikipedia.org/wiki/Caacup%C3%A9' },
{ name: 'Itaipu Dam', place: 'Alto Paraná', inscribed: 'Not inscribed', image: itaipu, imageCredit: 'CREDIT_itaipu', imagePage: 'PAGE_itaipu', detail: 'One of the largest power plants in the world, shared with Brazil.', wiki: 'https://en.wikipedia.org/wiki/Itaipu_Dam' },
{ name: 'Monday Falls', place: 'Presidente Franco', inscribed: 'Not inscribed', image: monday, imageCredit: 'CREDIT_monday', imagePage: 'PAGE_monday', detail: 'A broad wall of falling water in the forest near Ciudad del Este.', wiki: 'https://en.wikipedia.org/wiki/Monday_Falls' },
] };
