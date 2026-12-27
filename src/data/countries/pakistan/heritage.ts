import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import mohenjodaro from './heritage/mohenjodaro.jpg';
import takhtibahi from './heritage/takhtibahi.jpg';
import taxila from './heritage/taxila.jpg';
import lahorefort from './heritage/lahorefort.jpg';
import makli from './heritage/makli.jpg';
import rohtas from './heritage/rohtas.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 6, source: { name: 'UNESCO: Pakistan', url: 'https://whc.unesco.org/en/statesparties/pk/' }, sites: [
{ name: 'Moenjodaro', place: 'Sindh', inscribed: '1980', image: mohenjodaro, imageCredit: 'Saqib Qayyum, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Mohenjodaro_-_view_of_the_stupa_mound.JPG', detail: 'A planned brick city of the Indus civilisation, with drains and a great bath.', wiki: 'https://en.wikipedia.org/wiki/Mohenjo-daro' },
{ name: 'Takht-i-Bahi and Sahr-i-Bahlol', place: 'Khyber Pakhtunkhwa', inscribed: '1980', image: takhtibahi, imageCredit: 'Asif Nawaz, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Takht-e-bahi.jpg', detail: 'A Buddhist monastery on a hill and the remains of a small fortified town.', wiki: 'https://en.wikipedia.org/wiki/Takht-i-Bahi' },
{ name: 'Taxila', place: 'Punjab', inscribed: '1980', image: taxila, imageCredit: 'Sasha Isachenko, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Dharmarajika_stupa,Taxila.jpg', detail: 'Ruined cities, stupas and monasteries at an ancient crossroads of learning.', wiki: 'https://en.wikipedia.org/wiki/Taxila' },
{ name: 'Fort and Shalamar Gardens in Lahore', place: 'Lahore', inscribed: '1981', image: lahorefort, imageCredit: 'Muhammad Ashar, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Reflection_of_Farah_Baksh_Terrace_(Upper_Terrace)_main_building.jpg', detail: 'Mughal palaces and terraced gardens with fountains.', wiki: 'https://en.wikipedia.org/wiki/Shalimar_Gardens,_Lahore' },
{ name: 'Historical Monuments at Makli, Thatta', place: 'Sindh', inscribed: '1981', image: makli, imageCredit: 'Asultan, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Nizam_al-Din_Tomb,_Makli_Hill,_Sindh..jpg', detail: 'A vast graveyard of carved stone tombs and tiled mausoleums.', wiki: 'https://en.wikipedia.org/wiki/Makli_Necropolis' },
{ name: 'Rohtas Fort', place: 'Punjab', inscribed: '1997', image: rohtas, imageCredit: 'Usman.pg, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kabuli_Gate_-_Rohtas_Fort_by_Usman_Ghani.jpg', detail: 'A huge fortress built by Sher Shah Suri in the 1540s.', wiki: 'https://en.wikipedia.org/wiki/Rohtas_Fort' },
] };
