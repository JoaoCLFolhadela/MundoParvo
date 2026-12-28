import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import indigenous from './dress/indigenous.jpg';
import hakka from './dress/hakka.jpg';
import qipao from './dress/qipao.jpg';

export const dress: Dress[] = [
{ name: 'Amis festival dress', region: 'The east coast', image: indigenous, imageCredit: 'HaeB, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Indigenous_group_dancers_at_Amis_Music_Festival_2016_IMF0936.jpg', detail: 'Red garments with beads and tall feather headdresses, worn at the harvest festival.' },
{ name: 'Hakka blue shirt', region: 'Hakka towns', image: hakka, imageCredit: 'WEI, WAN-CHEN, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:%E7%BE%8E%E6%BF%83%E8%97%8D%E8%A1%AB15.jpg', detail: 'A plain indigo-dyed tunic with a contrasting front fastening, made for work.' },
{ name: 'Qipao', region: 'Cities', image: qipao, imageCredit: '非主流影像派, CC BY 2.5 cn', imagePage: 'https://commons.wikimedia.org/wiki/File:Qipao_woman.jpg', detail: 'A close-fitting dress with a high collar, brought from the mainland and worn on formal days.' },
];
