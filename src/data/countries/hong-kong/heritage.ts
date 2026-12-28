import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import buddha from './heritage/buddha.jpg';
import peak from './heritage/peak.jpg';
import manmo from './heritage/manmo.jpg';
import chilin from './heritage/chilin.jpg';
import taikwun from './heritage/taikwun.jpg';
import kathingwai from './heritage/kathingwai.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 0, note: 'Hong Kong has no World Heritage site. These are well-known places that are not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in China', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_China' }, sites: [
{ name: 'Tian Tan Buddha', place: 'Lantau', inscribed: 'Not inscribed', image: buddha, imageCredit: 'Huangdan2060, CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Tian_Tan_Buddha_2023081302.jpg', detail: 'A great seated bronze Buddha above Po Lin Monastery, completed in 1993.', wiki: 'https://en.wikipedia.org/wiki/Tian_Tan_Buddha' },
{ name: 'Victoria Peak', place: 'Hong Kong Island', inscribed: 'Not inscribed', image: peak, imageCredit: 'This photo was taken by Anton Zelenov . Please credit this w, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:HongKong_view_from_Victoria_Peak.jpg', detail: 'The hill above Central, reached by funicular, with the classic view of the harbour.', wiki: 'https://en.wikipedia.org/wiki/Victoria_Peak' },
{ name: 'Man Mo Temple', place: 'Sheung Wan', inscribed: 'Not inscribed', image: manmo, imageCredit: 'Richard Mortel from Riyadh, Saudi Arabia, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Man_Mo_Temple,_1847-62,_Sheung_Wan,_Hong_Kong_(17)_(32748033042).jpg', detail: 'A 19th-century temple to the gods of literature and war, hung with coils of incense.', wiki: 'https://en.wikipedia.org/wiki/Man_Mo_Temple_(Hong_Kong)' },
{ name: 'Chi Lin Nunnery', place: 'Diamond Hill', inscribed: 'Not inscribed', image: chilin, imageCredit: 'Rob Young from United Kingdom, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Chi_Lin_Nunnery_(2037672635).jpg', detail: 'Buddhist halls rebuilt in timber in the style of the Tang dynasty, beside Nan Lian Garden.', wiki: 'https://en.wikipedia.org/wiki/Chi_Lin_Nunnery' },
{ name: 'Tai Kwun', place: 'Central', inscribed: 'Not inscribed', image: taikwun, imageCredit: 'SH6188, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Tai_Kwun_(1).jpg', detail: 'The old central police station, court and prison, restored as an arts centre.', wiki: 'https://en.wikipedia.org/wiki/Tai_Kwun' },
{ name: 'Kat Hing Wai', place: 'Kam Tin', inscribed: 'Not inscribed', image: kathingwai, imageCredit: 'Chong Fat, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:HK_KamTin_KatHingWai_2014_(brighter_version).jpg', detail: 'A walled village of the Tang clan, ringed by brick walls and a moat.', wiki: 'https://en.wikipedia.org/wiki/Kat_Hing_Wai' },
] };
