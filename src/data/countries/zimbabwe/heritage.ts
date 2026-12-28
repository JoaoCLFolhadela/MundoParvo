import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import victoriafalls from './heritage/victoriafalls.jpg';
import greatzimbabwe from './heritage/greatzimbabwe.jpg';
import khami from './heritage/khami.jpg';
import matobo from './heritage/matobo.jpg';
import manapools from './heritage/manapools.jpg';
import gonarezhou from './heritage/gonarezhou.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 5, note: 'The country has five World Heritage sites. The last card is on the tentative list, not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Zimbabwe', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Zimbabwe' }, sites: [
{ name: 'Great Zimbabwe', place: 'Masvingo', inscribed: '1986', image: greatzimbabwe, imageCredit: 'CREDIT_greatzimbabwe', imagePage: 'PAGE_greatzimbabwe', detail: 'Stone walls and a conical tower of a medieval Shona capital.', wiki: 'https://en.wikipedia.org/wiki/Great_Zimbabwe' },
{ name: 'Victoria Falls', place: 'Matabeleland North', inscribed: '1989', image: victoriafalls, imageCredit: 'CREDIT_victoriafalls', imagePage: 'PAGE_victoriafalls', detail: 'One of the widest sheets of falling water on Earth, shared with Zambia.', wiki: 'https://en.wikipedia.org/wiki/Victoria_Falls' },
{ name: 'Khami Ruins', place: 'Near Bulawayo', inscribed: '1986', image: khami, imageCredit: 'CREDIT_khami', imagePage: 'PAGE_khami', detail: 'Decorated stone terraces of the capital that followed Great Zimbabwe.', wiki: 'https://en.wikipedia.org/wiki/Khami' },
{ name: 'Matobo Hills', place: 'Matabeleland South', inscribed: '2003', image: matobo, imageCredit: 'CREDIT_matobo', imagePage: 'PAGE_matobo', detail: 'Granite domes and balancing rocks with thousands of years of rock art.', wiki: 'https://en.wikipedia.org/wiki/Matobo_National_Park' },
{ name: 'Mana Pools, Sapi and Chewore', place: 'Mashonaland West', inscribed: '1984', image: manapools, imageCredit: 'CREDIT_manapools', imagePage: 'PAGE_manapools', detail: 'Wild Zambezi floodplains full of elephants, hippos and crocodiles.', wiki: 'https://en.wikipedia.org/wiki/Mana_Pools_National_Park' },
{ name: 'Gonarezhou National Park', place: 'Masvingo', inscribed: 'Not inscribed', image: gonarezhou, imageCredit: 'CREDIT_gonarezhou', imagePage: 'PAGE_gonarezhou', detail: 'Savanna, sandstone cliffs and elephants in the far southeast.', wiki: 'https://en.wikipedia.org/wiki/Gonarezhou_National_Park' },
] };
