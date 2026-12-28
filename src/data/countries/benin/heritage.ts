import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import abomey from './heritage/abomey.jpg';
import koutammakou from './heritage/koutammakou.jpg';
import pendjari from './heritage/pendjari.jpg';
import ganvie from './heritage/ganvie.jpg';
import ouidah from './heritage/ouidah.jpg';
import portonovo from './heritage/portonovo.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'Benin has three World Heritage sites. The other cards are well-known places that are not inscribed.', source: { name: 'UNESCO World Heritage Centre: Benin', url: 'https://whc.unesco.org/en/statesparties/bj' }, sites: [
{ name: 'Royal Palaces of Abomey', place: 'Zou', inscribed: '1985', image: abomey, imageCredit: 'CREDIT_abomey', imagePage: 'PAGE_abomey', detail: 'Earthen palaces of the kings of Dahomey, decorated with painted reliefs.', wiki: 'https://en.wikipedia.org/wiki/Royal_Palaces_of_Abomey' },
{ name: 'Koutammakou, the Land of the Batammariba', place: 'Atakora, shared with Togo', inscribed: '2023', image: koutammakou, imageCredit: 'CREDIT_koutammakou', imagePage: 'PAGE_koutammakou', detail: 'Mud tower houses that are both home and shrine; the Benin part was added in 2023.', wiki: 'https://en.wikipedia.org/wiki/Koutammakou' },
{ name: 'W-Arly-Pendjari Complex', place: 'North, shared with Niger and Burkina Faso', inscribed: '2017', image: pendjari, imageCredit: 'CREDIT_pendjari', imagePage: 'PAGE_pendjari', detail: 'A great block of savanna and river forest with elephants, lions and cheetahs.', wiki: 'https://en.wikipedia.org/wiki/W%E2%80%93Arly%E2%80%93Pendjari_Complex' },
{ name: 'Ganvié', place: 'Lake Nokoué', inscribed: 'Not inscribed', image: ganvie, imageCredit: 'CREDIT_ganvie', imagePage: 'PAGE_ganvie', detail: 'A town on stilts in the lagoon, where people move about by canoe.', wiki: 'https://en.wikipedia.org/wiki/Ganvie' },
{ name: 'Door of No Return', place: 'Ouidah', inscribed: 'Not inscribed', image: ouidah, imageCredit: 'CREDIT_ouidah', imagePage: 'PAGE_ouidah', detail: 'A memorial arch on the beach where captives were shipped to the Americas.', wiki: 'https://en.wikipedia.org/wiki/Ouidah' },
{ name: 'Royal Palace of Porto-Novo', place: 'Porto-Novo', inscribed: 'Not inscribed', image: portonovo, imageCredit: 'CREDIT_portonovo', imagePage: 'PAGE_portonovo', detail: 'The old palace of the Porto-Novo kings, now a museum.', wiki: 'https://en.wikipedia.org/wiki/Porto-Novo' },
] };
