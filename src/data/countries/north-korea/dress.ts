import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import chosonot from './dress/chosonot.jpg';
import baji from './dress/baji.jpg';
import saekdong from './dress/saekdong.jpg';

export const dress: Dress[] = [
{ name: "Chosŏn-ot for women", region: "Across the country", image: chosonot, imageCredit: "", imagePage: "", detail: "A short jacket tied with a long ribbon over a high, full skirt, worn at weddings and holidays." },
{ name: "Baji and jeogori", region: "Across the country", image: baji, imageCredit: "", imagePage: "", detail: "Loose trousers tied at the ankle with a short jacket, often under a vest, for men." },
{ name: "Saekdong jacket", region: "Across the country", image: saekdong, imageCredit: "", imagePage: "", detail: "Children’s festive clothes with sleeves of bright coloured stripes." },
];
