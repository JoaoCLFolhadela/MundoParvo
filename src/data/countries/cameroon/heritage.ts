import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import dja from './heritage/dja.jpg';
import sangha from './heritage/sangha.jpg';
import mandara from './heritage/mandara.jpg';
import waza from './heritage/waza.jpg';
import lobe from './heritage/lobe.jpg';
import foumban from './heritage/foumban.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'Cameroon has three World Heritage sites. The other cards are well-known places that are not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Cameroon', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Cameroon' }, sites: [
{ name: 'Dja Faunal Reserve', place: 'East and South regions', inscribed: '1987', image: dja, imageCredit: 'Amcaja, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Dja_River_and_pirogue.JPG', detail: 'A large, barely disturbed rainforest almost ringed by the Dja river, home to gorillas and chimpanzees.', wiki: 'https://en.wikipedia.org/wiki/Dja_Faunal_Reserve' },
{ name: 'Sangha Trinational', place: 'East Region', inscribed: '2012', image: sangha, imageCredit: 'Thomas Breuer, CC BY 2.5', imagePage: 'https://commons.wikimedia.org/wiki/File:Loxodontacyclotis.jpg', detail: 'Joined national parks shared with two neighbours, with forest elephants and lowland gorillas.', wiki: 'https://en.wikipedia.org/wiki/Sangha_Trinational' },
{ name: 'Diy-Gid-Biy Cultural Landscape', place: 'Mandara Mountains', inscribed: '2025', image: mandara, imageCredit: '', imagePage: '', detail: 'Dry-stone enclosures and terraces in the mountains of the far north, tied to the Mafa people.', wiki: 'https://en.wikipedia.org/wiki/Diy-Gid-Biy_Cultural_Landscape_of_the_Mandara_Mountains' },
{ name: 'Waza National Park', place: 'Far North Region', inscribed: 'Not inscribed', image: waza, imageCredit: 'Mark Piazzi, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Korrigum_(Damaliscus_korrigum).jpg', detail: 'Savanna and flood plain with elephants, giraffes and many birds.', wiki: 'https://en.wikipedia.org/wiki/Waza_National_Park' },
{ name: 'Lobé Falls', place: 'Near Kribi', inscribed: 'Not inscribed', image: lobe, imageCredit: 'Unknown author, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Chutes_de_la_Lobe.jpg', detail: 'Waterfalls that drop from the forest straight into the Atlantic.', wiki: 'https://en.wikipedia.org/wiki/Lob%C3%A9_Falls' },
{ name: 'Foumban Royal Palace', place: 'West Region', inscribed: 'Not inscribed', image: foumban, imageCredit: 'Unknown author, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Bamun_sultan_palace.jpg', detail: 'The palace of the Bamum kings, now holding a museum.', wiki: 'https://en.wikipedia.org/wiki/Foumban_Royal_Palace' },
] };
