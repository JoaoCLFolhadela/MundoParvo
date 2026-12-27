import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kebaya from './dress/kebaya.jpg';
import cheongsam from './dress/cheongsam.jpg';
import sari from './dress/sari.jpg';

export const dress: Dress[] = [
{ name: "Sarong kebaya", region: "Malay and Peranakan communities", image: kebaya, imageCredit: 'CREDIT_kebaya', imagePage: 'PAGE_kebaya', detail: "A fitted, often embroidered blouse worn over a batik sarong, pinned with brooches. In 2024 UNESCO listed it as living heritage, shared with neighbouring countries." },
{ name: "Cheongsam", region: "Chinese community", image: cheongsam, imageCredit: 'CREDIT_cheongsam', imagePage: 'PAGE_cheongsam', detail: "A close-fitting dress with a high collar and slanted fastening, worn for the Lunar New Year and weddings." },
{ name: "Sari", region: "Indian community", image: sari, imageCredit: 'CREDIT_sari', imagePage: 'PAGE_sari', detail: "A long length of cloth draped over a short blouse, seen in bright silks at Deepavali and weddings." },
];
