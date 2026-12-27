import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import lalibela from './heritage/lalibela.jpg';
import aksum from './heritage/aksum.jpg';
import fasilghebbi from './heritage/fasilghebbi.jpg';
import simien from './heritage/simien.jpg';
import harar from './heritage/harar.jpg';
import konso from './heritage/konso.jpg';

const site = (image: string, name: string, place: string, inscribed: string, detail: string, wiki: string, imageCredit: string, imagePage: string) =>
  ({ name, place, inscribed, image, imageCredit, imagePage, detail, wiki: `https://en.wikipedia.org/wiki/${wiki}` });

export const heritage: NonNullable<Culture['heritage']> = { total: 12, source: { name: 'Wikipedia: List of World Heritage Sites in Ethiopia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Ethiopia' }, sites: [
site(lalibela, 'Rock-Hewn Churches of Lalibela', 'Amhara', '1978', 'Medieval churches cut down into solid rock, still in daily use.', 'Lalibela', 'Sailko, CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Lalibela,_san_giorgio,_esterno_24.jpg'),
site(simien, 'Simien National Park', 'Amhara', '1978', 'Jagged mountains and deep cliffs with geladas and the walia ibex.', 'Simien_Mountains_National_Park', 'Hulivili, CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Semien_Mountains_9.jpg'),
site(fasilghebbi, 'Fasil Ghebbi', 'Gondar', '1979', 'A walled compound of castles built by emperors from the 1600s.', 'Fasil_Ghebbi', 'Bernard Gagnon, CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Fasilides_Palace_01.jpg'),
site(aksum, 'Aksum', 'Tigray', '1980', 'Tall carved stone stelae of an ancient kingdom.', 'Aksum', 'Bair175, CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Large_obelisk_in_Axum,_Ethiopia.jpg'),
site(harar, 'Harar Jugol', 'Harari', '2006', 'A walled Muslim city of narrow lanes, many mosques and painted houses.', 'Harar', 'Rod Waddington from Kergunyah, Australia, CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:City_Gate,_Harar_Jugol_(14464345823).jpg'),
site(konso, 'Konso Cultural Landscape', 'South Ethiopia', '2011', 'Stone-walled terraces and towns built and kept by the Konso people.', 'Konso_Cultural_Landscape', 'David Stanley from Nanaimo, Canada, CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Hilltop_Village_(11549489463).jpg'),
] };
