import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import copan from './heritage/copan.jpg';
import platano from './heritage/platano.jpg';
import comayagua from './heritage/comayagua.jpg';
import omoa from './heritage/omoa.jpg';
import gracias from './heritage/gracias.jpg';
import yojoa from './heritage/yojoa.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 2, note: 'Honduras has two World Heritage sites. The other cards are well-known places that are not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Honduras', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Honduras' }, sites: [
{ name: 'Maya Site of Copán', place: 'Copán', inscribed: '1980', image: copan, imageCredit: 'Adalberto Hernandez Vega from Copan Ruinas, Honduras, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Copan_sculpture.jpg', detail: 'Temples, plazas and finely carved stone monuments of a great Maya city.', wiki: 'https://en.wikipedia.org/wiki/Cop%C3%A1n' },
{ name: 'Río Plátano Biosphere Reserve', place: 'La Mosquitia', inscribed: '1982', image: platano, imageCredit: 'Marcio Martínez, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Cerro_Chachahuate.jpg', detail: 'Rainforest running from the mountains to the sea, home to native peoples and rare animals.', wiki: 'https://en.wikipedia.org/wiki/R%C3%ADo_Pl%C3%A1tano_Biosphere_Reserve' },
{ name: 'Old Comayagua', place: 'Comayagua', inscribed: 'Not inscribed', image: comayagua, imageCredit: 'Luis Alfredo Romero, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ciudad_de_Comayagua_collague.jpg', detail: 'The former capital, with a white cathedral and colonial squares.', wiki: 'https://en.wikipedia.org/wiki/Comayagua' },
{ name: 'Fortress of Omoa', place: 'Cortés', inscribed: 'Not inscribed', image: omoa, imageCredit: 'Luis Alfredo Romero, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:San_Fernando_de_Omoa_Fortress_walls.jpg', detail: 'A large Spanish coastal fort built against pirates and the British.', wiki: 'https://en.wikipedia.org/wiki/Fortaleza_de_San_Fernando_de_Omoa' },
{ name: 'Town of Gracias', place: 'Lempira', inscribed: 'Not inscribed', image: gracias, imageCredit: 'William Fish, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Iglesia_de_la_Merced_(288008760).jpg', detail: 'A quiet colonial town below the Celaque mountains, once seat of a Spanish court.', wiki: 'https://en.wikipedia.org/wiki/Gracias,_Lempira' },
{ name: 'Lake Yojoa', place: 'Central Honduras', inscribed: 'Not inscribed', image: yojoa, imageCredit: 'Frank Domínguez 15, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Yojoa_Lake.jpg', detail: 'The largest natural lake, ringed by hills, farms and many kinds of birds.', wiki: 'https://en.wikipedia.org/wiki/Lake_Yojoa' },
] };
