import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import yasawi from './heritage/yasawi.jpg';
import tamgaly from './heritage/tamgaly.jpg';
import saryarka from './heritage/saryarka.jpg';
import silkroad from './heritage/silkroad.jpg';
import tienshan from './heritage/tienshan.jpg';
import mangystau from './heritage/mangystau.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 7, source: {"name": "Wikipedia: List of World Heritage Sites in Kazakhstan", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Kazakhstan"}, sites: [
{ name: "Mausoleum of Khoja Ahmed Yasawi", place: "Turkistan", inscribed: '2003', image: yasawi, imageCredit: 'CREDIT_yasawi', imagePage: 'PAGE_yasawi', detail: "A huge tiled shrine to a Sufi poet, begun on Timur’s orders and never finished.", wiki: 'https://en.wikipedia.org/wiki/Mausoleum_of_Khoja_Ahmed_Yasawi' },
{ name: "Petroglyphs of Tamgaly", place: "Almaty Region", inscribed: '2004', image: tamgaly, imageCredit: 'CREDIT_tamgaly', imagePage: 'PAGE_tamgaly', detail: "Thousands of rock carvings, including sun-headed figures, some from the Bronze Age.", wiki: 'https://en.wikipedia.org/wiki/Tamgaly' },
{ name: "Saryarka steppe and lakes", place: "Northern Kazakhstan", inscribed: '2008', image: saryarka, imageCredit: 'CREDIT_saryarka', imagePage: 'PAGE_saryarka', detail: "Wetlands where flocks of migrating birds rest, and steppe that shelters the saiga antelope.", wiki: 'https://en.wikipedia.org/wiki/Saryarka' },
{ name: "Silk Roads: Tian Shan corridor", place: "Southern Kazakhstan", inscribed: '2014', image: silkroad, imageCredit: 'CREDIT_silkroad', imagePage: 'PAGE_silkroad', detail: "Old caravan towns and sites on the road from China, shared with China and Kyrgyzstan.", wiki: 'https://en.wikipedia.org/wiki/Silk_Road' },
{ name: "Western Tian Shan", place: "Southern Kazakhstan", inscribed: '2016', image: tienshan, imageCredit: 'CREDIT_tienshan', imagePage: 'PAGE_tienshan', detail: "Mountains rich in wild plants and animals, shared with Kyrgyzstan and Uzbekistan.", wiki: 'https://en.wikipedia.org/wiki/Aksu-Zhabagly_Nature_Reserve' },
{ name: "Rock mosques of Mangystau", place: "Mangystau", inscribed: '2026', image: mangystau, imageCredit: 'CREDIT_mangystau', imagePage: 'PAGE_mangystau', detail: "Prayer halls cut into the rock, with old cemeteries, in the western desert.", wiki: 'https://en.wikipedia.org/wiki/Shakpak-Ata_Mosque' },
] };
