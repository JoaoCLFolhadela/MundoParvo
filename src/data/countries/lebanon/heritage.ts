import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import anjar from './heritage/anjar.jpg';
import baalbek from './heritage/baalbek.jpg';
import byblos from './heritage/byblos.jpg';
import tyre from './heritage/tyre.jpg';
import qadisha from './heritage/qadisha.jpg';
import beaufort from './heritage/beaufort.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 7, source: { name: 'Wikipedia: List of World Heritage Sites in Lebanon', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Lebanon' }, sites: [
{ name: 'Anjar', place: 'Bekaa', inscribed: '1984', image: anjar, imageCredit: 'CREDIT_anjar', imagePage: 'PAGE_anjar', detail: 'An Umayyad town of the eighth century laid out on a strict grid.', wiki: 'https://en.wikipedia.org/wiki/Anjar,_Lebanon' },
{ name: 'Baalbek', place: 'Baalbek-Hermel', inscribed: '1984', image: baalbek, imageCredit: 'CREDIT_baalbek', imagePage: 'PAGE_baalbek', detail: 'Huge Roman temples, among the grandest that survive.', wiki: 'https://en.wikipedia.org/wiki/Baalbek' },
{ name: 'Byblos', place: 'Mount Lebanon', inscribed: '1984', image: byblos, imageCredit: 'CREDIT_byblos', imagePage: 'PAGE_byblos', detail: 'A port town with layers from the Stone Age to the Crusaders.', wiki: 'https://en.wikipedia.org/wiki/Byblos' },
{ name: 'Tyre', place: 'South', inscribed: '1984', image: tyre, imageCredit: 'CREDIT_tyre', imagePage: 'PAGE_tyre', detail: 'The great Phoenician city, with Roman roads and a vast chariot track. On the danger list since 2026.', wiki: 'https://en.wikipedia.org/wiki/Tyre,_Lebanon' },
{ name: 'Qadisha Valley and the Cedars of God', place: 'North', inscribed: '1998', image: qadisha, imageCredit: 'CREDIT_qadisha', imagePage: 'PAGE_qadisha', detail: 'Cliffside monasteries above a deep gorge, and an ancient cedar grove.', wiki: 'https://en.wikipedia.org/wiki/Kadisha_Valley' },
{ name: 'Mount Amel Castles', place: 'South', inscribed: '2026', image: beaufort, imageCredit: 'CREDIT_beaufort', imagePage: 'PAGE_beaufort', detail: 'Hilltop fortresses of the south, Beaufort the best known. Listed as in danger.', wiki: 'https://en.wikipedia.org/wiki/Beaufort_Castle,_Lebanon' },
] };
