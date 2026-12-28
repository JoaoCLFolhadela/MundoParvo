import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import chongkben from './dress/chongkben.jpg';
import krama from './dress/krama.jpg';
import apsara from './dress/apsara.jpg';

export const dress: Dress[] = [
{ name: "Chong kben", region: "Across the country", image: chongkben, imageCredit: 'CREDIT_chongkben', imagePage: 'PAGE_chongkben', detail: "A long cloth wrapped at the waist, twisted and drawn between the legs to form loose breeches, worn by men and women at ceremonies." },
{ name: "Krama", region: "Across the country", image: krama, imageCredit: 'CREDIT_krama', imagePage: 'PAGE_krama', detail: "A checked cotton scarf used as headwrap, sun cover, towel or baby sling." },
{ name: "Apsara dance costume", region: "Royal Ballet, Phnom Penh", image: apsara, imageCredit: 'CREDIT_apsara', imagePage: 'PAGE_apsara', detail: "Tall gilded headdress, jewelled collar and silk skirt, modelled on the celestial dancers carved at Angkor." },
];
