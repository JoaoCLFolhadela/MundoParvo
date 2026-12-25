import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import zulu from './dress/zulu.jpg';
import ndebele from './dress/ndebele.jpg';
import basotho from './dress/basotho.jpg';
import shweshwe from './dress/shweshwe.jpg';
import klopse from './dress/klopse.jpg';

export const dress: Dress[] = [
{ name: 'Zulu attire', region: 'KwaZulu-Natal', image: zulu, imageCredit: 'South African Tourism from South Africa, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Zulu_Culture,_KwaZulu-Natal,_South_Africa_(20325329170).jpg', detail: 'Beadwork, hides and, for married women, a wide flat hat.' },
{ name: 'Ndebele dress', region: 'Mpumalanga and Gauteng', image: ndebele, imageCredit: 'The original uploader was Humansdorpie at English Wikipedia., CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ndebele-women-loopspruit.jpg', detail: 'Bright blankets, beadwork and stacked neck and leg rings.' },
{ name: 'Basotho blanket', region: 'Free State and Lesotho', image: basotho, imageCredit: 'VirtualSteve, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Parade_of_Basotho_women.jpg', detail: 'A patterned wool blanket worn as a cloak, often with a straw hat.' },
{ name: 'Shweshwe dress', region: 'Across the country', image: shweshwe, imageCredit: 'BronwenJane, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:ShweShwe.JPG', detail: 'Printed cotton with small geometric patterns, sewn into dresses for weddings and feasts.' },
{ name: 'Cape Minstrel costume', region: 'Cape Town', image: klopse, imageCredit: 'Olga Ernst, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Cape_Minstrel_at_Cape_Town_Minstrel_Carnival_(2017).jpg', detail: 'Shiny satin suits, hats and umbrellas for the New Year street parades.' },
];
