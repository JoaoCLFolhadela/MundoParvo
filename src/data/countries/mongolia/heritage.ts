import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import orkhon from './heritage/orkhon.jpg';
import uvs from './heritage/uvs.jpg';
import altai from './heritage/altai.jpg';
import burkhan from './heritage/burkhan.jpg';
import dauria from './heritage/dauria.jpg';
import deerstones from './heritage/deerstones.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 7, source: { name: 'Wikipedia: List of World Heritage Sites in Mongolia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Mongolia' }, sites: [
{ name: 'Uvs Nuur Basin', place: 'Northwest, shared with Russia', inscribed: '2003', image: uvs, imageCredit: '', imagePage: '', detail: 'A salt lake basin with desert, steppe, forest and snow close together.', wiki: 'https://en.wikipedia.org/wiki/Uvs_Lake' },
{ name: 'Orkhon Valley Cultural Landscape', place: 'Arkhangai and Övörkhangai', inscribed: '2004', image: orkhon, imageCredit: '', imagePage: '', detail: 'Pastures along the river with Turkic monuments, the ruins of Karakorum and the Erdene Zuu monastery.', wiki: 'https://en.wikipedia.org/wiki/Orkhon_Valley' },
{ name: 'Petroglyphic Complexes of the Mongolian Altai', place: 'Bayan-Ölgii', inscribed: '2011', image: altai, imageCredit: '', imagePage: '', detail: 'Rock carvings tracing thousands of years from hunting to herding.', wiki: 'https://en.wikipedia.org/wiki/Petroglyphic_Complexes_of_the_Mongolian_Altai' },
{ name: 'Great Burkhan Khaldun Mountain', place: 'Khentii', inscribed: '2015', image: burkhan, imageCredit: '', imagePage: '', detail: 'A sacred mountain tied to the youth of Chinggis Khaan.', wiki: 'https://en.wikipedia.org/wiki/Burkhan_Khaldun' },
{ name: 'Landscapes of Dauria', place: 'Dornod, shared with Russia', inscribed: '2017', image: dauria, imageCredit: '', imagePage: '', detail: 'Steppe and wetlands where gazelles migrate and rare birds nest.', wiki: 'https://en.wikipedia.org/wiki/Landscapes_of_Dauria' },
{ name: 'Deer Stone Monuments', place: 'Central and northern Mongolia', inscribed: '2023', image: deerstones, imageCredit: '', imagePage: '', detail: 'Standing stones of the Bronze Age carved with flying stags.', wiki: 'https://en.wikipedia.org/wiki/Deer_stone' },
] };
