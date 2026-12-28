import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import chongkben from './dress/chongkben.jpg';
import krama from './dress/krama.jpg';
import apsara from './dress/apsara.jpg';

export const dress: Dress[] = [
{ name: "Chong kben", region: "Across the country", image: chongkben, imageCredit: '', imagePage: '', detail: "A long cloth wrapped at the waist, twisted and drawn between the legs to form loose breeches, worn by men and women at ceremonies." },
{ name: "Krama", region: "Across the country", image: krama, imageCredit: 'Ik T, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Krama_-_%E3%81%8A%E5%9C%9F%E7%94%A3%E3%81%AB%E8%B2%B7%E3%81%A3%E3%81%9F%E3%82%AF%E3%83%AD%E3%83%9E%E3%83%BC%EF%BC%88%E3%83%9E%E3%83%95%E3%83%A9%E3%83%BC%EF%BC%89.jpg', detail: "A checked cotton scarf used as headwrap, sun cover, towel or baby sling." },
{ name: "Apsara dance costume", region: "Royal Ballet, Phnom Penh", image: apsara, imageCredit: '\' dalbera \' (Flickr user, no real name given), CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Royal_Ballet_Camboda_Apsara_Mera.jpg', detail: "Tall gilded headdress, jewelled collar and silk skirt, modelled on the celestial dancers carved at Angkor." },
];
