import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import gilaki from './dress/gilaki.jpg';
import kurdish from './dress/kurdish.jpg';
import bandari from './dress/bandari.jpg';

export const dress: Dress[] = [
{ name: 'Gilaki dress', region: 'Gilan, by the Caspian', image: gilaki, imageCredit: 'Langroodi.gilak, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Map_of_Gilak-inhabited_provinces_of_Iran,_according_to_a_poll_in_2011.png', detail: 'A full pleated skirt banded with coloured stripes, a short waistcoat and a headscarf.' },
{ name: 'Kurdish dress', region: 'Kurdistan and Kermanshah', image: kurdish, imageCredit: 'CREDIT_kurdish', imagePage: 'PAGE_kurdish', detail: 'Men wear wide trousers, a jacket and a sash; women long bright gowns with a decorated vest.' },
{ name: 'Bandari dress and mask', region: 'Hormozgan, on the Persian Gulf', image: bandari, imageCredit: 'Ibraheem Al-Shiwaish from Al-Khobar, Saudi Arbia, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:2015_(Battula).jpg', detail: 'Colourful tunics and embroidered trousers, with some women wearing the boregheh face mask.' },
];
