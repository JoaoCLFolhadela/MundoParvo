import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import abomey from './heritage/abomey.jpg';
import koutammakou from './heritage/koutammakou.jpg';
import pendjari from './heritage/pendjari.jpg';
import ganvie from './heritage/ganvie.jpg';
import ouidah from './heritage/ouidah.jpg';
import royalPalaceOfPortoNovo from './heritage/royal-palace-of-porto-novo.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'Benin has three World Heritage sites. The other cards are well-known places that are not inscribed.', source: { name: 'UNESCO World Heritage Centre: Benin', url: 'https://whc.unesco.org/en/statesparties/bj' }, sites: [
{ name: 'Royal Palaces of Abomey', place: 'Zou', inscribed: '1985', image: abomey, imageCredit: 'Joachim Huber, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Abomey_2006_1.jpg', detail: 'Earthen palaces of the kings of Dahomey, decorated with painted reliefs.', wiki: 'https://en.wikipedia.org/wiki/Royal_Palaces_of_Abomey' },
{ name: 'Koutammakou, the Land of the Batammariba', place: 'Atakora, shared with Togo', inscribed: '2023', image: koutammakou, imageCredit: 'Erik Kristensen, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Togo_Taberma_house_02.jpg', detail: 'Mud tower houses that are both home and shrine; the Benin part was added in 2023.', wiki: 'https://en.wikipedia.org/wiki/Koutammakou' },
{ name: 'W-Arly-Pendjari Complex', place: 'North, shared with Niger and Burkina Faso', inscribed: '2017', image: pendjari, imageCredit: 'Marc Auer, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Elephants_Pendjari_National_Park.jpg', detail: 'A great block of savanna and river forest with elephants, lions and cheetahs.', wiki: 'https://en.wikipedia.org/wiki/W%E2%80%93Arly%E2%80%93Pendjari_Complex' },
{ name: 'Ganvié', place: 'Lake Nokoué', inscribed: 'Not inscribed', image: ganvie, imageCredit: 'jbdodane, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ganvi%C3%A9_fishing_village_on_stilts_in_Benin_(10282059623)_(2).jpg', detail: 'A town on stilts in the lagoon, where people move about by canoe.', wiki: 'https://en.wikipedia.org/wiki/Ganvie' },
{ name: 'Door of No Return', place: 'Ouidah', inscribed: 'Not inscribed', image: ouidah, imageCredit: 'Francisco Anzola, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Door_of_no_return.jpg', detail: 'A memorial arch on the beach where captives were shipped to the Americas.', wiki: 'https://en.wikipedia.org/wiki/Ouidah' },
{ name: 'Royal Palace of Porto-Novo', place: 'Porto-Novo', inscribed: 'Not inscribed', image: royalPalaceOfPortoNovo, imageCredit: 'Adoscam, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Musee_Honm%C3%A8_de_Porto-Novo_au_B%C3%A9nin.jpg', detail: 'The old palace of the Porto-Novo kings, now a museum.', wiki: 'https://en.wikipedia.org/wiki/Porto-Novo' },
] };
