import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import coro from './heritage/coro.jpg';
import canaima from './heritage/canaima.jpg';
import ciudad from './heritage/ciudad.jpg';
import losroques from './heritage/losroques.jpg';
import teleferico from './heritage/teleferico.jpg';
import panteon from './heritage/panteon.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'Venezuela has three World Heritage sites. The other cards are well-known places that are not inscribed.', source: { name: "Wikipedia: List of World Heritage Sites in Venezuela", url: "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Venezuela" }, sites: [
{ name: "Coro and its Port", place: "Falcón", inscribed: "1993", image: coro, imageCredit: 'Carlos E. Perez S.L, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:La_Casa_del_Sol,_en_la_Calle_Federaci%C3%B3n.jpg', detail: "An early Spanish town built in earth, on the danger list since 2005.", wiki: "https://en.wikipedia.org/wiki/Coro,_Venezuela" },
{ name: "Canaima National Park", place: "Bolívar", inscribed: "1994", image: canaima, imageCredit: 'Paolo Costa Baldi, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Wadakapiapo_Yuruani_tepuy_2010.jpg', detail: "Table mountains, savanna and Angel Falls.", wiki: "https://en.wikipedia.org/wiki/Canaima_National_Park" },
{ name: "Ciudad Universitaria de Caracas", place: "Caracas", inscribed: "2000", image: ciudad, imageCredit: 'Wilfredo Rodríguez (Wilfredor), CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Biblioteca_de_la_Universidad_Central_de_Venezuela.jpg', detail: "Carlos Raúl Villanueva’s modern campus, full of artworks.", wiki: "https://en.wikipedia.org/wiki/University_City_of_Caracas" },
{ name: "Los Roques Archipelago", place: "Caribbean Sea", inscribed: "Not inscribed", image: losroques, imageCredit: 'BIT1982, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Gran_Roque_from_plane.jpg', detail: "Coral islands and lagoons protected as a national park.", wiki: "https://en.wikipedia.org/wiki/Los_Roques_archipelago" },
{ name: "Mérida Cable Car", place: "Mérida", inscribed: "Not inscribed", image: teleferico, imageCredit: 'No machine-readable author provided. Venezuela1 assumed (bas, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Teleferico_Arribando_Estacion_barinitas.JPG', detail: "A long, high ride from the city up to Pico Espejo.", wiki: "https://en.wikipedia.org/wiki/M%C3%A9rida_cable_car" },
{ name: "National Pantheon", place: "Caracas", inscribed: "Not inscribed", image: panteon, imageCredit: 'Wilfredo Rodríguez (Wilfredor), CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Panteon_Nacional_de_Caracas.jpg', detail: "A former church where Simón Bolívar is honoured.", wiki: "https://en.wikipedia.org/wiki/National_Pantheon_of_Venezuela" },
] };
