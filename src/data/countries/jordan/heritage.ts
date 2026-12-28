import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import petra from './heritage/petra.jpg';
import wadirum from './heritage/wadirum.jpg';
import maghtas from './heritage/maghtas.jpg';
import amra from './heritage/amra.jpg';
import salt from './heritage/salt.jpg';
import aqaba from './heritage/aqaba.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 8, source: { name: 'Wikipedia: List of World Heritage Sites in Jordan', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Jordan' }, sites: [
{ name: 'Petra', place: 'Ma’an', inscribed: '1985', image: petra, imageCredit: 'Vyacheslav Argenberg, CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Al-Khazneh,_Petra,_Jordan.jpg', detail: 'The rose-red Nabataean city with tombs and temples carved into cliffs.', wiki: 'https://en.wikipedia.org/wiki/Petra' },
{ name: 'Quseir Amra', place: 'Zarqa', inscribed: '1985', image: amra, imageCredit: 'Daniel Case, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Qusayr_Amra.jpg', detail: 'A small Umayyad desert palace and bathhouse covered in wall paintings.', wiki: 'https://en.wikipedia.org/wiki/Qusayr_%27Amra' },
{ name: 'Wadi Rum Protected Area', place: 'Aqaba', inscribed: '2011', image: wadirum, imageCredit: 'Daniel Case, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Mountain_in_Wadi_Rum,_Jordan.jpg', detail: 'A desert of sandstone mountains, arches and ancient rock drawings.', wiki: 'https://en.wikipedia.org/wiki/Wadi_Rum' },
{ name: 'Baptism Site “Bethany Beyond the Jordan”', place: 'Balqa', inscribed: '2015', image: maghtas, imageCredit: 'Producer ( talk ), CC BY 2.5', imagePage: 'https://commons.wikimedia.org/wiki/File:Bethany_(5).JPG', detail: 'Churches and pools on the river where many believe Jesus was baptised.', wiki: 'https://en.wikipedia.org/wiki/Al-Maghtas' },
{ name: 'As-Salt', place: 'Balqa', inscribed: '2021', image: salt, imageCredit: 'Hassan Bushnaq, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Al-Salt_City.jpg', detail: 'A hillside town of golden limestone houses, known for Muslim and Christian hospitality.', wiki: 'https://en.wikipedia.org/wiki/As-Salt' },
{ name: 'Aqaba Marine Reserve', place: 'Aqaba', inscribed: '2026', image: aqaba, imageCredit: 'Daviddarom, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Gulf_of_Eilat_(Red_Sea)_coral_reefs.jpg', detail: 'Coral reefs and seagrass meadows rich in fish and turtles.', wiki: 'https://en.wikipedia.org/wiki/Aqaba_Marine_Reserve' },
] };
