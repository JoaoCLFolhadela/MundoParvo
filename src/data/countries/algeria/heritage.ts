import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import casbah from './heritage/casbah.jpg';
import tipasa from './heritage/tipasa.jpg';
import timgad from './heritage/timgad.jpg';
import djemila from './heritage/djemila.jpg';
import mzab from './heritage/mzab.jpg';
import tassili from './heritage/tassili.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 7, source: { name: 'Wikipedia: List of World Heritage Sites in Algeria', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Algeria' }, sites: [
{ name: "Casbah of Algiers", place: "Algiers", inscribed: '1992', image: casbah, imageCredit: 'CREDIT_casbah', imagePage: 'PAGE_casbah', detail: "The old hillside town of lanes, mosques and Ottoman houses.", wiki: "https://en.wikipedia.org/wiki/Casbah_of_Algiers" },
{ name: "Tipasa", place: "Tipaza", inscribed: '1982', image: tipasa, imageCredit: 'CREDIT_tipasa', imagePage: 'PAGE_tipasa', detail: "Phoenician and Roman ruins right by the sea.", wiki: "https://en.wikipedia.org/wiki/Tipasa" },
{ name: "Timgad", place: "Batna", inscribed: '1982', image: timgad, imageCredit: 'CREDIT_timgad', imagePage: 'PAGE_timgad', detail: "A Roman town laid out on a neat grid, with the Arch of Trajan.", wiki: "https://en.wikipedia.org/wiki/Timgad" },
{ name: "Djémila", place: "Sétif", inscribed: '1982', image: djemila, imageCredit: 'CREDIT_djemila', imagePage: 'PAGE_djemila', detail: "A Roman mountain town with forums, temples and fine mosaics.", wiki: "https://en.wikipedia.org/wiki/Djémila" },
{ name: "M’Zab Valley", place: "Ghardaïa", inscribed: '1982', image: mzab, imageCredit: 'CREDIT_mzab', imagePage: 'PAGE_mzab', detail: "Five fortified towns built by Ibadi Muslims from about a thousand years ago.", wiki: "https://en.wikipedia.org/wiki/M'zab" },
{ name: "Tassili n’Ajjer", place: "Djanet", inscribed: '1982', image: tassili, imageCredit: 'CREDIT_tassili', imagePage: 'PAGE_tassili', detail: "Rock forests and thousands of prehistoric paintings and engravings.", wiki: "https://en.wikipedia.org/wiki/Tassili_n'Ajjer" },
] };
