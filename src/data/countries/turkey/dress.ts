import type { Dress } from '../../types';
import zeybek from './dress/zeybek.jpg';
import fez from './dress/fez.jpg';
import kaftan from './dress/kaftan.jpg';

export const dress: Dress[] = [
{ name: 'Zeybek costume', region: 'The Aegean', image: zeybek, imageCredit: 'Group_of_Zeibeks.jpg: ? derivative work: Underlying lk (talk, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Group_of_Zeibeks-c.jpg', detail: 'Short jacket, sash, short breeches and a tall wrapped headdress, worn for a slow, proud dance.', wiki: 'https://en.wikipedia.org/wiki/Zeybeks' },
{ name: 'Fez', region: 'Ottoman cities', image: fez, imageCredit: 'Édouard Hue (User:EdouardHue), CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Fez.jpg', detail: 'A red felt cap, official in the 1800s and banned in 1925.', wiki: 'https://en.wikipedia.org/wiki/Fez_(hat)' },
{ name: 'Kaftan', region: 'The Ottoman court', image: kaftan, imageCredit: 'Max Karl Tilke, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Kurd_Man.png', detail: 'Long robes of rich silk that sultans also gave as honours.', wiki: 'https://en.wikipedia.org/wiki/Kaftan' },
];
