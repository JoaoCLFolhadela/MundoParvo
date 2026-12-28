import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import oldhavana from './heritage/oldhavana.jpg';
import trinidad from './heritage/trinidad.jpg';
import morro from './heritage/morro.jpg';
import vinales from './heritage/vinales.jpg';
import humboldt from './heritage/humboldt.jpg';
import cienfuegos from './heritage/cienfuegos.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 9, source: { name: "Wikipedia: List of World Heritage Sites in Cuba", url: "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Cuba" }, sites: [
{ name: "Old Havana and its Fortification System", place: "Havana", inscribed: "1982", image: oldhavana, imageCredit: "Photo: gildemax, CC BY-SA 4.0", imagePage: "https://commons.wikimedia.org/wiki/File:Street_3_La_Habana_Vieja.JPG", detail: "Squares, arcades and stone forts of the old Spanish port.", wiki: "https://en.wikipedia.org/wiki/Old_Havana" },
{ name: "Trinidad and the Valley de los Ingenios", place: "Sancti Spíritus", inscribed: "1988", image: trinidad, imageCredit: "Schwarzenfelder, CC BY-SA 4.0", imagePage: "https://commons.wikimedia.org/wiki/File:Trinidad_in_Kuba.jpg", detail: "A pastel colonial town beside the valley of old sugar mills.", wiki: "https://en.wikipedia.org/wiki/Trinidad,_Cuba" },
{ name: "San Pedro de la Roca Castle", place: "Santiago de Cuba", inscribed: "1997", image: morro, imageCredit: "Glogg, Peter, Switzerland, CC BY 2.0", imagePage: "https://commons.wikimedia.org/wiki/File:Castillo_del_Morro_by_Glogg_4.jpg", detail: "A stepped fortress guarding the bay of Santiago.", wiki: "https://en.wikipedia.org/wiki/Castillo_de_San_Pedro_de_la_Roca" },
{ name: "Viñales Valley", place: "Pinar del Río", inscribed: "1999", image: vinales, imageCredit: "Severin.stalder, CC BY-SA 3.0", imagePage: "https://commons.wikimedia.org/wiki/File:Vi%C3%B1ales_Valley.jpg", detail: "Flat-topped limestone hills and fields still farmed by hand.", wiki: "https://en.wikipedia.org/wiki/Viñales_Valley" },
{ name: "Alejandro de Humboldt National Park", place: "Holguín and Guantánamo", inscribed: "2001", image: humboldt, imageCredit: "Antonio Núñez Jiménez, CC BY-SA 3.0", imagePage: "https://commons.wikimedia.org/wiki/File:Alejandro_de_Humboldt_National_Park.jpg", detail: "Rugged rainforest with a great many species found nowhere else.", wiki: "https://en.wikipedia.org/wiki/Alejandro_de_Humboldt_National_Park" },
{ name: "Urban Historic Centre of Cienfuegos", place: "Cienfuegos", inscribed: "2005", image: cienfuegos, imageCredit: "Dan Lundberg, CC BY-SA 2.0", imagePage: "https://commons.wikimedia.org/wiki/File:Cuba_20160320_4849_Cienfuegos_sRGB.jpg", detail: "A neoclassical port town with French founders, laid out on a grid.", wiki: "https://en.wikipedia.org/wiki/Cienfuegos" },
] };
