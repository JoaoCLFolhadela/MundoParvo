import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import karakou from './dress/karakou.jpg';
import kabyle from './dress/kabyle.jpg';
import chedda from './dress/chedda.jpg';

export const dress: Dress[] = [
{ name: "Karakou", region: "Algiers", image: karakou, imageCredit: 'CREDIT_karakou', imagePage: 'PAGE_karakou', detail: "A velvet jacket embroidered in gold thread, worn with full trousers." },
{ name: "Kabyle dress", region: "Kabylia", image: kabyle, imageCredit: 'CREDIT_kabyle', imagePage: 'PAGE_kabyle', detail: "A bright dress trimmed with coloured braid, with a striped wrap and silver jewellery." },
{ name: "Chedda", region: "Tlemcen", image: chedda, imageCredit: 'CREDIT_chedda', imagePage: 'PAGE_chedda', detail: "A bridal outfit with a tall cap, layered jewels and silk, listed by UNESCO." },
];
