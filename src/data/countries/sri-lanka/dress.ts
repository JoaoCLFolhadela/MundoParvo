import type { Dress } from '../../types';
import osariya from './dress/osariya.jpg';
import sarong from './dress/sarong.jpg';
import ves from './dress/ves.jpg';

export const dress: Dress[] = [
{ name: "Osariya", region: "Kandy and the central hills", image: osariya, imageCredit: "CREDIT_osariya", imagePage: "PAGE_osariya", detail: "The Kandyan way of wearing the sari, with a frill at the waist and puffed sleeves." },
{ name: "Sarong", region: "Across the island", image: sarong, imageCredit: "CREDIT_sarong", imagePage: "PAGE_sarong", detail: "A wrapped cloth worn by men, plain or checked, and formal in white." },
{ name: "Ves dancer’s costume", region: "Kandy", image: ves, imageCredit: "CREDIT_ves", imagePage: "PAGE_ves", detail: "A silver headdress and beaded breastplate worn by Kandyan dancers." },
];
