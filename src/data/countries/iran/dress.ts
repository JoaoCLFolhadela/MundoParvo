import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import gilaki from './dress/gilaki.jpg';
import kurdish from './dress/kurdish.jpg';
import bandari from './dress/bandari.jpg';

export const dress: Dress[] = [
{ name: 'Gilaki dress', region: 'Gilan, by the Caspian', image: gilaki, imageCredit: '', imagePage: '', detail: 'A full pleated skirt banded with coloured stripes, a short waistcoat and a headscarf.' },
{ name: 'Kurdish dress', region: 'Kurdistan and Kermanshah', image: kurdish, imageCredit: 'Elham Ommi / Mehr News Agency, CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Sanandaj_Day_14_(Mehr,_2026).jpg', detail: 'Men wear wide trousers, a jacket and a sash; women long bright gowns with a decorated vest.' },
{ name: 'Bandari dress and mask', region: 'Hormozgan, on the Persian Gulf', image: bandari, imageCredit: '', imagePage: '', detail: 'Colourful tunics and embroidered trousers, with some women wearing the boregheh face mask.' },
];
