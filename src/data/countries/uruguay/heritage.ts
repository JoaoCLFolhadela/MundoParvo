import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import colonia from './heritage/colonia.jpg';
import fraybentos from './heritage/fraybentos.jpg';
import atlantida from './heritage/atlantida.jpg';
import rambla from './heritage/rambla.jpg';
import chamanga from './heritage/chamanga.jpg';
import isladeflores from './heritage/isladeflores.jpg';

const LIST = { name: 'Wikipedia: List of World Heritage Sites in Uruguay', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Uruguay' };

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'Three sites are listed. The other cards are places on the national tentative list (marked "Tentative list").', source: LIST, sites: [
{ name: 'Colonia del Sacramento', place: 'Colonia', inscribed: '1995', image: colonia, imageCredit: 'The original uploader was Leandro Palacios at Spanish Wikipe, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Colo_do_sac_1.jpg', detail: 'A town founded by the Portuguese in 1680, with cobbled lanes and old walls facing Buenos Aires.', wiki: 'https://en.wikipedia.org/wiki/Colonia_del_Sacramento' },
{ name: 'Fray Bentos Industrial Landscape', place: 'Río Negro', inscribed: '2015', image: fraybentos, imageCredit: 'Elbetobm, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Envasadora_de_Corned_beef_-_Frigorifico_Anglo_-_Fray_Bentos_-_Rio_Negro_-_Uruguay.JPG', detail: 'A great meat works that shipped tinned and frozen beef to Europe, with its port and workers’ housing.', wiki: 'https://en.wikipedia.org/wiki/Fray_Bentos' },
{ name: 'Church of Atlántida', place: 'Canelones', inscribed: '2021', image: atlantida, imageCredit: 'Nicolas Barriola, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Iglesia_Atl%C3%A1ntida_Dieste_7.jpg', detail: 'Eladio Dieste’s church of 1960, built of curving exposed brick.', wiki: 'https://en.wikipedia.org/wiki/Iglesia_de_Cristo_Obrero_y_Nuestra_Se%C3%B1ora_de_Lourdes' },
{ name: 'Rambla of Montevideo', place: 'Montevideo', inscribed: 'Tentative list', image: rambla, imageCredit: 'Felipe Restrepo Acosta, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:2016_Uruguay_Rambla_Gandhi_Montevideo.jpg', detail: 'A shoreline avenue more than 20 km long where the city walks, fishes and drinks mate.', wiki: 'https://en.wikipedia.org/wiki/Rambla_of_Montevideo' },
{ name: 'Chamangá rock paintings', place: 'Flores', inscribed: 'Tentative list', image: chamanga, imageCredit: 'Ana Figari, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Afloramiento_rocoso_3.jpg', detail: 'Ancient geometric paintings on granite outcrops.', wiki: 'https://en.wikipedia.org/wiki/Localidad_Rupestre_de_Chamang%C3%A1' },
{ name: 'Isla de Flores', place: 'Río de la Plata', inscribed: 'Tentative list', image: isladeflores, imageCredit: 'Baijinho, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:R.O.U._27_Banco_Ortiz_atracado_en_Isla_de_Flores,_Uruguay..JPG', detail: 'A small island with a lighthouse, once a quarantine station for immigrants.', wiki: 'https://en.wikipedia.org/wiki/Isla_de_Flores' },
] };
