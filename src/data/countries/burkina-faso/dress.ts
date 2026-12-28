import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import danfani from './dress/danfani.jpg';
import kokodunda from './dress/kokodunda.jpg';
import fulani from './dress/fulani.jpg';

export const dress: Dress[] = [
{ name: "Faso dan fani", region: "Nationwide", image: danfani, imageCredit: 'CREDIT_danfani', imagePage: 'PAGE_danfani', detail: "Cotton woven by hand in narrow striped strips and sewn into robes and dresses; a national emblem." },
{ name: "Koko dunda", region: "Bobo-Dioulasso", image: kokodunda, imageCredit: 'CREDIT_kokodunda', imagePage: 'PAGE_kokodunda', detail: "Cotton dyed by hand in bright clouded patterns, once thought humble and now fashionable." },
{ name: "Fulani dress and ornaments", region: "The Sahel north", image: fulani, imageCredit: 'CREDIT_fulani', imagePage: 'PAGE_fulani', detail: "Indigo and dark cloth with silver, amber-coloured beads and coins worked into braided hair." },
];
