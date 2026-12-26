import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kimono from './dress/kimono.jpg';
import yukata from './dress/yukata.jpg';
import junihitoe from './dress/junihitoe.jpg';

export const dress: Dress[] = [
{ name: 'Kimono', region: 'All Japan', image: kimono, imageCredit: 'Takaaki Kawai, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Two_young_maiko_in_Seirai-in_Temple_02.jpg', detail: 'A wrapped, full-length robe tied with a wide obi sash, worn left side over right. The photo shows two maiko, apprentice geisha, in Kyoto. Today it is mostly worn for weddings, coming-of-age day and festivals.', wiki: 'https://en.wikipedia.org/wiki/Kimono' },
{ name: 'Yukata', region: 'All Japan', image: yukata, imageCredit: 'Corpse Reviver, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Himeji_Yukata_Matsuri_2009p1_006.jpg', detail: 'A light unlined cotton kimono for summer festivals, fireworks and hot-spring inns.', wiki: 'https://en.wikipedia.org/wiki/Yukata' },
{ name: 'Junihitoe', region: 'Imperial court, Kyoto', image: junihitoe, imageCredit: 'Shealah Craighead (White House), Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Junihitoe.jpg', detail: 'The many-layered court robe of noblewomen from the Heian period, still worn by women of the imperial family at weddings and enthronements. The wearer here is a model.', wiki: 'https://en.wikipedia.org/wiki/J%C5%ABnihitoe' },
];
