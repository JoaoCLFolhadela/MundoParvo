import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import sarazm from './heritage/sarazm.jpg';
import pamirs from './heritage/pamirs.jpg';
import hisor from './heritage/hisor.jpg';
import zarafshanKarakumCorridor from './heritage/zarafshan-karakum-corridor.jpg';
import tugayForestsOfTigrovayaBalka from './heritage/tugay-forests-of-tigrovaya-balka.jpg';
import culturalHeritageSitesOfAncientKhuttal from './heritage/cultural-heritage-sites-of-ancient-khuttal.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 5, note: 'Tajikistan has five World Heritage sites. The last card is a well-known place that is not inscribed.', source: {"name": "Wikipedia: List of World Heritage Sites in Tajikistan", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Tajikistan"}, sites: [
{ name: "Proto-urban Site of Sarazm", place: "Sughd", inscribed: "2010", image: sarazm, imageCredit: 'Bertramz, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Sarazm,area12-W.jpg', detail: "Remains of a settlement over 5,000 years old, an early centre of farming and metalwork.", wiki: 'https://en.wikipedia.org/wiki/Sarazm' },
{ name: "Tajik National Park", place: "The Pamirs", inscribed: "2013", image: pamirs, imageCredit: 'Kondephy, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Pamir_Mountains,_Lake_Yashikul_viewed_from_the_south_(August_2017).jpg', detail: "High peaks, glaciers and lakes across a vast part of the country.", wiki: 'https://en.wikipedia.org/wiki/Tajik_National_Park' },
{ name: "Zarafshan-Karakum Corridor", place: "Zarafshan Valley", inscribed: "2023", image: zarafshanKarakumCorridor, imageCredit: '', detail: "A stretch of the Silk Roads shared with Uzbekistan and Turkmenistan, with the ruins of ancient Panjakent.", wiki: 'https://en.wikipedia.org/wiki/Panjakent' },
{ name: "Tugay forests of Tigrovaya Balka", place: "Khatlon", inscribed: "2023", image: tugayForestsOfTigrovayaBalka, imageCredit: 'RefMasterX, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Tigrovaya_Balka_Nature_Reserve_Tulips.jpg', detail: "Rare riverside forest in the far south, a refuge for the Bukhara deer.", wiki: 'https://en.wikipedia.org/wiki/Tigrovaya_Balka_Nature_Reserve' },
{ name: "Cultural Heritage Sites of Ancient Khuttal", place: "Khatlon", inscribed: "2025", image: culturalHeritageSitesOfAncientKhuttal, imageCredit: 'Hans Birger Nilsen, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Hulbuk_fortress_(7)_(30916942155).jpg', detail: "Towns, temples and palaces of a medieval kingdom on the Silk Roads, including a Buddhist monastery.", wiki: 'https://en.wikipedia.org/wiki/Ajina_Teppe' },
{ name: "Hisor Fortress", place: "Near Dushanbe", inscribed: "Not inscribed", image: hisor, imageCredit: 'Maris Teteris, CC BY 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Gissar_(Hisor)_fortress_-_panoramio_(2).jpg', detail: "A great gateway and old walls, seat of the governors under the Emirate of Bukhara.", wiki: 'https://en.wikipedia.org/wiki/Hisor_Fortress' },
] };
