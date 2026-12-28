import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import jard from './dress/jard.jpg';
import ghadamsi from './dress/ghadamsi.jpg';
import tagelmust from './dress/tagelmust.jpg';

export const dress: Dress[] = [
{ name: "Jard", region: "Across the country", image: jard, imageCredit: 'CREDIT_jard', imagePage: 'PAGE_jard', detail: "A long length of white or brown wool or cotton that men wrap around the body and over the shoulder." },
{ name: "Ghadames festive dress", region: "Ghadames", image: ghadamsi, imageCredit: 'CREDIT_ghadamsi', imagePage: 'PAGE_ghadamsi', detail: "Bright embroidered robes with silver jewellery and tall headdresses, worn by women at weddings and festivals." },
{ name: "Tuareg veil and robe", region: "Ghat and the southwest", image: tagelmust, imageCredit: 'CREDIT_tagelmust', imagePage: 'PAGE_tagelmust', detail: "Men wind a long veil, often indigo or white, over head and face, above a flowing robe." },
];
