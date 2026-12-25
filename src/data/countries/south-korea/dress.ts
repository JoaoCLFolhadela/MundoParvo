import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import hanbok from './dress/hanbok.jpg';
import gat from './dress/gat.jpg';
import hwarot from './dress/hwarot.jpg';
import jokduri from './dress/jokduri.jpg';
import norigae from './dress/norigae.jpg';
import gonryongpo from './dress/gonryongpo.jpg';

export const dress: Dress[] = [
{ name: 'Hanbok', region: 'Nationwide', image: hanbok, imageCredit: 'Korea.net / Korean Culture and Information Service (Jeon Han, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Korea_Spring_of_Insadong_23_(13326968084).jpg', detail: 'A short jacket with a full skirt or loose trousers, worn today at holidays and weddings.' },
{ name: 'Gat', region: 'Nationwide', image: gat, imageCredit: 'National Folk Museum of Korea, KOGL Type 1', imagePage: 'https://commons.wikimedia.org/wiki/File:Black_gat3.jpg', detail: 'The wide-brimmed black horsehair hat of married men in the Joseon era.' },
{ name: 'Hwarot', region: 'Nationwide', image: hwarot, imageCredit: 'Korea.net / Korean Culture and Information Service, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:KOCIS_Hanbok_fashion_show_(6557983175).jpg', detail: 'A richly embroidered red bridal robe.' },
{ name: 'Jokduri', region: 'Nationwide', image: jokduri, imageCredit: 'Kim Seong-eun / NASCHENKA, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Jokduri_worn_red_silk_2026.jpg', detail: 'A small jewelled cap worn by brides.' },
{ name: 'Norigae', region: 'Nationwide', image: norigae, imageCredit: 'Kim Seong-eun / NASCHENKA, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Samjak_norigae_white_jade_2026.jpg', detail: 'A tasselled ornament tied to a woman’s jacket or skirt.' },
{ name: 'Royal dragon robe', region: 'Joseon court', image: gonryongpo, imageCredit: 'Mar del Este, CC BY 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Gonryongpo.JPG', detail: 'The robe with dragon medallions worn by kings for daily duties.' },
];
