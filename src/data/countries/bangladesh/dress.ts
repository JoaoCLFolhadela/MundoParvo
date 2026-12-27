import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import jamdani from './dress/jamdani.jpg';
import lungi from './dress/lungi.jpg';
import pinon from './dress/pinon.jpg';

export const dress: Dress[] = [
{ name: 'Jamdani sari', region: 'Dhaka area', image: jamdani, imageCredit: 'Salim_Khandoker, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:%E0%A6%9C%E0%A6%BE%E0%A6%AE%E0%A6%A6%E0%A6%BE%E0%A6%A8%E0%A6%BF_%E0%A6%B6%E0%A6%BE%E0%A6%A1%E0%A6%BC%E0%A6%BF.jpg', detail: 'A fine cotton sari with patterns woven in by hand on the loom.' },
{ name: 'Lungi', region: 'Nationwide', image: lungi, imageCredit: 'Laportechicago at English Wikipedia (Paul La Porte)., CC BY 2.5', imagePage: 'https://commons.wikimedia.org/wiki/File:LungiBoypagne.jpg', detail: 'A tube of checked cotton tied at the waist, the everyday wear of many men.' },
{ name: 'Pinon and hadi', region: 'Chittagong Hill Tracts', image: pinon, imageCredit: 'Photorubel, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:%E0%A6%AC%E0%A6%BF%E0%A6%9C%E0%A7%81_%E0%A6%89%E0%A7%8E%E0%A6%B8%E0%A6%AC%E0%A7%87_%E0%A6%95%E0%A6%BE%E0%A6%AA%E0%A7%8D%E0%A6%A4%E0%A6%BE%E0%A6%87_%E0%A6%B9%E0%A7%8D%E0%A6%B0%E0%A6%A6%E0%A7%87_%E0%A6%AB%E0%A7%81%E0%A6%B2_%E0%A6%AD%E0%A6%BE%E0%A6%B8%E0%A6%BE%E0%A6%A8%E0%A7%8B%E0%A6%B0_%E0%A6%A6%E0%A7%83%E0%A6%B6%E0%A7%8D%E0%A6%AF.jpg', detail: 'The wrapped skirt and woven breast cloth of Chakma women.' },
];
