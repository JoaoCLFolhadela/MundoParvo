import type { Culture } from '../../types';
import lake from './heritage/lake.jpg';
import chongoni from './heritage/chongoni.jpg';
import mulanje from './heritage/mulanje.jpg';
import nyika from './heritage/nyika.jpg';
import chilwa from './heritage/chilwa.jpg';
import nkhotakota from './heritage/nkhotakota.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'Three sites are listed; the other places shown are on the tentative list, not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Malawi', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Malawi' }, sites: [
{ name: 'Lake Malawi National Park', place: 'Cape Maclear', inscribed: '1984', image: lake, imageCredit: 'CREDIT_lake', imagePage: 'PAGE_lake', detail: 'Clear water, rocky islands and a huge variety of cichlid fish.', wiki: 'https://en.wikipedia.org/wiki/Lake_Malawi_National_Park' },
{ name: 'Chongoni Rock-Art Area', place: 'Dedza hills', inscribed: '2006', image: chongoni, imageCredit: 'CREDIT_chongoni', imagePage: 'PAGE_chongoni', detail: '127 painted sites made by BaTwa hunters and later Chewa farmers.', wiki: 'https://en.wikipedia.org/wiki/Chongoni_Rock_Art_Area' },
{ name: 'Mount Mulanje Cultural Landscape', place: 'Southern Region', inscribed: '2025', image: mulanje, imageCredit: 'CREDIT_mulanje', imagePage: 'PAGE_mulanje', detail: 'A sacred mountain tied to spirits, rain and old traditions.', wiki: 'https://en.wikipedia.org/wiki/Mount_Mulanje' },
{ name: 'Nyika and Vwaza', place: 'Northern Region', inscribed: 'Not inscribed', image: nyika, imageCredit: 'CREDIT_nyika', imagePage: 'PAGE_nyika', detail: 'High grassland and marsh reserves rich in wildlife.', wiki: 'https://en.wikipedia.org/wiki/Nyika_National_Park' },
{ name: 'Lake Chilwa Wetland', place: 'Southern Region', inscribed: 'Not inscribed', image: chilwa, imageCredit: 'CREDIT_chilwa', imagePage: 'PAGE_chilwa', detail: 'A shallow lake that feeds fishers and many water birds.', wiki: 'https://en.wikipedia.org/wiki/Lake_Chilwa' },
{ name: 'Slave Route and Livingstone Trail', place: 'Nkhotakota and elsewhere', inscribed: 'Not inscribed', image: nkhotakota, imageCredit: 'CREDIT_nkhotakota', imagePage: 'PAGE_nkhotakota', detail: 'Places recalling the East African slave trade and David Livingstone’s journeys.', wiki: 'https://en.wikipedia.org/wiki/Nkhotakota' },
] };
