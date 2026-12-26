import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kebaya from './dress/kebaya.jpg';
import batik from './dress/batik.jpg';
import ulos from './dress/ulos.jpg';

export const dress: Dress[] = [
{ name: "Kebaya", region: "Java, Bali and beyond", image: kebaya, imageCredit: 'Tepas Tandha Yekti, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:GKR_Hayu_2.jpg', detail: "A fitted, often sheer blouse worn with a batik or woven skirt." },
{ name: "Batik cloth", region: "Java", image: batik, imageCredit: 'Fpangestuphotographer, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Batik_Trusmi_Cirebon_(23).jpg', detail: "Cloth patterned with wax and dye, worn as shirts and wraps." },
{ name: "Ulos", region: "North Sumatra (Batak)", image: ulos, imageCredit: 'Tropenmuseum, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:COLLECTIE_TROPENMUSEUM_Ceremoni%C3%ABle_omslagdoek_TMnr_5957-7.jpg', detail: "A woven shoulder cloth given at weddings and other rites." },
];
