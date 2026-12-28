import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import toghu from './dress/toghu.jpg';
import kaba from './dress/kaba.jpg';
import gandoura from './dress/gandoura.jpg';

export const dress: Dress[] = [
{ name: 'Toghu', region: 'North West Grassfields', image: toghu, imageCredit: 'CREDIT_toghu', imagePage: 'PAGE_toghu', detail: 'Dark velvet robes covered in bright hand embroidery, once for royalty and now worn with national pride.' },
{ name: 'Kaba ngondo', region: 'The coast around Douala', image: kaba, imageCredit: 'CREDIT_kaba', imagePage: 'PAGE_kaba', detail: 'A long, loose and flowing dress of the Sawa women, worn at the Ngondo festival and other feasts.' },
{ name: 'Gandoura', region: 'The north', image: gandoura, imageCredit: 'CREDIT_gandoura', imagePage: 'PAGE_gandoura', detail: 'A wide, long embroidered robe worn with a cap, common among Fulani men.' },
];
