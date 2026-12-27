import type { Culture, Source } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import colonial from './heritage/colonial.jpg';
import isabela from './heritage/isabela.jpg';
import concepcion from './heritage/concepcion.jpg';
import puertoplata from './heritage/puertoplata.jpg';
import pomier from './heritage/pomier.jpg';
import jaragua from './heritage/jaragua.jpg';

const LIST: Source = { name: 'Wikipedia: World Heritage Sites in the Dominican Republic', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Dominican_Republic' };

export const heritage: NonNullable<Culture['heritage']> = { total: 1, note: 'Only the Colonial City of Santo Domingo is listed. The other cards are places on the national tentative list (marked "Tentative list").', source: LIST, sites: [
{ name: 'Colonial City of Santo Domingo', place: 'Santo Domingo', inscribed: '1990', image: colonial, imageCredit: 'CREDIT_colonial', imagePage: 'PAGE_colonial', detail: 'The old stone quarter by the Ozama River, with the first cathedral of the Americas and the palace of Diego Columbus.', wiki: 'https://en.wikipedia.org/wiki/Ciudad_Colonial_(Santo_Domingo)' },
{ name: 'La Isabela', place: 'Puerto Plata province', inscribed: 'Tentative list', image: isabela, imageCredit: 'CREDIT_isabela', imagePage: 'PAGE_isabela', detail: 'Remains of the town Columbus founded on the north coast in 1494.', wiki: 'https://en.wikipedia.org/wiki/La_Isabela' },
{ name: 'Old Concepción de la Vega', place: 'La Vega', inscribed: 'Tentative list', image: concepcion, imageCredit: 'CREDIT_concepcion', imagePage: 'PAGE_concepcion', detail: 'Ruins of an early Spanish gold town and its fort, wrecked by an earthquake in 1562.', wiki: 'https://en.wikipedia.org/wiki/Concepci%C3%B3n_de_La_Vega' },
{ name: 'Historic Centre of Puerto Plata', place: 'North coast', inscribed: 'Tentative list', image: puertoplata, imageCredit: 'CREDIT_puertoplata', imagePage: 'PAGE_puertoplata', detail: 'Painted wooden houses of the 1800s and the old sea fort of San Felipe.', wiki: 'https://en.wikipedia.org/wiki/Puerto_Plata,_Dominican_Republic' },
{ name: 'Pomier Caves', place: 'San Cristóbal', inscribed: 'Tentative list', image: pomier, imageCredit: 'CREDIT_pomier', imagePage: 'PAGE_pomier', detail: 'Limestone caves holding thousands of drawings and carvings made before Europeans came.', wiki: 'https://en.wikipedia.org/wiki/Pomier_Caves' },
{ name: 'Jaragua National Park', place: 'Pedernales', inscribed: 'Tentative list', image: jaragua, imageCredit: 'CREDIT_jaragua', imagePage: 'PAGE_jaragua', detail: 'Dry forest, lagoons and beaches in the far southwest, with flamingos and iguanas.', wiki: 'https://en.wikipedia.org/wiki/Jaragua_National_Park' },
] };
