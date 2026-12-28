import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import quito from './heritage/quito.jpg';
import galapagos from './heritage/galapagos.jpg';
import sangay from './heritage/sangay.jpg';
import cuenca from './heritage/cuenca.jpg';
import qhapaq from './heritage/qhapaq.jpg';
import cotopaxi from './heritage/cotopaxi.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 5, note: 'Ecuador has five World Heritage sites. Cotopaxi is a well-known place that is not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Ecuador', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Ecuador' }, sites: [
{ name: 'City of Quito', place: 'Pichincha', inscribed: '1978', image: quito, imageCredit: 'Diego Delso, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Francisco,_Quito,_Ecuador,_2015-07-22,_DD_217-219_HDR.JPG', detail: 'One of the best kept colonial old towns in Latin America, rich in gilded churches.', wiki: 'https://en.wikipedia.org/wiki/Historic_Center_of_Quito' },
{ name: 'Galápagos Islands', place: 'Galápagos', inscribed: '1978', image: galapagos, imageCredit: 'Diego Delso, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Lobo_marino_(Zalophus_californianus_wollebaeki),_Punta_Pitt,_isla_de_San_Crist%C3%B3bal,_islas_Gal%C3%A1pagos,_Ecuador,_2015-07-24,_DD_11.JPG', detail: 'Volcanic islands with giant tortoises, marine iguanas and Darwin’s finches.', wiki: 'https://en.wikipedia.org/wiki/Gal%C3%A1pagos_Islands' },
{ name: 'Sangay National Park', place: 'Chimborazo, Morona-Santiago and Tungurahua', inscribed: '1983', image: sangay, imageCredit: 'Unknown author, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ecuador_SanguayNationalPark.JPG', detail: 'Active volcanoes, glaciers and cloud forest, home of the mountain tapir.', wiki: 'https://en.wikipedia.org/wiki/Sangay_National_Park' },
{ name: 'Historic Centre of Cuenca', place: 'Azuay', inscribed: '1999', image: cuenca, imageCredit: 'Alex Proimos, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Domes_of_the_New_Cathedral_in_Cuenca,_Ecuador.jpg', detail: 'A Spanish grid of streets, plazas and blue-domed churches.', wiki: 'https://en.wikipedia.org/wiki/Cuenca,_Ecuador' },
{ name: 'Qhapaq Ñan, Andean Road System', place: 'Highlands, including Ingapirca', inscribed: '2014', image: qhapaq, imageCredit: 'Delphine Ménard, CC BY-SA 2.0 fr', imagePage: 'https://commons.wikimedia.org/wiki/File:Ecuador_ingapirca_inca_ruins.jpg', detail: 'Stretches of the great Inca road network, shared with five countries.', wiki: 'https://en.wikipedia.org/wiki/Inca_road_system' },
{ name: 'Cotopaxi National Park', place: 'Cotopaxi, Napo and Pichincha', inscribed: 'Not inscribed', image: cotopaxi, imageCredit: 'Gerard Prins, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Cotopaxi_volcano_2008-06-27T1322.jpg', detail: 'A great snow-capped volcano above high grassland where wild horses graze.', wiki: 'https://en.wikipedia.org/wiki/Cotopaxi_National_Park' },
] };
