import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kandura from './dress/kandura.jpg';
import abaya from './dress/abaya.jpg';
import burqa from './dress/burqa.jpg';

export const dress: Dress[] = [
{ name: "Kandura", region: "All seven emirates", image: kandura, imageCredit: 'Mary Paulose from Muscat, Oman, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Dishdasha.jpg', detail: "The long, usually white robe of Emirati men, worn with a headcloth and black cord." },
{ name: "Abaya and shayla", region: "All seven emirates", image: abaya, imageCredit: 'Hijabis4ever, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Islamic_Clothing_Abaya.jpg', detail: "A flowing black cloak and light headscarf, often finely embroidered, over everyday clothes." },
{ name: "Burqa (battoulah)", region: "Older women, above all inland and on the coast", image: burqa, imageCredit: 'Ibraheem Al-Shiwaish from Al-Khobar, Saudi Arbia, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:2015_(Battula).jpg', detail: "A stiff face mask with a metallic sheen, now seen mostly on older women." },
];
