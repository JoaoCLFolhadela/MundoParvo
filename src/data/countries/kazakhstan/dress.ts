import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import saukele from './dress/saukele.jpg';
import shapan from './dress/shapan.jpg';
import tymak from './dress/tymak.jpg';

export const dress: Dress[] = [
{ name: "Saukele", region: "All over the steppe", image: saukele, imageCredit: 'Bill Ingalls, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:ISS-34_Women_in_ceremonial_Kazakh_dress.jpg', detail: "A bride’s tall, cone-shaped headdress, hung with coins, beads and pendants." },
{ name: "Shapan", region: "All over the country", image: shapan, imageCredit: 'https://www.flickr.com/photos/kjfnjy/, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kazakh_man_in_traditional_costume.jpg', detail: "A long, loose robe, often velvet with gold embroidery, given as a mark of honour." },
{ name: "Tymak", region: "The steppe in winter", image: tymak, imageCredit: 'Ceyhun Kavakci, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kazakh_hunter_with_eagle.jpg', detail: "A fur hat with flaps that cover the ears and neck." },
];
