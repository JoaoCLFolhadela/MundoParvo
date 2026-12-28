import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import leptis from './heritage/leptis.jpg';
import sabratha from './heritage/sabratha.jpg';
import cyrene from './heritage/cyrene.jpg';
import acacus from './heritage/acacus.jpg';
import ghadames from './heritage/ghadames.jpg';
import redcastle from './heritage/redcastle.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 5, note: 'Five sites are listed; the Red Castle is a notable place shown beside them. Four of the five are on the list of sites in danger.', source: {"name": "Wikipedia: List of World Heritage Sites in Libya", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Libya"}, sites: [
{ name: "Leptis Magna", place: "Al Khums", inscribed: "1982", image: leptis, imageCredit: 'CREDIT_leptis', imagePage: 'PAGE_leptis', detail: "A great Roman city by the sea, with theatre, baths and arches.", wiki: "https://en.wikipedia.org/wiki/Leptis_Magna" },
{ name: "Sabratha", place: "Zawiya coast", inscribed: "1982", image: sabratha, imageCredit: 'CREDIT_sabratha', imagePage: 'PAGE_sabratha', detail: "A Phoenician trading post turned Roman town, famous for its theatre.", wiki: "https://en.wikipedia.org/wiki/Sabratha" },
{ name: "Cyrene", place: "Jebel Akhdar", inscribed: "1982", image: cyrene, imageCredit: 'CREDIT_cyrene', imagePage: 'PAGE_cyrene', detail: "A Greek city in green hills, with temples and tombs.", wiki: "https://en.wikipedia.org/wiki/Cyrene,_Libya" },
{ name: "Rock art of Tadrart Acacus", place: "Ghat", inscribed: "1985", image: acacus, imageCredit: 'CREDIT_acacus', imagePage: 'PAGE_acacus', detail: "Thousands of paintings and carvings from a time when the Sahara was green.", wiki: "https://en.wikipedia.org/wiki/Acacus_Mountains" },
{ name: "Old Town of Ghadames", place: "Nalut", inscribed: "1986", image: ghadames, imageCredit: 'CREDIT_ghadames', imagePage: 'PAGE_ghadames', detail: "An oasis town of white, covered lanes built against the heat.", wiki: "https://en.wikipedia.org/wiki/Ghadames" },
{ name: "Red Castle", place: "Tripoli", inscribed: "Not inscribed", image: redcastle, imageCredit: 'CREDIT_redcastle', imagePage: 'PAGE_redcastle', detail: "The old fortress on the harbour, long home to the national museum.", wiki: "https://en.wikipedia.org/wiki/Red_Castle_Museum" },
] };
