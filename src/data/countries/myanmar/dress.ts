import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import paso from './dress/paso.jpg';
import acheik from './dress/acheik.jpg';
import gaungbaung from './dress/gaungbaung.jpg';

export const dress: Dress[] = [
{ name: "Paso", region: "Nationwide", image: paso, imageCredit: 'CREDIT_paso', imagePage: 'PAGE_paso', detail: "The men’s longyi, a tube of cloth knotted at the front and worn with a shirt and collarless jacket." },
{ name: "Acheik htamein", region: "Mandalay and Amarapura weavers", image: acheik, imageCredit: 'CREDIT_acheik', imagePage: 'PAGE_acheik', detail: "A woman’s wrapped skirt in silk with wavy, interlocking patterns, worn for special days." },
{ name: "Gaung baung", region: "Nationwide, in local styles", image: gaungbaung, imageCredit: 'CREDIT_gaungbaung', imagePage: 'PAGE_gaungbaung', detail: "A cloth headdress for formal occasions, tied in different ways by different peoples." },
];
