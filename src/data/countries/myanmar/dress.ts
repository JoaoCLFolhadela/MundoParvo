import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import paso from './dress/paso.jpg';
import acheik from './dress/acheik.jpg';
import gaungbaung from './dress/gaungbaung.jpg';

export const dress: Dress[] = [
{ name: "Paso", region: "Nationwide", image: paso, imageCredit: 'Philip Adolphe Klier, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Burmese_man.jpg', detail: "The men’s longyi, a tube of cloth knotted at the front and worn with a shirt and collarless jacket." },
{ name: "Acheik htamein", region: "Mandalay and Amarapura weavers", image: acheik, imageCredit: 'Wagaung at English Wikipedia, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Acheik_htamains.jpg', detail: "A woman’s wrapped skirt in silk with wavy, interlocking patterns, worn for special days." },
{ name: "Gaung baung", region: "Nationwide, in local styles", image: gaungbaung, imageCredit: 'Damien Halleux Radermecker from Brussels, Belgium, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Shan_man_in_gaung_baung.jpg', detail: "A cloth headdress for formal occasions, tied in different ways by different peoples." },
];
