import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import panteon from './heritage/panteon.jpg';
import palacio from './heritage/palacio.jpg';
import caacupe from './heritage/caacupe.jpg';
import itaipu from './heritage/itaipu.jpg';
import monday from './heritage/monday.jpg';
import jesuitMissionsOfTrinidadAndJesus from './heritage/jesuit-missions-of-trinidad-and-jesus.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 1, note: 'Paraguay has one World Heritage site. The other cards are well-known landmarks that are not inscribed.', source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/py' }, sites: [
{ name: 'Jesuit Missions of Trinidad and Jesús', place: 'Itapúa', inscribed: '1993', image: jesuitMissionsOfTrinidadAndJesus, imageCredit: 'Josep M. Gracia, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Bell_tower_of_the_old_church_at_La_Sant%C3%ADsima_Trinidad_de_Paran%C3%A1,_Paraguay.jpg', detail: 'Red stone ruins of two mission towns where Jesuits and Guarani lived in the 1700s.', wiki: 'https://en.wikipedia.org/wiki/Jesuit_Missions_of_La_Sant%C3%ADsima_Trinidad_de_Paran%C3%A1_and_Jes%C3%BAs_de_Tavarang%C3%BCe' },
{ name: 'National Pantheon of the Heroes', place: 'Asunción', inscribed: 'Not inscribed', image: panteon, imageCredit: 'Felipe Antonio, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:ASUNCION_PANTEON_NACIONAL_DE_LOS_H%C3%89ROES.jpg', detail: 'A domed chapel that holds the remains of national heroes.', wiki: 'https://en.wikipedia.org/wiki/National_Pantheon_of_the_Heroes' },
{ name: 'Palace of the López', place: 'Asunción', inscribed: 'Not inscribed', image: palacio, imageCredit: 'MosheA, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Palacio_de_los_L%C3%B3pez_Asunci%C3%B3n_1.jpg', detail: 'The 19th-century palace by the bay that serves as seat of government.', wiki: 'https://en.wikipedia.org/wiki/Palacio_de_los_L%C3%B3pez' },
{ name: 'Basilica of Caacupé', place: 'Cordillera', inscribed: 'Not inscribed', image: caacupe, imageCredit: 'Signals, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Caacupe.JPG', detail: 'The national shrine, where huge crowds walk each December.', wiki: 'https://en.wikipedia.org/wiki/Caacup%C3%A9' },
{ name: 'Itaipu Dam', place: 'Alto Paraná', inscribed: 'Not inscribed', image: itaipu, imageCredit: 'Jonas de Carvalho, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Itaipu_geral.jpg', detail: 'One of the largest power plants in the world, shared with Brazil.', wiki: 'https://en.wikipedia.org/wiki/Itaipu_Dam' },
{ name: 'Monday Falls', place: 'Presidente Franco', inscribed: 'Not inscribed', image: monday, imageCredit: 'Cverascuderi, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Saltos_del_Monday.jpg', detail: 'A broad wall of falling water in the forest near Ciudad del Este.', wiki: 'https://en.wikipedia.org/wiki/Monday_Falls' },
] };
