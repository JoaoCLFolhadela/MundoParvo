import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import melayu from './dress/melayu.jpg';
import kurung from './dress/kurung.jpg';
import ngepan from './dress/ngepan.jpg';

export const dress: Dress[] = [
{ name: 'Baju Melayu', region: 'Malay men, nationwide', image: melayu, imageCredit: 'CuLeX-, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Baju_Melayu.jpg', detail: 'A loose shirt and trousers, with a folded songket cloth at the waist and often a black songkok cap.' },
{ name: 'Baju kurung', region: 'Malay women, nationwide', image: kurung, imageCredit: 'Upload by Luqman134 on Wikimedia Commons, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Wanita_Kedah.jpg', detail: 'A long, loose tunic over a full-length skirt.' },
{ name: 'Ngepan', region: 'Iban of Sarawak', image: ngepan, imageCredit: '', imagePage: '', detail: 'Festival dress for women: a woven skirt, beaded collar, silver belts and a tall silver headdress.' },
];
