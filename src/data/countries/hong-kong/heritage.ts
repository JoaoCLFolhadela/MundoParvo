import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import buddha from './heritage/buddha.jpg';
import peak from './heritage/peak.jpg';
import manmo from './heritage/manmo.jpg';
import chilin from './heritage/chilin.jpg';
import taikwun from './heritage/taikwun.jpg';
import kathingwai from './heritage/kathingwai.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 0, note: 'Hong Kong has no World Heritage site. These are well-known places that are not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in China', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_China' }, sites: [
{ name: 'Tian Tan Buddha', place: 'Lantau', inscribed: 'Not inscribed', image: buddha, imageCredit: 'CREDIT_buddha', imagePage: 'PAGE_buddha', detail: 'A great seated bronze Buddha above Po Lin Monastery, completed in 1993.', wiki: 'https://en.wikipedia.org/wiki/Tian_Tan_Buddha' },
{ name: 'Victoria Peak', place: 'Hong Kong Island', inscribed: 'Not inscribed', image: peak, imageCredit: 'CREDIT_peak', imagePage: 'PAGE_peak', detail: 'The hill above Central, reached by funicular, with the classic view of the harbour.', wiki: 'https://en.wikipedia.org/wiki/Victoria_Peak' },
{ name: 'Man Mo Temple', place: 'Sheung Wan', inscribed: 'Not inscribed', image: manmo, imageCredit: 'CREDIT_manmo', imagePage: 'PAGE_manmo', detail: 'A 19th-century temple to the gods of literature and war, hung with coils of incense.', wiki: 'https://en.wikipedia.org/wiki/Man_Mo_Temple_(Hong_Kong)' },
{ name: 'Chi Lin Nunnery', place: 'Diamond Hill', inscribed: 'Not inscribed', image: chilin, imageCredit: 'CREDIT_chilin', imagePage: 'PAGE_chilin', detail: 'Buddhist halls rebuilt in timber in the style of the Tang dynasty, beside Nan Lian Garden.', wiki: 'https://en.wikipedia.org/wiki/Chi_Lin_Nunnery' },
{ name: 'Tai Kwun', place: 'Central', inscribed: 'Not inscribed', image: taikwun, imageCredit: 'CREDIT_taikwun', imagePage: 'PAGE_taikwun', detail: 'The old central police station, court and prison, restored as an arts centre.', wiki: 'https://en.wikipedia.org/wiki/Tai_Kwun' },
{ name: 'Kat Hing Wai', place: 'Kam Tin', inscribed: 'Not inscribed', image: kathingwai, imageCredit: 'CREDIT_kathingwai', imagePage: 'PAGE_kathingwai', detail: 'A walled village of the Tang clan, ringed by brick walls and a moat.', wiki: 'https://en.wikipedia.org/wiki/Kat_Hing_Wai' },
] };
