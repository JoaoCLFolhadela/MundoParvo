import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import sari from './dress/sari.jpg';
import sherwani from './dress/sherwani.jpg';
import turban from './dress/turban.jpg';

export const dress: Dress[] = [
{ name: "Sari", region: "Across India", image: sari, imageCredit: 'Suyash.dwivedi, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Sari_on_mannequin_for_demo.jpg', detail: "A long length of cloth draped around the body, tied differently from region to region." },
{ name: "Sherwani", region: "North India", image: sherwani, imageCredit: 'User:Pk041, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Rajput_Sherwani_2014-04-23_04-27.JPG', detail: "A long buttoned coat worn by men on formal days." },
{ name: "Turban", region: "Rajasthan and Punjab", image: turban, imageCredit: 'Lalon_Tomb0018.JPG: Md. Saiful Aziz Shamseer derivative work, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ektara_player.jpg', detail: "Wound cloth whose colour and style can show region, community or occasion." },
];
