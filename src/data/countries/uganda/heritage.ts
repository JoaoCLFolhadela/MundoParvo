import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import bwindi from './heritage/bwindi.jpg';
import rwenzori from './heritage/rwenzori.jpg';
import kasubi from './heritage/kasubi.jpg';
import nyero from './heritage/nyero.jpg';
import bigo from './heritage/bigo.jpg';
import mgahinga from './heritage/mgahinga.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'Three sites are listed; the other places shown are notable ones, most of them proposed for the list.', source: { name: 'Wikipedia: List of World Heritage Sites in Uganda', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Uganda' }, sites: [
{ name: 'Bwindi Impenetrable National Park', place: 'Southwest', inscribed: '1994', image: bwindi, imageCredit: 'CREDIT_bwindi', imagePage: 'PAGE_bwindi', detail: 'Ancient rainforest on steep ridges, home to about half of the wild mountain gorillas.', wiki: 'https://en.wikipedia.org/wiki/Bwindi_Impenetrable_National_Park' },
{ name: 'Rwenzori Mountains National Park', place: 'Western border', inscribed: '1994', image: rwenzori, imageCredit: 'CREDIT_rwenzori', imagePage: 'PAGE_rwenzori', detail: 'The "Mountains of the Moon", with glaciers, waterfalls and giant plants.', wiki: 'https://en.wikipedia.org/wiki/Rwenzori_Mountains' },
{ name: 'Tombs of Buganda Kings at Kasubi', place: 'Kampala', inscribed: '2001', image: kasubi, imageCredit: 'CREDIT_kasubi', imagePage: 'PAGE_kasubi', detail: 'A great thatched hall where four kings of Buganda are buried, restored after a fire in 2010.', wiki: 'https://en.wikipedia.org/wiki/Kasubi_Tombs' },
{ name: 'Nyero rock paintings', place: 'Kumi', inscribed: 'Not inscribed', image: nyero, imageCredit: 'CREDIT_nyero', imagePage: 'PAGE_nyero', detail: 'Red circles and other shapes painted on granite shelters long ago.', wiki: 'https://en.wikipedia.org/wiki/Nyero_rock_paintings' },
{ name: 'Bigo bya Mugenyi', place: 'Sembabule', inscribed: 'Not inscribed', image: bigo, imageCredit: 'CREDIT_bigo', imagePage: 'PAGE_bigo', detail: 'Long ditches and earth banks dug centuries ago beside the Katonga River.', wiki: 'https://en.wikipedia.org/wiki/Bigo_bya_Mugenyi' },
{ name: 'Mgahinga Gorilla National Park', place: 'Kisoro', inscribed: 'Not inscribed', image: mgahinga, imageCredit: 'CREDIT_mgahinga', imagePage: 'PAGE_mgahinga', detail: 'Volcano slopes with gorillas and golden monkeys, next to Rwanda and DR Congo.', wiki: 'https://en.wikipedia.org/wiki/Mgahinga_Gorilla_National_Park' },
] };
