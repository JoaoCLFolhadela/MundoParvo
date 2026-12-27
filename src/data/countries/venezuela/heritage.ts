import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import coro from './heritage/coro.jpg';
import canaima from './heritage/canaima.jpg';
import ciudad from './heritage/ciudad.jpg';
import losroques from './heritage/losroques.jpg';
import teleferico from './heritage/teleferico.jpg';
import panteon from './heritage/panteon.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'Venezuela has three World Heritage sites. The other cards are well-known places that are not inscribed.', source: { name: "Wikipedia: List of World Heritage Sites in Venezuela", url: "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Venezuela" }, sites: [
{ name: "Coro and its Port", place: "Falcón", inscribed: "1993", image: coro, imageCredit: 'CREDIT_coro', imagePage: 'PAGE_coro', detail: "An early Spanish town built in earth, on the danger list since 2005.", wiki: "https://en.wikipedia.org/wiki/Coro,_Venezuela" },
{ name: "Canaima National Park", place: "Bolívar", inscribed: "1994", image: canaima, imageCredit: 'CREDIT_canaima', imagePage: 'PAGE_canaima', detail: "Table mountains, savanna and Angel Falls.", wiki: "https://en.wikipedia.org/wiki/Canaima_National_Park" },
{ name: "Ciudad Universitaria de Caracas", place: "Caracas", inscribed: "2000", image: ciudad, imageCredit: 'CREDIT_ciudad', imagePage: 'PAGE_ciudad', detail: "Carlos Raúl Villanueva’s modern campus, full of artworks.", wiki: "https://en.wikipedia.org/wiki/University_City_of_Caracas" },
{ name: "Los Roques Archipelago", place: "Caribbean Sea", inscribed: "Not inscribed", image: losroques, imageCredit: 'CREDIT_losroques', imagePage: 'PAGE_losroques', detail: "Coral islands and lagoons protected as a national park.", wiki: "https://en.wikipedia.org/wiki/Los_Roques_archipelago" },
{ name: "Mérida Cable Car", place: "Mérida", inscribed: "Not inscribed", image: teleferico, imageCredit: 'CREDIT_teleferico', imagePage: 'PAGE_teleferico', detail: "A long, high ride from the city up to Pico Espejo.", wiki: "https://en.wikipedia.org/wiki/M%C3%A9rida_cable_car" },
{ name: "National Pantheon", place: "Caracas", inscribed: "Not inscribed", image: panteon, imageCredit: 'CREDIT_panteon', imagePage: 'PAGE_panteon', detail: "A former church where Simón Bolívar is honoured.", wiki: "https://en.wikipedia.org/wiki/National_Pantheon_of_Venezuela" },
] };
