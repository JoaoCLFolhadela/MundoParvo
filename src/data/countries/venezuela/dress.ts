import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import liquiliqui from './dress/liquiliqui.jpg';
import joropo from './dress/joropo.jpg';
import diablos from './dress/diablos.jpg';

export const dress: Dress[] = [
{ name: "Liqui liqui", region: "Llanos and nationwide", image: liquiliqui, imageCredit: 'Wladimir Labeikovsky, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Sim%C3%B3n_D%C3%ADaz_en_Boston.jpg', detail: "A high-collared suit of linen or cotton, the national dress for men." },
{ name: "Joropo dress", region: "The plains", image: joropo, imageCredit: 'Maor X, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Girls_dancing_Joropo_at_the_Warairarepano_National_Park.jpg', detail: "Full, flowered skirts that swirl in the national dance." },
{ name: "Dancing Devils costume", region: "San Francisco de Yare", image: diablos, imageCredit: 'Ruurmo, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Diablos_de_Yare_1.jpg', detail: "Red clothes and horned, painted masks worn at Corpus Christi." },
];
