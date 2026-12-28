import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import leonviejo from './heritage/leonviejo.jpg';
import catedral from './heritage/catedral.jpg';
import granada from './heritage/granada.jpg';
import elcastillo from './heritage/elcastillo.jpg';
import masaya from './heritage/masaya.jpg';
import bosawas from './heritage/bosawas.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 2, note: 'The country has two World Heritage sites. The other cards are on the tentative list, not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Nicaragua', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Nicaragua' }, sites: [
{ name: 'Ruins of León Viejo', place: 'León', inscribed: '2000', image: leonviejo, imageCredit: 'Helmut Haefner, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ruinas_leon_viejo36.jpg', detail: 'One of the earliest Spanish towns in the Americas, abandoned in 1610.', wiki: 'https://en.wikipedia.org/wiki/Le%C3%B3n_Viejo' },
{ name: 'León Cathedral', place: 'León', inscribed: '2011', image: catedral, imageCredit: 'Guillaume Baviere from Uppsala, Sweden, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Nicaragua_2017-03-13_(33663091692).jpg', detail: 'A vast white cathedral, between baroque and neoclassical, holding the tomb of Rubén Darío.', wiki: 'https://en.wikipedia.org/wiki/Le%C3%B3n_Cathedral,_Nicaragua' },
{ name: 'City of Granada', place: 'Granada', inscribed: 'Not inscribed', image: granada, imageCredit: 'Guillaume Baviere from Uppsala, Sweden, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Nicaragua_2017-03-15_(33978834325).jpg', detail: 'Painted colonial houses and churches on the shore of Lake Nicaragua.', wiki: 'https://en.wikipedia.org/wiki/Granada,_Nicaragua' },
{ name: 'Fortress of the Immaculate Conception', place: 'Río San Juan', inscribed: 'Not inscribed', image: elcastillo, imageCredit: 'DiverDave, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:El_Castillo-Fortaleza.jpg', detail: 'A Spanish fort guarding the river route against pirates.', wiki: 'https://en.wikipedia.org/wiki/Fortress_of_the_Immaculate_Conception' },
{ name: 'Masaya Volcano National Park', place: 'Masaya', inscribed: 'Not inscribed', image: masaya, imageCredit: 'No machine-readable author provided. Tabla assumed (based on, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Volcan_Masaya2.jpg', detail: 'Active craters and old lava fields near Managua.', wiki: 'https://en.wikipedia.org/wiki/Masaya_Volcano' },
{ name: 'Bosawás Reserve', place: 'Jinotega and the north coast', inscribed: 'Not inscribed', image: bosawas, imageCredit: 'Rebecca Ore, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:PenasBlancas,_part_of_the_Bosawas_Reserve,_Jinotega_Department,_Nicaragua.jpg', detail: 'A huge tract of rainforest, home to Indigenous communities.', wiki: 'https://en.wikipedia.org/wiki/Bosaw%C3%A1s_Biosphere_Reserve' },
] };
