import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import rapanui from './heritage/rapanui.jpg';
import chiloe from './heritage/chiloe.jpg';
import valparaiso from './heritage/valparaiso.jpg';
import humberstone from './heritage/humberstone.jpg';
import sewell from './heritage/sewell.jpg';
import chinchorro from './heritage/chinchorro.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 7, source: { name: 'Wikipedia: List of World Heritage Sites in Chile', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Chile' }, sites: [
{ name: 'Rapa Nui National Park', place: 'Easter Island', inscribed: '1995', image: rapanui, imageCredit: 'CREDIT_rapanui', imagePage: 'PAGE_rapanui', detail: 'Hundreds of giant stone moai carved by the island’s Polynesian people.', wiki: 'https://en.wikipedia.org/wiki/Rapa_Nui_National_Park' },
{ name: 'Churches of Chiloé', place: 'Los Lagos', inscribed: '2000', image: chiloe, imageCredit: 'CREDIT_chiloe', imagePage: 'PAGE_chiloe', detail: 'Sixteen wooden churches built with the skills of boat builders.', wiki: 'https://en.wikipedia.org/wiki/Churches_of_Chilo%C3%A9' },
{ name: 'Historic Quarter of Valparaíso', place: 'Valparaíso', inscribed: '2003', image: valparaiso, imageCredit: 'CREDIT_valparaiso', imagePage: 'PAGE_valparaiso', detail: 'A port of painted houses and old lifts climbing steep hills.', wiki: 'https://en.wikipedia.org/wiki/Valpara%C3%ADso' },
{ name: 'Humberstone and Santa Laura Saltpeter Works', place: 'Tarapacá', inscribed: '2005', image: humberstone, imageCredit: 'CREDIT_humberstone', imagePage: 'PAGE_humberstone', detail: 'Ghost towns from the nitrate boom in the desert.', wiki: 'https://en.wikipedia.org/wiki/Humberstone_and_Santa_Laura_Saltpeter_Works' },
{ name: 'Sewell Mining Town', place: 'O’Higgins', inscribed: '2006', image: sewell, imageCredit: 'CREDIT_sewell', imagePage: 'PAGE_sewell', detail: 'A copper town of stairways and bright wooden blocks high in the Andes.', wiki: 'https://en.wikipedia.org/wiki/Sewell,_Chile' },
{ name: 'Chinchorro Settlements and Mummies', place: 'Arica y Parinacota', inscribed: '2021', image: chinchorro, imageCredit: 'CREDIT_chinchorro', imagePage: 'PAGE_chinchorro', detail: 'Fishing people who made artificial mummies some 7,000 years ago.', wiki: 'https://en.wikipedia.org/wiki/Chinchorro_mummies' },
] };
