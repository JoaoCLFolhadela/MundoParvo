import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import memphis from './heritage/memphis.jpg';
import thebes from './heritage/thebes.jpg';
import nubia from './heritage/nubia.jpg';
import cairo from './heritage/cairo.jpg';
import catherine from './heritage/catherine.jpg';
import whales from './heritage/whales.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 7, source: { name: 'Wikipedia: List of World Heritage Sites in Egypt', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Egypt' }, sites: [
{ name: 'Memphis and its Necropolis', place: 'Giza to Dahshur', inscribed: '1979', image: memphis, imageCredit: 'CREDIT_memphis', imagePage: 'PAGE_memphis', detail: 'The pyramid fields of the old capital, including Giza and Saqqara.', wiki: 'https://en.wikipedia.org/wiki/Giza_pyramid_complex' },
{ name: 'Ancient Thebes', place: 'Luxor', inscribed: '1979', image: thebes, imageCredit: 'CREDIT_thebes', imagePage: 'PAGE_thebes', detail: 'The temples of Luxor and Karnak and the royal tombs across the river.', wiki: 'https://en.wikipedia.org/wiki/Thebes,_Egypt' },
{ name: 'Nubian Monuments', place: 'Abu Simbel to Philae', inscribed: '1979', image: nubia, imageCredit: 'CREDIT_nubia', imagePage: 'PAGE_nubia', detail: 'Temples saved from the waters of Lake Nasser, led by the colossi of Ramses II.', wiki: 'https://en.wikipedia.org/wiki/Abu_Simbel' },
{ name: 'Historic Cairo', place: 'Cairo', inscribed: '1979', image: cairo, imageCredit: 'CREDIT_cairo', imagePage: 'PAGE_cairo', detail: 'A dense old city of mosques, schools, markets and city gates.', wiki: 'https://en.wikipedia.org/wiki/Islamic_Cairo' },
{ name: 'Saint Catherine Area', place: 'South Sinai', inscribed: '2002', image: catherine, imageCredit: 'CREDIT_catherine', imagePage: 'PAGE_catherine', detail: 'An ancient walled monastery below the mountain where tradition says Moses received the Law.', wiki: 'https://en.wikipedia.org/wiki/Saint_Catherine%27s_Monastery' },
{ name: 'Wadi Al-Hitan (Whale Valley)', place: 'Faiyum', inscribed: '2005', image: whales, imageCredit: 'CREDIT_whales', imagePage: 'PAGE_whales', detail: 'Whale skeletons lying in the desert sand, from a time when it was sea.', wiki: 'https://en.wikipedia.org/wiki/Wadi_al_Hitan' },
] };
