import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import fez from './heritage/fez.jpg';
import marrakesh from './heritage/marrakesh.jpg';
import aitbenhaddou from './heritage/aitbenhaddou.jpg';
import meknes from './heritage/meknes.jpg';
import volubilis from './heritage/volubilis.jpg';
import essaouira from './heritage/essaouira.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 9, source: { name: 'Wikipedia: List of World Heritage Sites in Morocco', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Morocco' }, sites: [
{ name: 'Medina of Fez', place: 'Fès-Meknès', inscribed: '1981', image: fez, imageCredit: 'CREDIT_fez', imagePage: 'PAGE_fez', detail: 'A vast old town of lanes, madrasas and workshops.', wiki: 'https://en.wikipedia.org/wiki/Fes_el_Bali' },
{ name: 'Medina of Marrakesh', place: 'Marrakesh-Safi', inscribed: '1985', image: marrakesh, imageCredit: 'CREDIT_marrakesh', imagePage: 'PAGE_marrakesh', detail: 'Red walls, the Koutoubia minaret, palaces and the great square.', wiki: 'https://en.wikipedia.org/wiki/Marrakesh' },
{ name: 'Ksar of Aït Benhaddou', place: 'Drâa-Tafilalet', inscribed: '1987', image: aitbenhaddou, imageCredit: 'CREDIT_aitbenhaddou', imagePage: 'PAGE_aitbenhaddou', detail: 'A fortified village of earthen towers on an old caravan route.', wiki: 'https://en.wikipedia.org/wiki/A%C3%AFt_Benhaddou' },
{ name: 'Historic City of Meknes', place: 'Fès-Meknès', inscribed: '1996', image: meknes, imageCredit: 'CREDIT_meknes', imagePage: 'PAGE_meknes', detail: 'The walls and monumental gates of Sultan Moulay Ismail’s capital.', wiki: 'https://en.wikipedia.org/wiki/Meknes' },
{ name: 'Archaeological Site of Volubilis', place: 'Fès-Meknès', inscribed: '1997', image: volubilis, imageCredit: 'CREDIT_volubilis', imagePage: 'PAGE_volubilis', detail: 'Roman-era ruins with arches, columns and mosaics.', wiki: 'https://en.wikipedia.org/wiki/Volubilis' },
{ name: 'Medina of Essaouira', place: 'Marrakesh-Safi', inscribed: '2001', image: essaouira, imageCredit: 'CREDIT_essaouira', imagePage: 'PAGE_essaouira', detail: 'A walled 18th-century Atlantic port laid out on a European military plan.', wiki: 'https://en.wikipedia.org/wiki/Essaouira' },
] };
