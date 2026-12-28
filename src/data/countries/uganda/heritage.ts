import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import bwindi from './heritage/bwindi.jpg';
import rwenzori from './heritage/rwenzori.jpg';
import kasubi from './heritage/kasubi.jpg';
import nyero from './heritage/nyero.jpg';
import bigo from './heritage/bigo.jpg';
import mgahinga from './heritage/mgahinga.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'Three sites are listed; the other places shown are notable ones, most of them proposed for the list.', source: { name: 'Wikipedia: List of World Heritage Sites in Uganda', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Uganda' }, sites: [
{ name: 'Bwindi Impenetrable National Park', place: 'Southwest', inscribed: '1994', image: bwindi, imageCredit: 'Martijn.Munneke from Netherlands, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Bwindi_NP_(6734885541).jpg', detail: 'Ancient rainforest on steep ridges, home to about half of the wild mountain gorillas.', wiki: 'https://en.wikipedia.org/wiki/Bwindi_Impenetrable_National_Park' },
{ name: 'Rwenzori Mountains National Park', place: 'Western border', inscribed: '1994', image: rwenzori, imageCredit: 'Nick06, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:1172_ruwenzori.jpg', detail: 'The "Mountains of the Moon", with glaciers, waterfalls and giant plants.', wiki: 'https://en.wikipedia.org/wiki/Rwenzori_Mountains' },
{ name: 'Tombs of Buganda Kings at Kasubi', place: 'Kampala', inscribed: '2001', image: kasubi, imageCredit: 'not not phil from SF, CA, US, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kampala_Kasubi_Tombs.jpg', detail: 'A great thatched hall where four kings of Buganda are buried, restored after a fire in 2010.', wiki: 'https://en.wikipedia.org/wiki/Kasubi_Tombs' },
{ name: 'Nyero rock paintings', place: 'Kumi', inscribed: 'Not inscribed', image: nyero, imageCredit: 'Carsten Johannes M., CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Nyero_Rockpaintings.jpg', detail: 'Red circles and other shapes painted on granite shelters long ago.', wiki: 'https://en.wikipedia.org/wiki/Nyero_rock_paintings' },
{ name: 'Bigo bya Mugenyi', place: 'Sembabule', inscribed: 'Not inscribed', image: bigo, imageCredit: '', imagePage: '', detail: 'Long ditches and earth banks dug centuries ago beside the Katonga River.', wiki: 'https://en.wikipedia.org/wiki/Bigo_bya_Mugenyi' },
{ name: 'Mgahinga Gorilla National Park', place: 'Kisoro', inscribed: 'Not inscribed', image: mgahinga, imageCredit: 'Nina R from Africa, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Mgahinga_Gorilla_National_Park,_Uganda_(31467129021).jpg', detail: 'Volcano slopes with gorillas and golden monkeys, next to Rwanda and DR Congo.', wiki: 'https://en.wikipedia.org/wiki/Mgahinga_Gorilla_National_Park' },
] };
