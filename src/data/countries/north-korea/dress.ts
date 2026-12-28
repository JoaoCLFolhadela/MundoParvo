import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import chosonot from './dress/chosonot.jpg';
import baji from './dress/baji.jpg';
import saekdong from './dress/saekdong.jpg';

export const dress: Dress[] = [
{ name: "Chosŏn-ot for women", region: "Across the country", image: chosonot, imageCredit: 'Korea.net / Korean Culture and Information Service (Jeon Han, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Korea_Spring_of_Insadong_23_(13326968084).jpg', detail: "A short jacket tied with a long ribbon over a high, full skirt, worn at weddings and holidays." },
{ name: "Baji and jeogori", region: "Across the country", image: baji, imageCredit: 'Korea.net, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Hanbok_male.jpg', detail: "Loose trousers tied at the ankle with a short jacket, often under a vest, for men." },
{ name: "Saekdong jacket", region: "Across the country", image: saekdong, imageCredit: 'by bdnegin (Brian Negin), CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Korean_clothing-Hanbok-Saekdong_jeogori-01.jpg', detail: "Children’s festive clothes with sleeves of bright coloured stripes." },
];
