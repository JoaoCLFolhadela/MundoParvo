import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import leptis from './heritage/leptis.jpg';
import sabratha from './heritage/sabratha.jpg';
import cyrene from './heritage/cyrene.jpg';
import acacus from './heritage/acacus.jpg';
import ghadames from './heritage/ghadames.jpg';
import redcastle from './heritage/redcastle.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 5, note: 'Five sites are listed; the Red Castle is a notable place shown beside them. Four of the five are on the list of sites in danger.', source: {"name": "Wikipedia: List of World Heritage Sites in Libya", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Libya"}, sites: [
{ name: "Leptis Magna", place: "Al Khums", inscribed: "1982", image: leptis, imageCredit: 'Daviegunn, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Leptis_Magna_Theatre.jpg', detail: "A great Roman city by the sea, with theatre, baths and arches.", wiki: "https://en.wikipedia.org/wiki/Leptis_Magna" },
{ name: "Sabratha", place: "Zawiya coast", inscribed: "1982", image: sabratha, imageCredit: 'Giovanni Boccardi, CC BY-SA 3.0 igo', imagePage: 'https://commons.wikimedia.org/wiki/File:Archaeological_Site_of_Sabratha-108976.jpg', detail: "A Phoenician trading post turned Roman town, famous for its theatre.", wiki: "https://en.wikipedia.org/wiki/Sabratha" },
{ name: "Cyrene", place: "Jebel Akhdar", inscribed: "1982", image: cyrene, imageCredit: 'David Stanley, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Temple_of_Zeus_-_Cyrene.jpg', detail: "A Greek city in green hills, with temples and tombs.", wiki: "https://en.wikipedia.org/wiki/Cyrene,_Libya" },
{ name: "Rock art of Tadrart Acacus", place: "Ghat", inscribed: "1985", image: acacus, imageCredit: 'Roberto D\'Angelo (roberdan), Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Tadrart_Acacus_1.jpg', detail: "Thousands of paintings and carvings from a time when the Sahara was green.", wiki: "https://en.wikipedia.org/wiki/Acacus_Mountains" },
{ name: "Old Town of Ghadames", place: "Nalut", inscribed: "1986", image: ghadames, imageCredit: 'David Stanley from Nanaimo, Canada, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Old_Ghadames_(5282815851).jpg', detail: "An oasis town of white, covered lanes built against the heat.", wiki: "https://en.wikipedia.org/wiki/Ghadames" },
{ name: "Red Castle", place: "Tripoli", inscribed: "Not inscribed", image: redcastle, imageCredit: 'David Stanley from Nanaimo, Canada, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Al-Saraya_al-Hamra_Fortress,_Tripoli_(5282695461).jpg', detail: "The old fortress on the harbour, long home to the national museum.", wiki: "https://en.wikipedia.org/wiki/Red_Castle_Museum" },
] };
