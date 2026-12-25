import type { Dress } from '../../types';
import zeybek from './dress/zeybek.jpg';
import fez from './dress/fez.jpg';
import yazma from './dress/yazma.jpg';
import salvar from './dress/salvar.jpg';
import kaftan from './dress/kaftan.jpg';

export const dress: Dress[] = [
{ name: 'Zeybek costume', region: 'The Aegean', image: zeybek, imageCredit: 'Group_of_Zeibeks.jpg: ? derivative work: Underlying lk (talk, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Group_of_Zeibeks-c.jpg', detail: 'Short jacket, sash, short breeches and a tall wrapped headdress, worn for a slow, proud dance.', wiki: 'https://en.wikipedia.org/wiki/Zeybeks' },
{ name: 'Fez', region: 'Ottoman cities', image: fez, imageCredit: 'Édouard Hue (User:EdouardHue), CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Fez.jpg', detail: 'A red felt cap, official in the 1800s and banned in 1925.', wiki: 'https://en.wikipedia.org/wiki/Fez_(hat)' },
{ name: 'Headscarf with oya lace', region: 'Across Anatolia', image: yazma, imageCredit: 'Plusea, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Igne_Oyasi_coin-cell_holder_(18614268755).jpg', detail: 'Printed scarves edged with tiny needle lace flowers.', wiki: 'https://en.wikipedia.org/wiki/Oya_(lace)' },
{ name: 'Şalvar trousers', region: 'Rural Anatolia', image: salvar, imageCredit: 'Arif Paşa (Turkish spelling) / Arif Pacha (French spelling) , Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Les_anciens_costumes_de_l%27Empire_Ottoman_-_15_-_Chef_de_la_Police_des_Vizirs.jpg', detail: 'Loose trousers gathered at the ankle, comfortable for field work.', wiki: 'https://en.wikipedia.org/wiki/Sirwal' },
{ name: 'Kaftan', region: 'The Ottoman court', image: kaftan, imageCredit: 'Max Karl Tilke, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Kurd_Man.png', detail: 'Long robes of rich silk that sultans also gave as honours.', wiki: 'https://en.wikipedia.org/wiki/Kaftan' },
];
