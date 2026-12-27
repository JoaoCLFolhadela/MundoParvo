import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import lalibela from './heritage/lalibela.jpg';
import aksum from './heritage/aksum.jpg';
import fasilghebbi from './heritage/fasilghebbi.jpg';
import simien from './heritage/simien.jpg';
import harar from './heritage/harar.jpg';
import konso from './heritage/konso.jpg';

const site = (key: string, image: string, name: string, place: string, inscribed: string, detail: string, wiki: string) =>
  ({ name, place, inscribed, image, imageCredit: `CREDIT_${key}`, imagePage: `PAGE_${key}`, detail, wiki: `https://en.wikipedia.org/wiki/${wiki}` });

export const heritage: NonNullable<Culture['heritage']> = { total: 12, source: { name: 'Wikipedia: List of World Heritage Sites in Ethiopia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Ethiopia' }, sites: [
site('lalibela', lalibela, 'Rock-Hewn Churches of Lalibela', 'Amhara', '1978', 'Medieval churches cut down into solid rock, still in daily use.', 'Lalibela'),
site('simien', simien, 'Simien National Park', 'Amhara', '1978', 'Jagged mountains and deep cliffs with geladas and the walia ibex.', 'Simien_Mountains_National_Park'),
site('fasilghebbi', fasilghebbi, 'Fasil Ghebbi', 'Gondar', '1979', 'A walled compound of castles built by emperors from the 1600s.', 'Fasil_Ghebbi'),
site('aksum', aksum, 'Aksum', 'Tigray', '1980', 'Tall carved stone stelae of an ancient kingdom.', 'Aksum'),
site('harar', harar, 'Harar Jugol', 'Harari', '2006', 'A walled Muslim city of narrow lanes, many mosques and painted houses.', 'Harar'),
site('konso', konso, 'Konso Cultural Landscape', 'South Ethiopia', '2011', 'Stone-walled terraces and towns built and kept by the Konso people.', 'Konso_Cultural_Landscape'),
] };
