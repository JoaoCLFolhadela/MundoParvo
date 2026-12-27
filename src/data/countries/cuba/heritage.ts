import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import oldhavana from './heritage/oldhavana.jpg';
import trinidad from './heritage/trinidad.jpg';
import morro from './heritage/morro.jpg';
import vinales from './heritage/vinales.jpg';
import humboldt from './heritage/humboldt.jpg';
import cienfuegos from './heritage/cienfuegos.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 9, source: { name: "Wikipedia: List of World Heritage Sites in Cuba", url: "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Cuba" }, sites: [
{ name: "Old Havana and its Fortification System", place: "Havana", inscribed: "1982", image: oldhavana, imageCredit: "CREDIT_oldhavana", imagePage: "PAGE_oldhavana", detail: "Squares, arcades and stone forts of the old Spanish port.", wiki: "https://en.wikipedia.org/wiki/Old_Havana" },
{ name: "Trinidad and the Valley de los Ingenios", place: "Sancti Spíritus", inscribed: "1988", image: trinidad, imageCredit: "CREDIT_trinidad", imagePage: "PAGE_trinidad", detail: "A pastel colonial town beside the valley of old sugar mills.", wiki: "https://en.wikipedia.org/wiki/Trinidad,_Cuba" },
{ name: "San Pedro de la Roca Castle", place: "Santiago de Cuba", inscribed: "1997", image: morro, imageCredit: "CREDIT_morro", imagePage: "PAGE_morro", detail: "A stepped fortress guarding the bay of Santiago.", wiki: "https://en.wikipedia.org/wiki/Castillo_de_San_Pedro_de_la_Roca" },
{ name: "Viñales Valley", place: "Pinar del Río", inscribed: "1999", image: vinales, imageCredit: "CREDIT_vinales", imagePage: "PAGE_vinales", detail: "Flat-topped limestone hills and fields still farmed by hand.", wiki: "https://en.wikipedia.org/wiki/Viñales_Valley" },
{ name: "Alejandro de Humboldt National Park", place: "Holguín and Guantánamo", inscribed: "2001", image: humboldt, imageCredit: "CREDIT_humboldt", imagePage: "PAGE_humboldt", detail: "Rugged rainforest with a great many species found nowhere else.", wiki: "https://en.wikipedia.org/wiki/Alejandro_de_Humboldt_National_Park" },
{ name: "Urban Historic Centre of Cienfuegos", place: "Cienfuegos", inscribed: "2005", image: cienfuegos, imageCredit: "CREDIT_cienfuegos", imagePage: "PAGE_cienfuegos", detail: "A neoclassical port town with French founders, laid out on a grid.", wiki: "https://en.wikipedia.org/wiki/Cienfuegos" },
] };
