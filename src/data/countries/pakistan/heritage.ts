import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import mohenjodaro from './heritage/mohenjodaro.jpg';
import takhtibahi from './heritage/takhtibahi.jpg';
import taxila from './heritage/taxila.jpg';
import lahorefort from './heritage/lahorefort.jpg';
import makli from './heritage/makli.jpg';
import rohtas from './heritage/rohtas.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 6, source: { name: 'UNESCO: Pakistan', url: 'https://whc.unesco.org/en/statesparties/pk/' }, sites: [
{ name: 'Moenjodaro', place: 'Sindh', inscribed: '1980', image: mohenjodaro, imageCredit: 'CREDIT_mohenjodaro', imagePage: 'PAGE_mohenjodaro', detail: 'A planned brick city of the Indus civilisation, with drains and a great bath.', wiki: 'https://en.wikipedia.org/wiki/Mohenjo-daro' },
{ name: 'Takht-i-Bahi and Sahr-i-Bahlol', place: 'Khyber Pakhtunkhwa', inscribed: '1980', image: takhtibahi, imageCredit: 'CREDIT_takhtibahi', imagePage: 'PAGE_takhtibahi', detail: 'A Buddhist monastery on a hill and the remains of a small fortified town.', wiki: 'https://en.wikipedia.org/wiki/Takht-i-Bahi' },
{ name: 'Taxila', place: 'Punjab', inscribed: '1980', image: taxila, imageCredit: 'CREDIT_taxila', imagePage: 'PAGE_taxila', detail: 'Ruined cities, stupas and monasteries at an ancient crossroads of learning.', wiki: 'https://en.wikipedia.org/wiki/Taxila' },
{ name: 'Fort and Shalamar Gardens in Lahore', place: 'Lahore', inscribed: '1981', image: lahorefort, imageCredit: 'CREDIT_lahorefort', imagePage: 'PAGE_lahorefort', detail: 'Mughal palaces and terraced gardens with fountains.', wiki: 'https://en.wikipedia.org/wiki/Shalimar_Gardens,_Lahore' },
{ name: 'Historical Monuments at Makli, Thatta', place: 'Sindh', inscribed: '1981', image: makli, imageCredit: 'CREDIT_makli', imagePage: 'PAGE_makli', detail: 'A vast graveyard of carved stone tombs and tiled mausoleums.', wiki: 'https://en.wikipedia.org/wiki/Makli_Necropolis' },
{ name: 'Rohtas Fort', place: 'Punjab', inscribed: '1997', image: rohtas, imageCredit: 'CREDIT_rohtas', imagePage: 'PAGE_rohtas', detail: 'A huge fortress built by Sher Shah Suri in the 1540s.', wiki: 'https://en.wikipedia.org/wiki/Rohtas_Fort' },
] };
