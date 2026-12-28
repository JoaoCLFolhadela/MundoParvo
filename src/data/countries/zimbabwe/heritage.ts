import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import victoriafalls from './heritage/victoriafalls.jpg';
import greatzimbabwe from './heritage/greatzimbabwe.jpg';
import khami from './heritage/khami.jpg';
import matobo from './heritage/matobo.jpg';
import manapools from './heritage/manapools.jpg';
import gonarezhou from './heritage/gonarezhou.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 5, note: 'The country has five World Heritage sites. The last card is on the tentative list, not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Zimbabwe', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Zimbabwe' }, sites: [
{ name: 'Great Zimbabwe', place: 'Masvingo', inscribed: '1986', image: greatzimbabwe, imageCredit: 'Andrew Moore from Johannesburg, South Africa, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Conical_Tower_-_Great_Enclosure_III_(33736918448).jpg', detail: 'Stone walls and a conical tower of a medieval Shona capital.', wiki: 'https://en.wikipedia.org/wiki/Great_Zimbabwe' },
{ name: 'Victoria Falls', place: 'Matabeleland North', inscribed: '1989', image: victoriafalls, imageCredit: 'Diego Delso, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Cataratas_Victoria,_Zambia-Zimbabue,_2018-07-27,_DD_04.jpg', detail: 'One of the widest sheets of falling water on Earth, shared with Zambia.', wiki: 'https://en.wikipedia.org/wiki/Victoria_Falls' },
{ name: 'Khami Ruins', place: 'Near Bulawayo', inscribed: '1986', image: khami, imageCredit: 'Digr, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:ZW_Khami_Ruins.JPG', detail: 'Decorated stone terraces of the capital that followed Great Zimbabwe.', wiki: 'https://en.wikipedia.org/wiki/Khami' },
{ name: 'Matobo Hills', place: 'Matabeleland South', inscribed: '2003', image: matobo, imageCredit: 'Susan Adams, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Balancing_Rocks_in_Matopos_National_Park.jpg', detail: 'Granite domes and balancing rocks with thousands of years of rock art.', wiki: 'https://en.wikipedia.org/wiki/Matobo_National_Park' },
{ name: 'Mana Pools, Sapi and Chewore', place: 'Mashonaland West', inscribed: '1984', image: manapools, imageCredit: 'Babakathy, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Island_in_the_Zambezi_River_at_Mana_Pools_National_Park.jpg', detail: 'Wild Zambezi floodplains full of elephants, hippos and crocodiles.', wiki: 'https://en.wikipedia.org/wiki/Mana_Pools_National_Park' },
{ name: 'Gonarezhou National Park', place: 'Masvingo', inscribed: 'Not inscribed', image: gonarezhou, imageCredit: 'Babakathy, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Makokwani.JPG', detail: 'Savanna, sandstone cliffs and elephants in the far southeast.', wiki: 'https://en.wikipedia.org/wiki/Gonarezhou_National_Park' },
] };
