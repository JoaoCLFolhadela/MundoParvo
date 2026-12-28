import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import failaka from './heritage/failaka.jpg';
import towers from './heritage/towers.jpg';
import palace from './heritage/palace.jpg';
import bubiyan from './heritage/bubiyan.jpg';
import souq from './heritage/souq.jpg';
import redfort from './heritage/redfort.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 0, note: 'The country has no World Heritage sites yet. These are well-known places.', source: {"name": "Wikipedia: List of World Heritage Sites in Kuwait", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Kuwait"}, sites: [
{ name: "Failaka Island", place: "Persian Gulf", inscribed: 'Not inscribed', image: failaka, imageCredit: 'CREDIT_failaka', imagePage: 'PAGE_failaka', detail: "An island with Bronze Age and Greek remains; on UNESCO’s waiting list.", wiki: 'https://en.wikipedia.org/wiki/Failaka_Island' },
{ name: "Kuwait Towers", place: "Kuwait City", inscribed: 'Not inscribed', image: towers, imageCredit: 'CREDIT_towers', imagePage: 'PAGE_towers', detail: "Three slim towers with blue-green spheres, holding water and a viewing deck.", wiki: 'https://en.wikipedia.org/wiki/Kuwait_Towers' },
{ name: "Sheikh Abdullah Al-Jaber Palace", place: "Kuwait City", inscribed: 'Not inscribed', image: palace, imageCredit: 'CREDIT_palace', imagePage: 'PAGE_palace', detail: "An old palace now used to show the country’s past." },
{ name: "Bubiyan Island", place: "North coast", inscribed: 'Not inscribed', image: bubiyan, imageCredit: 'CREDIT_bubiyan', imagePage: 'PAGE_bubiyan', detail: "Marshes and mudflats that shelter seabirds and young fish.", wiki: 'https://en.wikipedia.org/wiki/Bubiyan_Island' },
{ name: "Souq Al-Mubarakiya", place: "Kuwait City", inscribed: 'Not inscribed', image: souq, imageCredit: 'CREDIT_souq', imagePage: 'PAGE_souq', detail: "An old market of covered lanes with spices, dates and food stalls.", wiki: 'https://en.wikipedia.org/wiki/Souq_Al-Mubarakiya' },
{ name: "Red Fort", place: "Al Jahra", inscribed: 'Not inscribed', image: redfort, imageCredit: 'CREDIT_redfort', imagePage: 'PAGE_redfort', detail: "A mud-walled house remembered for the battle of 1920.", wiki: 'https://en.wikipedia.org/wiki/Red_Fort_(Kuwait)' },
] };
