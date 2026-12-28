import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import toghu from './dress/toghu.jpg';
import kaba from './dress/kaba.jpg';
import gandoura from './dress/gandoura.jpg';

export const dress: Dress[] = [
{ name: 'Toghu', region: 'North West Grassfields', image: toghu, imageCredit: 'serieminou, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Toghu_clotch._Vetement_en_toghu_du_Cameroun_3.jpg', detail: 'Dark velvet robes covered in bright hand embroidery, once for royalty and now worn with national pride.' },
{ name: 'Kaba ngondo', region: 'The coast around Douala', image: kaba, imageCredit: '', imagePage: '', detail: 'A long, loose and flowing dress of the Sawa women, worn at the Ngondo festival and other feasts.' },
{ name: 'Gandoura', region: 'The north', image: gandoura, imageCredit: 'Macina1, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Robe_gandoura.jpg', detail: 'A wide, long embroidered robe worn with a cap, common among Fulani men.' },
];
