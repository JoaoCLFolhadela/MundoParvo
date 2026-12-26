import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import borobudur from './heritage/borobudur.jpg';
import prambanan from './heritage/prambanan.jpg';
import komodo from './heritage/komodo.jpg';
import ujungkulon from './heritage/ujungkulon.jpg';
import lorentz from './heritage/lorentz.jpg';
import leuser from './heritage/leuser.jpg';
import subak from './heritage/subak.jpg';
import sawahlunto from './heritage/sawahlunto.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 10, source: {"name": "CIA World Factbook: Indonesia", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/id.json"}, sites: [
{ name: "Borobudur Temple Compounds", place: "Central Java", inscribed: '1991', image: borobudur, imageCredit: 'Heri nugroho, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Pradaksina.jpg', detail: "A huge Buddhist monument of stacked terraces, reliefs and stupas from about the 9th century.", wiki: "https://en.wikipedia.org/wiki/Borobudur", visitors: { count: 1300000, qualifier: 'about', year: '2024', confidence: 'official', source: { name: 'Taman Wisata Borobudur, via Radar Magelang', url: 'https://radarmagelang.jawapos.com/mungkid/685484344/tahun-2025-targetkan-17-juta-wisatawan-kunjungi-candi-borobudur-magelang' } } },
{ name: "Prambanan Temple Compounds", place: "Yogyakarta", inscribed: '1991', image: prambanan, imageCredit: 'CEphoto, Uwe Aranas, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Yogyakarta_Indonesia_Prambanan-temple-complex-02.jpg', detail: "Tall Hindu temples of the 9th century.", wiki: "https://en.wikipedia.org/wiki/Prambanan" },
{ name: "Komodo National Park", place: "East Nusa Tenggara", inscribed: '1991', image: komodo, imageCredit: 'Adhi Rachdian from Indonesia, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Komodo_dragon_at_Komodo_National_Park.jpg', detail: "Islands and reefs, home of the Komodo dragon.", wiki: "https://en.wikipedia.org/wiki/Komodo_National_Park", visitors: { count: 432217, year: '2025', confidence: 'estimate', source: { name: 'Expat Life Indonesia', url: 'https://expatlifeindonesia.com/?p=15787' } } },
{ name: "Ujung Kulon National Park", place: "Banten", inscribed: '1991', image: ujungkulon, imageCredit: 'Achmad Soerio Hutomo, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ujung_Kulon_National_Park,_2014.jpg', detail: "Lowland forest sheltering the last Javan rhinos.", wiki: "https://en.wikipedia.org/wiki/Ujung_Kulon_National_Park" },
{ name: "Lorentz National Park", place: "Papua", inscribed: '1999', image: lorentz, imageCredit: 'Ganjarmustika1904, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Taman_Nasional_Lorentz.jpg', detail: "Wild land running from snowy peaks to the sea.", wiki: "https://en.wikipedia.org/wiki/Lorentz_National_Park" },
{ name: "Tropical Rainforest Heritage of Sumatra", place: "Sumatra", inscribed: '2004', image: leuser, imageCredit: 'Junaidi Hanafiah, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Taman_Nasional_Gunung_Leuser.jpg', detail: "Three parks of rainforest with tigers, elephants and orangutans.", wiki: "https://en.wikipedia.org/wiki/Gunung_Leuser_National_Park" },
{ name: "Cultural Landscape of Bali: the Subak System", place: "Bali", inscribed: '2012', image: subak, imageCredit: 'Arabsalam, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Batukaru1.JPG', detail: "Rice terraces and water temples run by farmers’ cooperatives.", wiki: "https://en.wikipedia.org/wiki/Subak_(irrigation)" },
{ name: "Ombilin Coal Mining Heritage", place: "West Sumatra", inscribed: '2019', image: sawahlunto, imageCredit: 'Rhmtdns, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Sawahlunto_20191020.jpg', detail: "A colonial coal town with its mine works and railway.", wiki: "https://en.wikipedia.org/wiki/Sawahlunto" },
] };
