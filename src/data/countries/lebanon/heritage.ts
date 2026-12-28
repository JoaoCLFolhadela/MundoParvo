import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import anjar from './heritage/anjar.jpg';
import baalbek from './heritage/baalbek.jpg';
import byblos from './heritage/byblos.jpg';
import tyre from './heritage/tyre.jpg';
import qadisha from './heritage/qadisha.jpg';
import beaufort from './heritage/beaufort.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 7, source: { name: 'Wikipedia: List of World Heritage Sites in Lebanon', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Lebanon' }, sites: [
{ name: 'Anjar', place: 'Bekaa', inscribed: '1984', image: anjar, imageCredit: 'Eusebius, CC BY 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Anjar_-_Cardo_vu_du_nord_2.jpg', detail: 'An Umayyad town of the eighth century laid out on a strict grid.', wiki: 'https://en.wikipedia.org/wiki/Anjar,_Lebanon' },
{ name: 'Baalbek', place: 'Baalbek-Hermel', inscribed: '1984', image: baalbek, imageCredit: 'Lodo from Moscow, Russia, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Temple_of_Bacchus,_Baalbek,_Lebanon_(49890013476).jpg', detail: 'Huge Roman temples, among the grandest that survive.', wiki: 'https://en.wikipedia.org/wiki/Baalbek' },
{ name: 'Byblos', place: 'Mount Lebanon', inscribed: '1984', image: byblos, imageCredit: 'Orient at de.wikipedia, CC BY-SA 2.0 de', imagePage: 'https://commons.wikimedia.org/wiki/File:Byblos_Libanon_2003.JPG', detail: 'A port town with layers from the Stone Age to the Crusaders.', wiki: 'https://en.wikipedia.org/wiki/Byblos' },
{ name: 'Tyre', place: 'South', inscribed: '1984', image: tyre, imageCredit: 'RomanDeckert, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:SubmergedEgyptianHarbour_TyreSour_Lebanon_RomanDeckert04112019.jpg', detail: 'The great Phoenician city, with Roman roads and a vast chariot track. On the danger list since 2026.', wiki: 'https://en.wikipedia.org/wiki/Tyre,_Lebanon' },
{ name: 'Qadisha Valley and the Cedars of God', place: 'North', inscribed: '1998', image: qadisha, imageCredit: 'Evan Williams, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Qadisha_Valley,_Aerial_View_From_Qannoubine_Monastery.jpg', detail: 'Cliffside monasteries above a deep gorge, and an ancient cedar grove.', wiki: 'https://en.wikipedia.org/wiki/Kadisha_Valley' },
{ name: 'Mount Amel Castles', place: 'South', inscribed: '2026', image: beaufort, imageCredit: 'ElysianEzryn, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:The_ruins_of_Beaufort_Castle_in_2022..jpg', detail: 'Hilltop fortresses of the south, Beaufort the best known. Listed as in danger.', wiki: 'https://en.wikipedia.org/wiki/Beaufort_Castle,_Lebanon' },
] };
