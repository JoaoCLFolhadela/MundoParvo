import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import hanbok from './dress/hanbok.jpg';
import gat from './dress/gat.jpg';
import hwarot from './dress/hwarot.jpg';

export const dress: Dress[] = [
{ name: 'Hanbok', region: 'Nationwide', image: hanbok, imageCredit: 'Korea.net / Korean Culture and Information Service (Jeon Han, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Korea_Spring_of_Insadong_23_(13326968084).jpg', detail: 'A short jacket with a full skirt or loose trousers, worn today at holidays and weddings.' },
{ name: 'Gat', region: 'Nationwide', image: gat, imageCredit: 'National Folk Museum of Korea, KOGL Type 1', imagePage: 'https://commons.wikimedia.org/wiki/File:Black_gat3.jpg', detail: 'The wide-brimmed black horsehair hat of married men in the Joseon era.' },
{ name: 'Hwarot', region: 'Nationwide', image: hwarot, imageCredit: 'Korea.net / Korean Culture and Information Service, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:KOCIS_Hanbok_fashion_show_(6557983175).jpg', detail: 'A richly embroidered red bridal robe.' },
];
