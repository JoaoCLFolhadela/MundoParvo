import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import loropeni from './heritage/loropeni.jpg';
import metallurgy from './heritage/metallurgy.jpg';
import arly from './heritage/arly.jpg';
import tiebele from './heritage/tiebele.jpg';
import sindou from './heritage/sindou.jpg';
import bobomosque from './heritage/bobomosque.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 4, note: 'Burkina Faso has four World Heritage sites. The other cards are well-known places that are not inscribed.', source: {"name": "Wikipedia: List of World Heritage Sites in Burkina Faso", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Burkina_Faso"}, sites: [
{ name: "Ruins of Loropéni", place: "Poni", inscribed: "2009", image: loropeni, imageCredit: 'CREDIT_loropeni', imagePage: 'PAGE_loropeni', detail: "Tall stone walls of an old fortified settlement tied to the gold trade.", wiki: "https://en.wikipedia.org/wiki/Ruins_of_Loropéni" },
{ name: "Ancient Ferrous Metallurgy Sites", place: "Five places across the country", inscribed: "2019", image: metallurgy, imageCredit: 'CREDIT_metallurgy', imagePage: 'PAGE_metallurgy', detail: "Old iron furnaces and workings, some more than two thousand years old.", wiki: "https://en.wikipedia.org/wiki/Ancient_Ferrous_Metallurgy_Sites_of_Burkina_Faso" },
{ name: "W-Arly-Pendjari Complex", place: "East, shared with Benin and Niger", inscribed: "2017", image: arly, imageCredit: 'CREDIT_arly', imagePage: 'PAGE_arly', detail: "A large stretch of savanna that shelters elephants, lions and other wildlife. Burkina Faso joined the listing in 2017.", wiki: "https://en.wikipedia.org/wiki/W-Arly-Pendjari_Complex" },
{ name: "Royal Court of Tiébélé", place: "Nahouri", inscribed: "2024", image: tiebele, imageCredit: 'CREDIT_tiebele', imagePage: 'PAGE_tiebele', detail: "Kassena earth houses whose walls are painted with bold patterns.", wiki: "https://en.wikipedia.org/wiki/Tiébélé" },
{ name: "Sindou Peaks", place: "Léraba", inscribed: "Not inscribed", image: sindou, imageCredit: 'CREDIT_sindou', imagePage: 'PAGE_sindou', detail: "A ridge of thin sandstone towers, long a refuge and a sacred place.", wiki: "https://en.wikipedia.org/wiki/Sindou_Peaks" },
{ name: "Great Mosque of Bobo-Dioulasso", place: "Bobo-Dioulasso", inscribed: "Not inscribed", image: bobomosque, imageCredit: 'CREDIT_bobomosque', imagePage: 'PAGE_bobomosque', detail: "A whitewashed earth mosque of the 1800s, bristling with wooden beams.", wiki: "https://en.wikipedia.org/wiki/Grand_Mosque_of_Bobo-Dioulasso" },
] };
