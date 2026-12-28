import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import sarazm from './heritage/sarazm.jpg';
import pamirs from './heritage/pamirs.jpg';
import panjakent from './heritage/panjakent.jpg';
import tigrovaya from './heritage/tigrovaya.jpg';
import khuttal from './heritage/khuttal.jpg';
import hisor from './heritage/hisor.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 5, note: 'Tajikistan has five World Heritage sites. The last card is a well-known place that is not inscribed.', source: {"name": "Wikipedia: List of World Heritage Sites in Tajikistan", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Tajikistan"}, sites: [
{ name: "Proto-urban Site of Sarazm", place: "Sughd", inscribed: "2010", image: sarazm, imageCredit: 'CREDIT_sarazm', imagePage: 'PAGE_sarazm', detail: "Remains of a settlement over 5,000 years old, an early centre of farming and metalwork.", wiki: 'https://en.wikipedia.org/wiki/Sarazm' },
{ name: "Tajik National Park", place: "The Pamirs", inscribed: "2013", image: pamirs, imageCredit: 'CREDIT_pamirs', imagePage: 'PAGE_pamirs', detail: "High peaks, glaciers and lakes across a vast part of the country.", wiki: 'https://en.wikipedia.org/wiki/Tajik_National_Park' },
{ name: "Zarafshan-Karakum Corridor", place: "Zarafshan Valley", inscribed: "2023", image: panjakent, imageCredit: 'CREDIT_panjakent', imagePage: 'PAGE_panjakent', detail: "A stretch of the Silk Roads shared with Uzbekistan and Turkmenistan, with the ruins of ancient Panjakent.", wiki: 'https://en.wikipedia.org/wiki/Panjakent' },
{ name: "Tugay forests of Tigrovaya Balka", place: "Khatlon", inscribed: "2023", image: tigrovaya, imageCredit: 'CREDIT_tigrovaya', imagePage: 'PAGE_tigrovaya', detail: "Rare riverside forest in the far south, a refuge for the Bukhara deer.", wiki: 'https://en.wikipedia.org/wiki/Tigrovaya_Balka_Nature_Reserve' },
{ name: "Cultural Heritage Sites of Ancient Khuttal", place: "Khatlon", inscribed: "2025", image: khuttal, imageCredit: 'CREDIT_khuttal', imagePage: 'PAGE_khuttal', detail: "Towns, temples and palaces of a medieval kingdom on the Silk Roads, including a Buddhist monastery.", wiki: 'https://en.wikipedia.org/wiki/Ajina_Teppe' },
{ name: "Hisor Fortress", place: "Near Dushanbe", inscribed: "Not inscribed", image: hisor, imageCredit: 'CREDIT_hisor', imagePage: 'PAGE_hisor', detail: "A great gateway and old walls, seat of the governors under the Emirate of Bukhara.", wiki: 'https://en.wikipedia.org/wiki/Hisor_Fortress' },
] };
