import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import quito from './heritage/quito.jpg';
import galapagos from './heritage/galapagos.jpg';
import sangay from './heritage/sangay.jpg';
import cuenca from './heritage/cuenca.jpg';
import qhapaq from './heritage/qhapaq.jpg';
import cotopaxi from './heritage/cotopaxi.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 5, note: 'Ecuador has five World Heritage sites. Cotopaxi is a well-known place that is not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Ecuador', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Ecuador' }, sites: [
{ name: 'City of Quito', place: 'Pichincha', inscribed: '1978', image: quito, imageCredit: 'CREDIT_quito', imagePage: 'PAGE_quito', detail: 'One of the best kept colonial old towns in Latin America, rich in gilded churches.', wiki: 'https://en.wikipedia.org/wiki/Historic_Center_of_Quito' },
{ name: 'Galápagos Islands', place: 'Galápagos', inscribed: '1978', image: galapagos, imageCredit: 'CREDIT_galapagos', imagePage: 'PAGE_galapagos', detail: 'Volcanic islands with giant tortoises, marine iguanas and Darwin’s finches.', wiki: 'https://en.wikipedia.org/wiki/Gal%C3%A1pagos_Islands' },
{ name: 'Sangay National Park', place: 'Chimborazo, Morona-Santiago and Tungurahua', inscribed: '1983', image: sangay, imageCredit: 'CREDIT_sangay', imagePage: 'PAGE_sangay', detail: 'Active volcanoes, glaciers and cloud forest, home of the mountain tapir.', wiki: 'https://en.wikipedia.org/wiki/Sangay_National_Park' },
{ name: 'Historic Centre of Cuenca', place: 'Azuay', inscribed: '1999', image: cuenca, imageCredit: 'CREDIT_cuenca', imagePage: 'PAGE_cuenca', detail: 'A Spanish grid of streets, plazas and blue-domed churches.', wiki: 'https://en.wikipedia.org/wiki/Cuenca,_Ecuador' },
{ name: 'Qhapaq Ñan, Andean Road System', place: 'Highlands, including Ingapirca', inscribed: '2014', image: qhapaq, imageCredit: 'CREDIT_qhapaq', imagePage: 'PAGE_qhapaq', detail: 'Stretches of the great Inca road network, shared with five countries.', wiki: 'https://en.wikipedia.org/wiki/Inca_road_system' },
{ name: 'Cotopaxi National Park', place: 'Cotopaxi, Napo and Pichincha', inscribed: 'Not inscribed', image: cotopaxi, imageCredit: 'CREDIT_cotopaxi', imagePage: 'PAGE_cotopaxi', detail: 'A great snow-capped volcano above high grassland where wild horses graze.', wiki: 'https://en.wikipedia.org/wiki/Cotopaxi_National_Park' },
] };
