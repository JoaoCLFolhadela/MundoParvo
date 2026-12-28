import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import yasawi from './heritage/yasawi.jpg';
import tamgaly from './heritage/tamgaly.jpg';
import saryarka from './heritage/saryarka.jpg';
import silkroad from './heritage/silkroad.jpg';
import tienshan from './heritage/tienshan.jpg';
import mangystau from './heritage/mangystau.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 7, source: {"name": "Wikipedia: List of World Heritage Sites in Kazakhstan", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Kazakhstan"}, sites: [
{ name: "Mausoleum of Khoja Ahmed Yasawi", place: "Turkistan", inscribed: '2003', image: yasawi, imageCredit: 'Petar Milošević, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B0%D1%83%D0%B7%D0%BE%D0%BB%D0%B5%D1%98_%D0%A5%D0%BE%D0%B4%D0%B6%D0%B5_%D0%90%D1%85%D0%BC%D0%B5%D0%B4%D0%B0_%D0%88%D0%B0%D1%81%D0%B0%D0%B2%D0%B8%D1%98%D0%B0_(%D0%B3%D1%80%D0%B0%D0%B4_%D0%A2%D1%83%D1%80%D0%BA%D0%B5%D1%81%D1%82%D0%B0%D0%BD,_%D0%9A%D0%B0%D0%B7%D0%B0%D1%85%D1%81%D1%82%D0%B0%D0%BD).jpg', detail: "A huge tiled shrine to a Sufi poet, begun on Timur’s orders and never finished.", wiki: 'https://en.wikipedia.org/wiki/Mausoleum_of_Khoja_Ahmed_Yasawi' },
{ name: "Petroglyphs of Tamgaly", place: "Almaty Region", inscribed: '2004', image: tamgaly, imageCredit: 'Tokatosha, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Tamgaly_Petroglyphs_Horses_and_humans.jpg', detail: "Thousands of rock carvings, including sun-headed figures, some from the Bronze Age.", wiki: 'https://en.wikipedia.org/wiki/Tamgaly' },
{ name: "Saryarka steppe and lakes", place: "Northern Kazakhstan", inscribed: '2008', image: saryarka, imageCredit: 'Vmenkov, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Astana-steppe-7748.jpg', detail: "Wetlands where flocks of migrating birds rest, and steppe that shelters the saiga antelope.", wiki: 'https://en.wikipedia.org/wiki/Saryarka' },
{ name: "Silk Roads: Tian Shan corridor", place: "Southern Kazakhstan", inscribed: '2014', image: silkroad, imageCredit: 'Yakov Fedorov, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Akyrtas_05-2020.jpg', detail: "Old caravan towns and sites on the road from China, shared with China and Kyrgyzstan.", wiki: 'https://en.wikipedia.org/wiki/Silk_Road' },
{ name: "Western Tian Shan", place: "Southern Kazakhstan", inscribed: '2016', image: tienshan, imageCredit: 'Tomiris, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Aksu_Jabagly_2.JPG', detail: "Mountains rich in wild plants and animals, shared with Kyrgyzstan and Uzbekistan.", wiki: 'https://en.wikipedia.org/wiki/Aksu-Zhabagly_Nature_Reserve' },
{ name: "Rock mosques of Mangystau", place: "Mangystau", inscribed: '2026', image: mangystau, imageCredit: 'Yakov Fedorov, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Shakpak-Ata.jpg', detail: "Prayer halls cut into the rock, with old cemeteries, in the western desert.", wiki: 'https://en.wikipedia.org/wiki/Shakpak-Ata_Mosque' },
] };
