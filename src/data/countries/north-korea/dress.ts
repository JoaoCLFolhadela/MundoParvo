import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import chosonot from './dress/chosonot.jpg';
import baji from './dress/baji.jpg';
import saekdong from './dress/saekdong.jpg';

export const dress: Dress[] = [
{ name: "Chosŏn-ot for women", region: "Across the country", image: chosonot, imageCredit: "CREDIT_chosonot", imagePage: "PAGE_chosonot", detail: "A short jacket tied with a long ribbon over a high, full skirt, worn at weddings and holidays." },
{ name: "Baji and jeogori", region: "Across the country", image: baji, imageCredit: "CREDIT_baji", imagePage: "PAGE_baji", detail: "Loose trousers tied at the ankle with a short jacket, often under a vest, for men." },
{ name: "Saekdong jacket", region: "Across the country", image: saekdong, imageCredit: "CREDIT_saekdong", imagePage: "PAGE_saekdong", detail: "Children’s festive clothes with sleeves of bright coloured stripes." },
];
