import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import sari from './dress/sari.jpg';
import lehenga from './dress/lehenga.jpg';
import sherwani from './dress/sherwani.jpg';
import dhoti from './dress/dhoti.jpg';
import pheran from './dress/pheran.jpg';
import turban from './dress/turban.jpg';
import mundu from './dress/mundu.jpg';

export const dress: Dress[] = [
{ name: "Sari", region: "Across India", image: sari, imageCredit: 'Suyash.dwivedi, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Sari_on_mannequin_for_demo.jpg', detail: "A long length of cloth draped around the body, tied differently from region to region." },
{ name: "Lehenga choli", region: "Rajasthan and Gujarat", image: lehenga, imageCredit: 'Bollywood Hungama, CC BY 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Anjana_Sukhani.jpg', detail: "A full skirt with a short blouse and a long scarf, often worn at weddings." },
{ name: "Sherwani", region: "North India", image: sherwani, imageCredit: 'User:Pk041, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Rajput_Sherwani_2014-04-23_04-27.JPG', detail: "A long buttoned coat worn by men on formal days." },
{ name: "Dhoti", region: "Across India", image: dhoti, imageCredit: 'bhisham pratap padha from Jammu, India, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:An_Indian_dancer_in_dhoti,_wrapped_around_his_waist.jpg', detail: "A wrapped cloth for men, tied around the waist and legs." },
{ name: "Pheran", region: "Kashmir", image: pheran, imageCredit: 'Scelhoutre, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Pheran2.jpg', detail: "A long loose gown that keeps out the winter cold." },
{ name: "Turban", region: "Rajasthan and Punjab", image: turban, imageCredit: 'Lalon_Tomb0018.JPG: Md. Saiful Aziz Shamseer derivative work, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ektara_player.jpg', detail: "Wound cloth whose colour and style can show region, community or occasion." },
{ name: "Mundum neriyathum", region: "Kerala", image: mundu, imageCredit: 'Netha Hussain, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Malayali_women_wearing_Kerala_saree.jpg', detail: "A cream two-piece drape with a coloured or gold border." },
];
