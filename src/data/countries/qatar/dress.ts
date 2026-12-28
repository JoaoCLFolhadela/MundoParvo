import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import thobe from './dress/thobe.jpg';
import abaya from './dress/abaya.jpg';
import batoola from './dress/batoola.jpg';

export const dress: Dress[] = [
{ name: "Thobe and ghutra", region: "All of Qatar", image: thobe, imageCredit: 'Mary Paulose from Muscat, Oman, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Dishdasha.jpg', detail: "A long, usually white robe for men, worn with a headcloth held by a black cord." },
{ name: "Abaya and shayla", region: "All of Qatar", image: abaya, imageCredit: 'Hijabis4ever, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Islamic_Clothing_Abaya.jpg', detail: "A flowing black cloak and light headscarf worn over everyday clothes." },
{ name: "Batoola", region: "Mostly older women", image: batoola, imageCredit: 'Ibraheem Al-Shiwaish from Al-Khobar, Saudi Arbia, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:2015_(Battula).jpg', detail: "A stiff face mask with a metallic sheen, now rarely seen." },
];
