import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import alain from './heritage/alain.jpg';
import faya from './heritage/faya.jpg';
import wurayah from './heritage/wurayah.jpg';
import grandmosque from './heritage/grandmosque.jpg';
import bidya from './heritage/bidya.jpg';
import fahidi from './heritage/fahidi.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'The country has three World Heritage sites. The other cards are well-known places that are not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in the United Arab Emirates', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_the_United_Arab_Emirates' }, sites: [
{ name: "Cultural Sites of Al Ain", place: "Abu Dhabi", inscribed: '2011', image: alain, imageCredit: 'CREDIT_alain', imagePage: 'PAGE_alain', detail: "Stone tombs, ancient wells and oases watered by old underground channels.", wiki: 'https://en.wikipedia.org/wiki/Al_Ain' },
{ name: "Faya Palaeolandscape", place: "Sharjah", inscribed: '2025', image: faya, imageCredit: 'CREDIT_faya', imagePage: 'PAGE_faya', detail: "A desert ridge with traces of human life going back more than 200,000 years.", wiki: 'https://en.wikipedia.org/wiki/Jebel_Faya' },
{ name: "Wadi Wurayah", place: "Fujairah", inscribed: '2026', image: wurayah, imageCredit: 'CREDIT_wurayah', imagePage: 'PAGE_wurayah', detail: "A mountain valley with year-round water and rare wildlife.", wiki: 'https://en.wikipedia.org/wiki/Wadi_Wurayah' },
{ name: "Sheikh Zayed Grand Mosque", place: "Abu Dhabi", inscribed: 'Not inscribed', image: grandmosque, imageCredit: 'CREDIT_grandmosque', imagePage: 'PAGE_grandmosque', detail: "A vast white marble mosque with many domes, open to visitors of all faiths.", wiki: 'https://en.wikipedia.org/wiki/Sheikh_Zayed_Grand_Mosque' },
{ name: "Al Bidya Mosque", place: "Fujairah", inscribed: 'Not inscribed', image: bidya, imageCredit: 'CREDIT_bidya', imagePage: 'PAGE_bidya', detail: "A small mud-brick and stone mosque, among the oldest in the country.", wiki: 'https://en.wikipedia.org/wiki/Al_Badiyah_Mosque' },
{ name: "Al Fahidi Historical District", place: "Dubai", inscribed: 'Not inscribed', image: fahidi, imageCredit: 'CREDIT_fahidi', imagePage: 'PAGE_fahidi', detail: "Lanes of courtyard houses with wind towers beside Dubai Creek.", wiki: 'https://en.wikipedia.org/wiki/Al_Fahidi_Historical_Neighbourhood' },
] };
