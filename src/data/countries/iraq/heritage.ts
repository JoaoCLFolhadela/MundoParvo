import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import hatra from './heritage/hatra.jpg';
import ashur from './heritage/ashur.jpg';
import samarra from './heritage/samarra.jpg';
import erbil from './heritage/erbil.jpg';
import ahwar from './heritage/ahwar.jpg';
import babylon from './heritage/babylon.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 6, source: { name: 'Wikipedia: List of World Heritage Sites in Iraq', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Iraq' }, sites: [
{ name: 'Hatra', place: 'Nineveh', inscribed: '1985', image: hatra, imageCredit: 'CREDIT_hatra', imagePage: 'PAGE_hatra', detail: 'A walled caravan city of the Parthian age with great stone temples.', wiki: 'https://en.wikipedia.org/wiki/Hatra' },
{ name: 'Ashur (Qal’at Sherqat)', place: 'Salah al-Din', inscribed: '2003', image: ashur, imageCredit: 'CREDIT_ashur', imagePage: 'PAGE_ashur', detail: 'The first capital and holy city of Assyria, on the Tigris.', wiki: 'https://en.wikipedia.org/wiki/Assur' },
{ name: 'Samarra Archaeological City', place: 'Salah al-Din', inscribed: '2007', image: samarra, imageCredit: 'CREDIT_samarra', imagePage: 'PAGE_samarra', detail: 'Remains of a vast Abbasid capital, with its spiral minaret.', wiki: 'https://en.wikipedia.org/wiki/Samarra_Archaeological_City' },
{ name: 'Erbil Citadel', place: 'Erbil', inscribed: '2014', image: erbil, imageCredit: 'CREDIT_erbil', imagePage: 'PAGE_erbil', detail: 'A walled town on a high mound, lived on for thousands of years.', wiki: 'https://en.wikipedia.org/wiki/Citadel_of_Erbil' },
{ name: 'The Ahwar of Southern Iraq', place: 'Southern Iraq', inscribed: '2016', image: ahwar, imageCredit: 'CREDIT_ahwar', imagePage: 'PAGE_ahwar', detail: 'Marshlands together with the sites of Uruk, Ur and Eridu.', wiki: 'https://en.wikipedia.org/wiki/Mesopotamian_Marshes' },
{ name: 'Babylon', place: 'Babil', inscribed: '2019', image: babylon, imageCredit: 'CREDIT_babylon', imagePage: 'PAGE_babylon', detail: 'The great Mesopotamian city of Hammurabi and Nebuchadnezzar.', wiki: 'https://en.wikipedia.org/wiki/Babylon' },
] };
