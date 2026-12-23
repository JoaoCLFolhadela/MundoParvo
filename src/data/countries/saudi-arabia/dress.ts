import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import thobe from './dress/thobe.jpg';
import shemagh from './dress/shemagh.jpg';
import bisht from './dress/bisht.jpg';
import abaya from './dress/abaya.jpg';
import ardah from './dress/ardah.jpg';

export const dress: Dress[] = [
{ name: "Thobe", region: "Across the country", image: thobe, imageCredit: 'Mary Paulose from Muscat, Oman, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Dishdasha.jpg', detail: "The ankle-length robe worn by men, white in summer and darker in winter." },
{ name: "Shemagh and agal", region: "Across the country", image: shemagh, imageCredit: 'Rod Waddington from Kergunyah, Australia, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:In_Conversation,_Yemen_(12694670333).jpg', detail: "A red and white or plain white headcloth held by a black cord." },
{ name: "Bisht", region: "Ceremonies", image: bisht, imageCredit: 'Unidentified photographer, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:His_Highness_Sheikh_Chassib.jpg', detail: "A flowing cloak trimmed with gold, worn for weddings and state occasions." },
{ name: "Abaya", region: "Across the country", image: abaya, imageCredit: 'Hijabis4ever, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Islamic_Clothing_Abaya.jpg', detail: "A long loose over-robe worn by women, traditionally black." },
{ name: "Sword dance dress", region: "Najd", image: ardah, imageCredit: 'Abodi009, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Jenadriyah_27_(12).JPG', detail: "Long embroidered coats and bandoliers worn for the Ardah." },
];
