import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import hatra from './heritage/hatra.jpg';
import ashur from './heritage/ashur.jpg';
import samarra from './heritage/samarra.jpg';
import erbil from './heritage/erbil.jpg';
import ahwar from './heritage/ahwar.jpg';
import babylon from './heritage/babylon.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 6, source: { name: 'Wikipedia: List of World Heritage Sites in Iraq', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Iraq' }, sites: [
{ name: 'Hatra', place: 'Nineveh', inscribed: '1985', image: hatra, imageCredit: 'Husseinal-mauktar, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:%D8%A7%D8%AB%D8%A7%D8%B1_%D8%A7%D9%84%D8%AD%D8%B6%D8%B1.jpg', detail: 'A walled caravan city of the Parthian age with great stone temples.', wiki: 'https://en.wikipedia.org/wiki/Hatra' },
{ name: 'Ashur (Qal’at Sherqat)', place: 'Salah al-Din', inscribed: '2003', image: ashur, imageCredit: 'Fakhri Mahmood, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ziqqurat_Ashur_and_Ashur_city_walls.jpg', detail: 'The first capital and holy city of Assyria, on the Tigris.', wiki: 'https://en.wikipedia.org/wiki/Assur' },
{ name: 'Samarra Archaeological City', place: 'Salah al-Din', inscribed: '2007', image: samarra, imageCredit: 'Abdulmomen Laith Mahmoud ( عبدالمؤمن ليث محمود ), CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:%D8%B5%D9%88%D8%B1%D9%87_%D9%81%D9%8A_%D8%A7%D8%AC%D9%88%D8%A7%D8%A1_%D9%85%D8%B7%D8%B1%D9%8A%D9%87_%D9%84%D9%84%D9%85%D8%A3%D8%B0%D9%86%D9%87_%D8%A7%D9%84%D9%85%D9%84%D9%88%D9%8A%D9%87_%D9%81%D9%8A_%D8%B3%D8%A7%D9%85%D8%B1%D8%A7%D8%A1_%D8%A7%D9%84%D8%B9%D8%B1%D8%A7%D9%82.jpg', detail: 'Remains of a vast Abbasid capital, with its spiral minaret.', wiki: 'https://en.wikipedia.org/wiki/Samarra_Archaeological_City' },
{ name: 'Erbil Citadel', place: 'Erbil', inscribed: '2014', image: erbil, imageCredit: 'jan kurdistani, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Hawler_Castle.jpg', detail: 'A walled town on a high mound, lived on for thousands of years.', wiki: 'https://en.wikipedia.org/wiki/Citadel_of_Erbil' },
{ name: 'The Ahwar of Southern Iraq', place: 'Southern Iraq', inscribed: '2016', image: ahwar, imageCredit: 'Unknown author Unknown author, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Chibaish_Marches,_Iraq_-_An_Nasiriyah.jpg', detail: 'Marshlands together with the sites of Uruk, Ur and Eridu.', wiki: 'https://en.wikipedia.org/wiki/Mesopotamian_Marshes' },
{ name: 'Babylon', place: 'Babil', inscribed: '2019', image: babylon, imageCredit: 'David Stanley, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ishtar_Gate.jpg', detail: 'The great Mesopotamian city of Hammurabi and Nebuchadnezzar.', wiki: 'https://en.wikipedia.org/wiki/Babylon' },
] };
