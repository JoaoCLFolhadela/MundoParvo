import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import lambahoany from './dress/lambahoany.jpg';
import malabary from './dress/malabary.jpg';
import whitelamba from './dress/whitelamba.jpg';

export const dress: Dress[] = [
{ name: 'Lambahoany', region: 'Across the island', image: lambahoany, imageCredit: 'CREDIT_lambahoany', imagePage: 'PAGE_lambahoany', detail: 'A printed cotton wrap with a central scene and often a proverb, worn as a skirt or dress and used to carry babies.' },
{ name: 'Malabary', region: 'Highlands and coasts', image: malabary, imageCredit: 'CREDIT_malabary', imagePage: 'PAGE_malabary', detail: 'A long-sleeved cotton tunic for men, often worn with a lamba draped over one shoulder.' },
{ name: 'White shoulder lamba', region: 'Imerina and Betsileo', image: whitelamba, imageCredit: 'CREDIT_whitelamba', imagePage: 'PAGE_whitelamba', detail: 'A narrow white cloth worn over the shoulders by mature women as a sign of dignity and respect for tradition.' },
];
