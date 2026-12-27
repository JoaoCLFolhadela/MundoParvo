import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import casbah from './heritage/casbah.jpg';
import tipasa from './heritage/tipasa.jpg';
import timgad from './heritage/timgad.jpg';
import djemila from './heritage/djemila.jpg';
import mzab from './heritage/mzab.jpg';
import tassili from './heritage/tassili.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 7, source: { name: 'Wikipedia: List of World Heritage Sites in Algeria', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Algeria' }, sites: [
{ name: "Casbah of Algiers", place: "Algiers", inscribed: '1992', image: casbah, imageCredit: 'Thiguemi Abersi, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:The_Casbah_Of_Algiers.jpg', detail: "The old hillside town of lanes, mosques and Ottoman houses.", wiki: "https://en.wikipedia.org/wiki/Casbah_of_Algiers" },
{ name: "Tipasa", place: "Tipaza", inscribed: '1982', image: tipasa, imageCredit: 'Bernard Gagnon, CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:View_of_Tipasa_01.jpg', detail: "Phoenician and Roman ruins right by the sea.", wiki: "https://en.wikipedia.org/wiki/Tipasa" },
{ name: "Timgad", place: "Batna", inscribed: '1982', image: timgad, imageCredit: 'Dan Sloan, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Timgad_(15685889550).jpg', detail: "A Roman town laid out on a neat grid, with the Arch of Trajan.", wiki: "https://en.wikipedia.org/wiki/Timgad" },
{ name: "Djémila", place: "Sétif", inscribed: '1982', image: djemila, imageCredit: 'Alioueche Mokhtar, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Roman_Ruins_of_Djemila_in_S%C3%A9tif,_Algeria.jpg', detail: "A Roman mountain town with forums, temples and fine mosaics.", wiki: "https://en.wikipedia.org/wiki/Djémila" },
{ name: "M’Zab Valley", place: "Ghardaïa", inscribed: '1982', image: mzab, imageCredit: 'Addounya (original uploader at en.wikipedia ), Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Ksar_Gharda%C3%AFa,_Algeria_2006.jpg', detail: "Five fortified towns built by Ibadi Muslims from about a thousand years ago.", wiki: "https://en.wikipedia.org/wiki/M'zab" },
{ name: "Tassili n’Ajjer", place: "Djanet", inscribed: '1982', image: tassili, imageCredit: 'IssamBarhoumi, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:The_Tanzoumaitak_cave_painting_in_Tassili_n%27ajjer.jpg', detail: "Rock forests and thousands of prehistoric paintings and engravings.", wiki: "https://en.wikipedia.org/wiki/Tassili_n'Ajjer" },
] };
