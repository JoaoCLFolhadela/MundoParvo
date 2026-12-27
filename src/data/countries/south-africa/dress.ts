import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import zulu from './dress/zulu.jpg';
import ndebele from './dress/ndebele.jpg';
import basotho from './dress/basotho.jpg';

export const dress: Dress[] = [
{ name: 'Zulu attire', region: 'KwaZulu-Natal', image: zulu, imageCredit: 'South African Tourism from South Africa, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Zulu_Culture,_KwaZulu-Natal,_South_Africa_(20325329170).jpg', detail: 'Beadwork, hides and, for married women, a wide flat hat.' },
{ name: 'Ndebele dress', region: 'Mpumalanga and Gauteng', image: ndebele, imageCredit: 'The original uploader was Humansdorpie at English Wikipedia., CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ndebele-women-loopspruit.jpg', detail: 'Bright blankets, beadwork and stacked neck and leg rings.' },
{ name: 'Basotho blanket', region: 'Free State and Lesotho', image: basotho, imageCredit: 'VirtualSteve, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Parade_of_Basotho_women.jpg', detail: 'A patterned wool blanket worn as a cloak, often with a straw hat.' },
];
