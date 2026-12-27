import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import shuka from './dress/shuka.jpg';
import kanga from './dress/kanga.jpg';
import kikoi from './dress/kikoi.jpg';

export const dress: Dress[] = [
{ name: 'Maasai shuka', region: 'The southern Rift Valley', image: shuka, imageCredit: 'Gita Press Gorakhpur, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Suka_Dev_and_Parikshit.jpg', detail: 'Bold red or checked cloth wrapped round the body, often with rows of bright beadwork.' },
{ name: 'Kanga', region: 'The coast, and nationwide', image: kanga, imageCredit: 'Gavrosh, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kanga,_Tanzania,_2011.jpg', detail: 'A printed cotton wrap worn by women, usually in pairs, carrying a Swahili saying.' },
{ name: 'Kikoi', region: 'The coast', image: kikoi, imageCredit: 'Kayiwa Allan Benjamin, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Traditional_kikooyi.jpg', detail: 'A striped woven cloth tied at the waist, long worn by Swahili men.' },
];
