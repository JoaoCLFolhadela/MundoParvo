import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import jamdani from './dress/jamdani.jpg';
import lungi from './dress/lungi.jpg';
import pinon from './dress/pinon.jpg';

export const dress: Dress[] = [
{ name: 'Jamdani sari', region: 'Dhaka area', image: jamdani, imageCredit: 'CREDIT_jamdani', imagePage: 'PAGE_jamdani', detail: 'A fine cotton sari with patterns woven in by hand on the loom.' },
{ name: 'Lungi', region: 'Nationwide', image: lungi, imageCredit: 'CREDIT_lungi', imagePage: 'PAGE_lungi', detail: 'A tube of checked cotton tied at the waist, the everyday wear of many men.' },
{ name: 'Pinon and hadi', region: 'Chittagong Hill Tracts', image: pinon, imageCredit: 'CREDIT_pinon', imagePage: 'PAGE_pinon', detail: 'The wrapped skirt and woven breast cloth of Chakma women.' },
];
