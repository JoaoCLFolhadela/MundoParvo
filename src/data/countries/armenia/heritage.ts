import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import haghpat from './heritage/haghpat.jpg';
import geghard from './heritage/geghard.jpg';
import etchmiadzin from './heritage/etchmiadzin.jpg';
import tatev from './heritage/tatev.jpg';
import noravank from './heritage/noravank.jpg';
import garni from './heritage/garni.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'Three sites are listed; the other places shown are notable ones that are not on the list.', source: { name: 'Wikipedia: List of World Heritage Sites in Armenia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Armenia' }, sites: [
{ name: 'Monasteries of Haghpat and Sanahin', place: 'Lori', inscribed: '1996', image: haghpat, imageCredit: '', imagePage: '', detail: 'Two monasteries of the 10th century on, great centres of learning in Armenian stone.', wiki: 'https://en.wikipedia.org/wiki/Haghpat_Monastery' },
{ name: 'Monastery of Geghard and the Upper Azat Valley', place: 'Kotayk', inscribed: '2000', image: geghard, imageCredit: '', imagePage: '', detail: 'Churches and tombs partly cut into the rock at the head of a dramatic gorge.', wiki: 'https://en.wikipedia.org/wiki/Geghard' },
{ name: 'Cathedral and Churches of Etchmiadzin and Zvartnots', place: 'Armavir', inscribed: '2000', image: etchmiadzin, imageCredit: '', imagePage: '', detail: 'The mother cathedral of the Armenian Church, old martyr churches and the ruins of round Zvartnots.', wiki: 'https://en.wikipedia.org/wiki/Etchmiadzin_Cathedral' },
{ name: 'Tatev Monastery', place: 'Syunik', inscribed: 'Not inscribed', image: tatev, imageCredit: '', imagePage: '', detail: 'A ninth-century monastery on the edge of a deep gorge, reached by a long cable car.', wiki: 'https://en.wikipedia.org/wiki/Tatev_Monastery' },
{ name: 'Noravank', place: 'Vayots Dzor', inscribed: 'Not inscribed', image: noravank, imageCredit: '', imagePage: '', detail: 'A 13th-century monastery among red cliffs.', wiki: 'https://en.wikipedia.org/wiki/Noravank' },
{ name: 'Temple of Garni', place: 'Kotayk', inscribed: 'Not inscribed', image: garni, imageCredit: '', imagePage: '', detail: 'A colonnaded temple of the first century, rebuilt from its fallen stones in the 1970s.', wiki: 'https://en.wikipedia.org/wiki/Garni_Temple' },
] };
