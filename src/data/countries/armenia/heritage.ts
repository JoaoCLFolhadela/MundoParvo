import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import haghpat from './heritage/haghpat.jpg';
import geghard from './heritage/geghard.jpg';
import etchmiadzin from './heritage/etchmiadzin.jpg';
import tatev from './heritage/tatev.jpg';
import noravank from './heritage/noravank.jpg';
import garni from './heritage/garni.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'Three sites are listed; the other places shown are notable ones that are not on the list.', source: { name: 'Wikipedia: List of World Heritage Sites in Armenia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Armenia' }, sites: [
{ name: 'Monasteries of Haghpat and Sanahin', place: 'Lori', inscribed: '1996', image: haghpat, imageCredit: 'Yerevantsi, CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Haghpat_aerial_2023.3.jpg', detail: 'Two monasteries of the 10th century on, great centres of learning in Armenian stone.', wiki: 'https://en.wikipedia.org/wiki/Haghpat_Monastery' },
{ name: 'Monastery of Geghard and the Upper Azat Valley', place: 'Kotayk', inscribed: '2000', image: geghard, imageCredit: 'Diego Delso, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Monasterio_de_Geghard,_Armenia,_2016-10-02,_DD_63.jpg', detail: 'Churches and tombs partly cut into the rock at the head of a dramatic gorge.', wiki: 'https://en.wikipedia.org/wiki/Geghard' },
{ name: 'Cathedral and Churches of Etchmiadzin and Zvartnots', place: 'Armavir', inscribed: '2000', image: etchmiadzin, imageCredit: 'Yerevantsi, CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Etchmiadzin_2025-3.jpg', detail: 'The mother cathedral of the Armenian Church, old martyr churches and the ruins of round Zvartnots.', wiki: 'https://en.wikipedia.org/wiki/Etchmiadzin_Cathedral' },
{ name: 'Tatev Monastery', place: 'Syunik', inscribed: 'Not inscribed', image: tatev, imageCredit: 'Well-read MountainMan, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:-2025.05_%D0%A2%D0%B0%D1%82%D0%B5%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_%D0%BC%D0%BE%D0%BD%D0%B0%D1%81%D1%82%D1%8B%D1%80%D1%8C_1.jpg', detail: 'A ninth-century monastery on the edge of a deep gorge, reached by a long cable car.', wiki: 'https://en.wikipedia.org/wiki/Tatev_Monastery' },
{ name: 'Noravank', place: 'Vayots Dzor', inscribed: 'Not inscribed', image: noravank, imageCredit: 'Eupator, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Noravank.JPG', detail: 'A 13th-century monastery among red cliffs.', wiki: 'https://en.wikipedia.org/wiki/Noravank' },
{ name: 'Temple of Garni', place: 'Kotayk', inscribed: 'Not inscribed', image: garni, imageCredit: 'Yerevantsi, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Garni_temple_2021_drone.jpg', detail: 'A colonnaded temple of the first century, rebuilt from its fallen stones in the 1970s.', wiki: 'https://en.wikipedia.org/wiki/Garni_Temple' },
] };
