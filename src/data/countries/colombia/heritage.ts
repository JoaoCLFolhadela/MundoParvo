import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import cartagena from './heritage/cartagena.jpg';
import mompox from './heritage/mompox.jpg';
import sanagustin from './heritage/sanagustin.jpg';
import tierradentro from './heritage/tierradentro.jpg';
import coffee from './heritage/coffee.jpg';
import chiribiquete from './heritage/chiribiquete.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 9, source: { name: 'Wikipedia: List of World Heritage Sites in Colombia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Colombia' }, sites: [
{ name: 'Port, Fortresses and Monuments of Cartagena', place: 'Bolívar', inscribed: '1984', image: cartagena, imageCredit: 'CREDIT_cartagena', imagePage: 'PAGE_cartagena', detail: 'A walled Caribbean port with the great fortifications the Spanish built against raiders.', wiki: 'https://en.wikipedia.org/wiki/Walled_city_of_Cartagena' },
{ name: 'Historic Centre of Santa Cruz de Mompox', place: 'Bolívar', inscribed: '1995', image: mompox, imageCredit: 'CREDIT_mompox', imagePage: 'PAGE_mompox', detail: 'A quiet colonial river port on the Magdalena, founded in 1540.', wiki: 'https://en.wikipedia.org/wiki/Santa_Cruz_de_Mompox' },
{ name: 'San Agustín Archaeological Park', place: 'Huila', inscribed: '1995', image: sanagustin, imageCredit: 'CREDIT_sanagustin', imagePage: 'PAGE_sanagustin', detail: 'Stone statues and burial mounds left by an ancient Andean people.', wiki: 'https://en.wikipedia.org/wiki/San_Agust%C3%ADn_Archaeological_Park' },
{ name: 'Tierradentro Archaeological Park', place: 'Cauca', inscribed: '1995', image: tierradentro, imageCredit: 'CREDIT_tierradentro', imagePage: 'PAGE_tierradentro', detail: 'Underground tombs with painted walls, reached by spiral stairs.', wiki: 'https://en.wikipedia.org/wiki/Tierradentro' },
{ name: 'Coffee Cultural Landscape', place: 'Caldas, Quindío and Risaralda', inscribed: '2011', image: coffee, imageCredit: 'CREDIT_coffee', imagePage: 'PAGE_coffee', detail: 'Small coffee farms on steep slopes and the towns that grew with them.', wiki: 'https://en.wikipedia.org/wiki/Colombian_coffee_growing_axis' },
{ name: 'Chiribiquete National Park', place: 'Caquetá and Guaviare', inscribed: '2018', image: chiribiquete, imageCredit: 'CREDIT_chiribiquete', imagePage: 'PAGE_chiribiquete', detail: 'Table mountains in the rainforest, with thousands of rock paintings.', wiki: 'https://en.wikipedia.org/wiki/Chiribiquete_National_Park' },
] };
