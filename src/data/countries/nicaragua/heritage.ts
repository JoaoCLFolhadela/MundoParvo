import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import leonviejo from './heritage/leonviejo.jpg';
import catedral from './heritage/catedral.jpg';
import granada from './heritage/granada.jpg';
import elcastillo from './heritage/elcastillo.jpg';
import masaya from './heritage/masaya.jpg';
import bosawas from './heritage/bosawas.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 2, note: 'The country has two World Heritage sites. The other cards are on the tentative list, not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Nicaragua', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Nicaragua' }, sites: [
{ name: 'Ruins of León Viejo', place: 'León', inscribed: '2000', image: leonviejo, imageCredit: 'CREDIT_leonviejo', imagePage: 'PAGE_leonviejo', detail: 'One of the earliest Spanish towns in the Americas, abandoned in 1610.', wiki: 'https://en.wikipedia.org/wiki/Le%C3%B3n_Viejo' },
{ name: 'León Cathedral', place: 'León', inscribed: '2011', image: catedral, imageCredit: 'CREDIT_catedral', imagePage: 'PAGE_catedral', detail: 'A vast white cathedral, between baroque and neoclassical, holding the tomb of Rubén Darío.', wiki: 'https://en.wikipedia.org/wiki/Le%C3%B3n_Cathedral,_Nicaragua' },
{ name: 'City of Granada', place: 'Granada', inscribed: 'Not inscribed', image: granada, imageCredit: 'CREDIT_granada', imagePage: 'PAGE_granada', detail: 'Painted colonial houses and churches on the shore of Lake Nicaragua.', wiki: 'https://en.wikipedia.org/wiki/Granada,_Nicaragua' },
{ name: 'Fortress of the Immaculate Conception', place: 'Río San Juan', inscribed: 'Not inscribed', image: elcastillo, imageCredit: 'CREDIT_elcastillo', imagePage: 'PAGE_elcastillo', detail: 'A Spanish fort guarding the river route against pirates.', wiki: 'https://en.wikipedia.org/wiki/Fortress_of_the_Immaculate_Conception' },
{ name: 'Masaya Volcano National Park', place: 'Masaya', inscribed: 'Not inscribed', image: masaya, imageCredit: 'CREDIT_masaya', imagePage: 'PAGE_masaya', detail: 'Active craters and old lava fields near Managua.', wiki: 'https://en.wikipedia.org/wiki/Masaya_Volcano' },
{ name: 'Bosawás Reserve', place: 'Jinotega and the north coast', inscribed: 'Not inscribed', image: bosawas, imageCredit: 'CREDIT_bosawas', imagePage: 'PAGE_bosawas', detail: 'A huge tract of rainforest, home to Indigenous communities.', wiki: 'https://en.wikipedia.org/wiki/Bosaw%C3%A1s_Biosphere_Reserve' },
] };
