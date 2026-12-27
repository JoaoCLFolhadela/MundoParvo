import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import liquiliqui from './dress/liquiliqui.jpg';
import joropo from './dress/joropo.jpg';
import diablos from './dress/diablos.jpg';

export const dress: Dress[] = [
{ name: "Liqui liqui", region: "Llanos and nationwide", image: liquiliqui, imageCredit: 'CREDIT_liquiliqui', imagePage: 'PAGE_liquiliqui', detail: "A high-collared suit of linen or cotton, the national dress for men." },
{ name: "Joropo dress", region: "The plains", image: joropo, imageCredit: 'CREDIT_joropo', imagePage: 'PAGE_joropo', detail: "Full, flowered skirts that swirl in the national dance." },
{ name: "Dancing Devils costume", region: "San Francisco de Yare", image: diablos, imageCredit: 'CREDIT_diablos', imagePage: 'PAGE_diablos', detail: "Red clothes and horned, painted masks worn at Corpus Christi." },
];
