import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import lamu from './heritage/lamu.jpg';
import fortjesus from './heritage/fortjesus.jpg';
import mountkenya from './heritage/mountkenya.jpg';
import turkana from './heritage/turkana.jpg';
import lakes from './heritage/lakes.jpg';
import gedi from './heritage/gedi.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 8, source: { name: 'Wikipedia: List of World Heritage Sites in Kenya', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Kenya' }, sites: [
{ name: 'Lake Turkana National Parks', place: 'Northern Kenya', inscribed: '1997', image: turkana, imageCredit: 'CREDIT_turkana', imagePage: 'PAGE_turkana', detail: 'A desert lake with islands, crocodiles, birds and rich fossil beds.', wiki: 'https://en.wikipedia.org/wiki/Lake_Turkana' },
{ name: 'Mount Kenya National Park and Forest', place: 'Central Kenya', inscribed: '1997', image: mountkenya, imageCredit: 'CREDIT_mountkenya', imagePage: 'PAGE_mountkenya', detail: 'Peaks, glaciers, moorland and forest around an extinct volcano.', wiki: 'https://en.wikipedia.org/wiki/Mount_Kenya' },
{ name: 'Lamu Old Town', place: 'Lamu Island', inscribed: '2001', image: lamu, imageCredit: 'CREDIT_lamu', imagePage: 'PAGE_lamu', detail: 'A Swahili town of coral stone houses, carved doors and narrow lanes.', wiki: 'https://en.wikipedia.org/wiki/Lamu' },
{ name: 'Fort Jesus', place: 'Mombasa', inscribed: '2011', image: fortjesus, imageCredit: 'CREDIT_fortjesus', imagePage: 'PAGE_fortjesus', detail: 'A Portuguese fort of the 1590s guarding the old harbour.', wiki: 'https://en.wikipedia.org/wiki/Fort_Jesus' },
{ name: 'Kenya Lake System in the Great Rift Valley', place: 'Rift Valley', inscribed: '2011', image: lakes, imageCredit: 'CREDIT_lakes', imagePage: 'PAGE_lakes', detail: 'Three shallow lakes, Bogoria, Nakuru and Elementaita, crowded with flamingos and other birds.', wiki: 'https://en.wikipedia.org/wiki/Lake_Bogoria' },
{ name: 'Historic Town and Archaeological Site of Gedi', place: 'Kilifi County', inscribed: '2024', image: gedi, imageCredit: 'CREDIT_gedi', imagePage: 'PAGE_gedi', detail: 'Ruins of a Swahili town with mosques and a palace, hidden in forest.', wiki: 'https://en.wikipedia.org/wiki/Gedi_Ruins' },
] };
