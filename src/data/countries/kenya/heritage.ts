import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import lamu from './heritage/lamu.jpg';
import fortjesus from './heritage/fortjesus.jpg';
import mountkenya from './heritage/mountkenya.jpg';
import turkana from './heritage/turkana.jpg';
import lakes from './heritage/lakes.jpg';
import gedi from './heritage/gedi.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 8, source: { name: 'Wikipedia: List of World Heritage Sites in Kenya', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Kenya' }, sites: [
{ name: 'Lake Turkana National Parks', place: 'Northern Kenya', inscribed: '1997', image: turkana, imageCredit: 'AdamPG, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Lake_turkana.jpg', detail: 'A desert lake with islands, crocodiles, birds and rich fossil beds.', wiki: 'https://en.wikipedia.org/wiki/Lake_Turkana' },
{ name: 'Mount Kenya National Park and Forest', place: 'Central Kenya', inscribed: '1997', image: mountkenya, imageCredit: 'Don Elvis Muraya, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:MtKenya.jpg', detail: 'Peaks, glaciers, moorland and forest around an extinct volcano.', wiki: 'https://en.wikipedia.org/wiki/Mount_Kenya' },
{ name: 'Lamu Old Town', place: 'Lamu Island', inscribed: '2001', image: lamu, imageCredit: 'Almaddy2022, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Lamu_Old_Town.jpg', detail: 'A Swahili town of coral stone houses, carved doors and narrow lanes.', wiki: 'https://en.wikipedia.org/wiki/Lamu' },
{ name: 'Fort Jesus', place: 'Mombasa', inscribed: '2011', image: fortjesus, imageCredit: 'Maingi030, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Fort_Jesus_at_the_Mombasa_Island.jpg', detail: 'A Portuguese fort of the 1590s guarding the old harbour.', wiki: 'https://en.wikipedia.org/wiki/Fort_Jesus' },
{ name: 'Kenya Lake System in the Great Rift Valley', place: 'Rift Valley', inscribed: '2011', image: lakes, imageCredit: 'Daryona, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Flamingos_in_Lake_Nakuru_1.jpg', detail: 'Three shallow lakes, Bogoria, Nakuru and Elementaita, crowded with flamingos and other birds.', wiki: 'https://en.wikipedia.org/wiki/Lake_Bogoria' },
{ name: 'Historic Town and Archaeological Site of Gedi', place: 'Kilifi County', inscribed: '2024', image: gedi, imageCredit: 'Mgiganteus, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Great_Mosque_of_Gede.jpg', detail: 'Ruins of a Swahili town with mosques and a palace, hidden in forest.', wiki: 'https://en.wikipedia.org/wiki/Gedi_Ruins' },
] };
