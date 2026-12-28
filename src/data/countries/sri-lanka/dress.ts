import type { Dress } from '../../types';
import osariya from './dress/osariya.jpg';
import sarong from './dress/sarong.jpg';
import ves from './dress/ves.jpg';

export const dress: Dress[] = [
{ name: "Osariya", region: "Kandy and the central hills", image: osariya, imageCredit: '', imagePage: '', detail: "The Kandyan way of wearing the sari, with a frill at the waist and puffed sleeves." },
{ name: "Sarong", region: "Across the island", image: sarong, imageCredit: 'Stretchy Bill, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Maninsarong_crop.jpg', detail: "A wrapped cloth worn by men, plain or checked, and formal in white." },
{ name: "Ves dancer’s costume", region: "Kandy", image: ves, imageCredit: 'Arian Zwegers, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kandy_Dance_(6493011161).jpg', detail: "A silver headdress and beaded breastplate worn by Kandyan dancers." },
];
