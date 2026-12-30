import type { Culture, Source } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import colonial from './heritage/colonial.jpg';
import isabela from './heritage/isabela.jpg';
import concepcion from './heritage/concepcion.jpg';
import puertoplata from './heritage/puertoplata.jpg';
import jaragua from './heritage/jaragua.jpg';
import pomierCaves from './heritage/pomier-caves.jpg';

const LIST: Source = { name: 'Wikipedia: World Heritage Sites in the Dominican Republic', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Dominican_Republic' };

export const heritage: NonNullable<Culture['heritage']> = { total: 1, note: 'Only the Colonial City of Santo Domingo is listed. The other cards are places on the national tentative list (marked "Tentative list").', source: LIST, sites: [
{ name: 'Colonial City of Santo Domingo', place: 'Santo Domingo', inscribed: '1990', image: colonial, imageCredit: 'Mariordo (Mario Roberto Durán Ortiz), CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Bas%C3%ADlica_Menor_de_Santa_Mar%C3%ADa_SD_RD_02_2017_1947.jpg', detail: 'The old stone quarter by the Ozama River, with the first cathedral of the Americas and the palace of Diego Columbus.', wiki: 'https://en.wikipedia.org/wiki/Ciudad_Colonial_(Santo_Domingo)' },
{ name: 'La Isabela', place: 'Puerto Plata province', inscribed: 'Tentative list', image: isabela, imageCredit: 'Mariordo (Mario Roberto Durán Ortiz), CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:La_Isabela_SDQ_10_2019_1095.jpg', detail: 'Remains of the town Columbus founded on the north coast in 1494.', wiki: 'https://en.wikipedia.org/wiki/La_Isabela' },
{ name: 'Old Concepción de la Vega', place: 'La Vega', inscribed: 'Tentative list', image: concepcion, imageCredit: 'Mariordo (Mario Roberto Durán Ortiz) y Omar Muñoz Molina, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Bird_eye_view_Concepcion_de_la_Vega_Fort_12_2019_0823.jpg', detail: 'Ruins of an early Spanish gold town and its fort, wrecked by an earthquake in 1562.', wiki: 'https://en.wikipedia.org/wiki/Concepci%C3%B3n_de_La_Vega' },
{ name: 'Historic Centre of Puerto Plata', place: 'North coast', inscribed: 'Tentative list', image: puertoplata, imageCredit: 'Kyle Simourd, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:The_Atlantic_From_Fort_San_Felipe.jpg', detail: 'Painted wooden houses of the 1800s and the old sea fort of San Felipe.', wiki: 'https://en.wikipedia.org/wiki/Puerto_Plata,_Dominican_Republic' },
{ name: 'Pomier Caves', place: 'San Cristóbal', inscribed: 'Tentative list', image: pomierCaves, imageCredit: 'Tom crawshaw, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Cueva_El_Pomier.jpg', detail: 'Limestone caves holding thousands of drawings and carvings made before Europeans came.', wiki: 'https://en.wikipedia.org/wiki/Pomier_Caves' },
{ name: 'Jaragua National Park', place: 'Pedernales', inscribed: 'Tentative list', image: jaragua, imageCredit: 'Scmjht, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Jaragua_National_Park_(Road2).JPG', detail: 'Dry forest, lagoons and beaches in the far southwest, with flamingos and iguanas.', wiki: 'https://en.wikipedia.org/wiki/Jaragua_National_Park' },
] };
