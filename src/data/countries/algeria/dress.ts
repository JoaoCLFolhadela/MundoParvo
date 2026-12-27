import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import karakou from './dress/karakou.jpg';
import kabyle from './dress/kabyle.jpg';
import chedda from './dress/chedda.jpg';

export const dress: Dress[] = [
{ name: "Karakou", region: "Algiers", image: karakou, imageCredit: 'unkhown, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Algerian_Karakou.jpg', detail: "A velvet jacket embroidered in gold thread, worn with full trousers." },
{ name: "Kabyle dress", region: "Kabylia", image: kabyle, imageCredit: 'Unknown author, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:WomanOfKabyleXIX-haik.jpg', detail: "A bright dress trimmed with coloured braid, with a striped wrap and silver jewellery." },
{ name: "Chedda", region: "Tlemcen", image: chedda, imageCredit: 'Dezedien, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Chedda_de_Tlemcen_Modern_red_02.jpg', detail: "A bridal outfit with a tall cap, layered jewels and silk, listed by UNESCO." },
];
