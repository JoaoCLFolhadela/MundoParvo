import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import towers from './heritage/towers.jpg';
import souq from './heritage/souq.jpg';
import redfort from './heritage/redfort.jpg';
import failakaIsland from './heritage/failaka-island.jpg';
import sheikhAbdullahAlJaberPalace from './heritage/sheikh-abdullah-al-jaber-palace.jpg';
import bubiyanIsland from './heritage/bubiyan-island.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 0, note: 'The country has no World Heritage sites yet. These are well-known places.', source: {"name": "Wikipedia: List of World Heritage Sites in Kuwait", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Kuwait"}, sites: [
{ name: "Failaka Island", place: "Persian Gulf", inscribed: 'Not inscribed', image: failakaIsland, imageCredit: 'Bo hessin, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Antiquities_of_Failaka_island_02.JPG', detail: "An island with Bronze Age and Greek remains; on UNESCO’s waiting list.", wiki: 'https://en.wikipedia.org/wiki/Failaka_Island' },
{ name: "Kuwait Towers", place: "Kuwait City", inscribed: 'Not inscribed', image: towers, imageCredit: 'Gladiator2030, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kuwait_Towers2025.jpg', detail: "Three slim towers with blue-green spheres, holding water and a viewing deck.", wiki: 'https://en.wikipedia.org/wiki/Kuwait_Towers' },
{ name: "Sheikh Abdullah Al-Jaber Palace", place: "Kuwait City", inscribed: 'Not inscribed', image: sheikhAbdullahAlJaberPalace, imageCredit: '', detail: "An old palace now used to show the country’s past." },
{ name: "Bubiyan Island", place: "North coast", inscribed: 'Not inscribed', image: bubiyanIsland, imageCredit: '', detail: "Marshes and mudflats that shelter seabirds and young fish.", wiki: 'https://en.wikipedia.org/wiki/Bubiyan_Island' },
{ name: "Souq Al-Mubarakiya", place: "Kuwait City", inscribed: 'Not inscribed', image: souq, imageCredit: 'Zairon, CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kuwait_City_Souq_al-Mubarakeya_at_Night_01.jpg', detail: "An old market of covered lanes with spices, dates and food stalls.", wiki: 'https://en.wikipedia.org/wiki/Souq_Al-Mubarakiya' },
{ name: "Red Fort", place: "Al Jahra", inscribed: 'Not inscribed', image: redfort, imageCredit: 'Zairon, CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Al_Jahra_al-Qasr_al-Ahmar_Exterior_4.jpg', detail: "A mud-walled house remembered for the battle of 1920.", wiki: 'https://en.wikipedia.org/wiki/Red_Fort_(Kuwait)' },
] };
