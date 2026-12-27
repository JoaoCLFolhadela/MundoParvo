import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import cartagena from './heritage/cartagena.jpg';
import mompox from './heritage/mompox.jpg';
import sanagustin from './heritage/sanagustin.jpg';
import tierradentro from './heritage/tierradentro.jpg';
import coffee from './heritage/coffee.jpg';
import chiribiquete from './heritage/chiribiquete.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 9, source: { name: 'Wikipedia: List of World Heritage Sites in Colombia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Colombia' }, sites: [
{ name: 'Port, Fortresses and Monuments of Cartagena', place: 'Bolívar', inscribed: '1984', image: cartagena, imageCredit: 'Bernard Gagnon, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Baluarte_de_Santo_Domingo,_Cartagena_01.jpg', detail: 'A walled Caribbean port with the great fortifications the Spanish built against raiders.', wiki: 'https://en.wikipedia.org/wiki/Walled_city_of_Cartagena' },
{ name: 'Historic Centre of Santa Cruz de Mompox', place: 'Bolívar', inscribed: '1995', image: mompox, imageCredit: 'cesar pineda, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Santa_barbara_dia.JPG', detail: 'A quiet colonial river port on the Magdalena, founded in 1540.', wiki: 'https://en.wikipedia.org/wiki/Santa_Cruz_de_Mompox' },
{ name: 'San Agustín Archaeological Park', place: 'Huila', inscribed: '1995', image: sanagustin, imageCredit: 'Mario Carvajal, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Parque_Arqueol%C3%B3gico_de_San_Agust%C3%ADn_-_Tumb_with_deity.jpg', detail: 'Stone statues and burial mounds left by an ancient Andean people.', wiki: 'https://en.wikipedia.org/wiki/San_Agust%C3%ADn_Archaeological_Park' },
{ name: 'Tierradentro Archaeological Park', place: 'Cauca', inscribed: '1995', image: tierradentro, imageCredit: 'inyucho, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Tombs_in_Tierra_Dentro.jpg', detail: 'Underground tombs with painted walls, reached by spiral stairs.', wiki: 'https://en.wikipedia.org/wiki/Tierradentro' },
{ name: 'Coffee Cultural Landscape', place: 'Caldas, Quindío and Risaralda', inscribed: '2011', image: coffee, imageCredit: 'Triángulo del Café Travel, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Cafetales,_en_Colombia.jpg', detail: 'Small coffee farms on steep slopes and the towns that grew with them.', wiki: 'https://en.wikipedia.org/wiki/Colombian_coffee_growing_axis' },
{ name: 'Chiribiquete National Park', place: 'Caquetá and Guaviare', inscribed: '2018', image: chiribiquete, imageCredit: 'Carlos Castaño Uribe, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Chiribiquete_view.jpg', detail: 'Table mountains in the rainforest, with thousands of rock paintings.', wiki: 'https://en.wikipedia.org/wiki/Chiribiquete_National_Park' },
] };
