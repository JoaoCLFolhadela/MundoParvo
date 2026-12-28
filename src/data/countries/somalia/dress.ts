import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import guntiino from './dress/guntiino.jpg';
import dirac from './dress/dirac.jpg';
import macawiis from './dress/macawiis.jpg';

export const dress: Dress[] = [
{ name: "Guntiino", region: "Across the country", image: guntiino, imageCredit: 'CREDIT_guntiino', imagePage: 'PAGE_guntiino', detail: "A long cloth tied over one shoulder and wrapped round the body." },
{ name: "Dirac", region: "Across the country", image: dirac, imageCredit: 'CREDIT_dirac', imagePage: 'PAGE_dirac', detail: "A light, flowing dress worn over an underskirt, favoured at weddings." },
{ name: "Macawiis", region: "Across the country", image: macawiis, imageCredit: 'CREDIT_macawiis', imagePage: 'PAGE_macawiis', detail: "A sarong worn by men, with a shirt or shawl." },
];
