import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import saukele from './dress/saukele.jpg';
import shapan from './dress/shapan.jpg';
import tymak from './dress/tymak.jpg';

export const dress: Dress[] = [
{ name: "Saukele", region: "All over the steppe", image: saukele, imageCredit: 'CREDIT_saukele', imagePage: 'PAGE_saukele', detail: "A bride’s tall, cone-shaped headdress, hung with coins, beads and pendants." },
{ name: "Shapan", region: "All over the country", image: shapan, imageCredit: 'CREDIT_shapan', imagePage: 'PAGE_shapan', detail: "A long, loose robe, often velvet with gold embroidery, given as a mark of honour." },
{ name: "Tymak", region: "The steppe in winter", image: tymak, imageCredit: 'CREDIT_tymak', imagePage: 'PAGE_tymak', detail: "A fur hat with flaps that cover the ears and neck." },
];
