import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import rapanui from './heritage/rapanui.jpg';
import chiloe from './heritage/chiloe.jpg';
import valparaiso from './heritage/valparaiso.jpg';
import humberstone from './heritage/humberstone.jpg';
import sewell from './heritage/sewell.jpg';
import chinchorro from './heritage/chinchorro.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 7, source: { name: 'Wikipedia: List of World Heritage Sites in Chile', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Chile' }, sites: [
{ name: 'Rapa Nui National Park', place: 'Easter Island', inscribed: '1995', image: rapanui, imageCredit: 'Ian Sewell, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ahu-Akivi-1.JPG', detail: 'Hundreds of giant stone moai carved by the island’s Polynesian people.', wiki: 'https://en.wikipedia.org/wiki/Rapa_Nui_National_Park' },
{ name: 'Churches of Chiloé', place: 'Los Lagos', inscribed: '2000', image: chiloe, imageCredit: 'Ik T from Kanagawa, Japan, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Church_in_Castro,_Chiloe,_Chile_(154115860).jpg', detail: 'Sixteen wooden churches built with the skills of boat builders.', wiki: 'https://en.wikipedia.org/wiki/Churches_of_Chilo%C3%A9' },
{ name: 'Historic Quarter of Valparaíso', place: 'Valparaíso', inscribed: '2003', image: valparaiso, imageCredit: 'Julia Sumangil, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Historic_Quarter_of_the_Seaport_City_of_Valpara%C3%ADso_04.jpg', detail: 'A port of painted houses and old lifts climbing steep hills.', wiki: 'https://en.wikipedia.org/wiki/Valpara%C3%ADso' },
{ name: 'Humberstone and Santa Laura Saltpeter Works', place: 'Tarapacá', inscribed: '2005', image: humberstone, imageCredit: 'rewbs.soal, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Humberstone.jpg', detail: 'Ghost towns from the nitrate boom in the desert.', wiki: 'https://en.wikipedia.org/wiki/Humberstone_and_Santa_Laura_Saltpeter_Works' },
{ name: 'Sewell Mining Town', place: 'O’Higgins', inscribed: '2006', image: sewell, imageCredit: 'Marcelo Páez Bermúdez, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Chile,_Sewell_en_nieve_(2959968911).jpg', detail: 'A copper town of stairways and bright wooden blocks high in the Andes.', wiki: 'https://en.wikipedia.org/wiki/Sewell,_Chile' },
{ name: 'Chinchorro Settlements and Mummies', place: 'Arica y Parinacota', inscribed: '2021', image: chinchorro, imageCredit: 'Daderot, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Chinchorro_mummy,_south_coast_of_Peru_or_north_coast_of_Chile,_5000-2000_BC_-_San_Diego_Museum_of_Man_-_DSC06921.JPG', detail: 'Fishing people who made artificial mummies some 7,000 years ago.', wiki: 'https://en.wikipedia.org/wiki/Chinchorro_mummies' },
] };
