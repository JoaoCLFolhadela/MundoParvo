import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import thobe from './dress/thobe.jpg';
import shemagh from './dress/shemagh.jpg';
import abaya from './dress/abaya.jpg';

export const dress: Dress[] = [
{ name: "Thobe", region: "Across the country", image: thobe, imageCredit: 'Mary Paulose from Muscat, Oman, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Dishdasha.jpg', detail: "The ankle-length robe worn by men, white in summer and darker in winter." },
{ name: "Shemagh and agal", region: "Across the country", image: shemagh, imageCredit: 'Rod Waddington from Kergunyah, Australia, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:In_Conversation,_Yemen_(12694670333).jpg', detail: "A red and white or plain white headcloth held by a black cord." },
{ name: "Abaya", region: "Across the country", image: abaya, imageCredit: 'Hijabis4ever, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Islamic_Clothing_Abaya.jpg', detail: "A long loose over-robe worn by women, traditionally black." },
];
