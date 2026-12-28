import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import alain from './heritage/alain.jpg';
import faya from './heritage/faya.jpg';
import grandmosque from './heritage/grandmosque.jpg';
import bidya from './heritage/bidya.jpg';
import fahidi from './heritage/fahidi.jpg';
import wadiWurayah from './heritage/wadi-wurayah.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'The country has three World Heritage sites. The other cards are well-known places that are not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in the United Arab Emirates', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_the_United_Arab_Emirates' }, sites: [
{ name: "Cultural Sites of Al Ain", place: "Abu Dhabi", inscribed: '2011', image: alain, imageCredit: 'Shahinmusthafa Shahin Olakara, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Jabal_hafeet_shahin.jpg', detail: "Stone tombs, ancient wells and oases watered by old underground channels.", wiki: 'https://en.wikipedia.org/wiki/Al_Ain' },
{ name: "Faya Palaeolandscape", place: "Sharjah", inscribed: '2025', image: faya, imageCredit: 'Alexandermcnabb, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Jebel_Faya.jpg', detail: "A desert ridge with traces of human life going back more than 200,000 years.", wiki: 'https://en.wikipedia.org/wiki/Jebel_Faya' },
{ name: "Wadi Wurayah", place: "Fujairah", inscribed: '2026', image: wadiWurayah, imageCredit: 'Bin Al Stroker, CC BY 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Wadi_Wurayah_in_Fujairah_-_United_Arab_Emirates_-_panoramio_(1).jpg', detail: "A mountain valley with year-round water and rare wildlife.", wiki: 'https://en.wikipedia.org/wiki/Wadi_Wurayah' },
{ name: "Sheikh Zayed Grand Mosque", place: "Abu Dhabi", inscribed: 'Not inscribed', image: grandmosque, imageCredit: 'Guilhem Vellut from Annecy, France, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Sheikh_Zayed_Grand_Mosque_@_Abu_Dhabi_(15856602738).jpg', detail: "A vast white marble mosque with many domes, open to visitors of all faiths.", wiki: 'https://en.wikipedia.org/wiki/Sheikh_Zayed_Grand_Mosque' },
{ name: "Al Bidya Mosque", place: "Fujairah", inscribed: 'Not inscribed', image: bidya, imageCredit: 'Bobak Ha\'Eri, CC BY 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:2011-0209-Al_Badiyah_Mosque.jpg', detail: "A small mud-brick and stone mosque, among the oldest in the country.", wiki: 'https://en.wikipedia.org/wiki/Al_Badiyah_Mosque' },
{ name: "Al Fahidi Historical District", place: "Dubai", inscribed: 'Not inscribed', image: fahidi, imageCredit: 'Diego Delso, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Camello_y_campamento,_Al_Bastakiya,_Dubai,_2009-11-23,_DD_8878.jpg', detail: "Lanes of courtyard houses with wind towers beside Dubai Creek.", wiki: 'https://en.wikipedia.org/wiki/Al_Fahidi_Historical_Neighbourhood' },
] };
