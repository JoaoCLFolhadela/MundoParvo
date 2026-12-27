import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kandura from './dress/kandura.jpg';
import abaya from './dress/abaya.jpg';
import burqa from './dress/burqa.jpg';

export const dress: Dress[] = [
{ name: "Kandura", region: "All seven emirates", image: kandura, imageCredit: 'CREDIT_kandura', imagePage: 'PAGE_kandura', detail: "The long, usually white robe of Emirati men, worn with a headcloth and black cord." },
{ name: "Abaya and shayla", region: "All seven emirates", image: abaya, imageCredit: 'CREDIT_abaya', imagePage: 'PAGE_abaya', detail: "A flowing black cloak and light headscarf, often finely embroidered, over everyday clothes." },
{ name: "Burqa (battoulah)", region: "Older women, above all inland and on the coast", image: burqa, imageCredit: 'CREDIT_burqa', imagePage: 'PAGE_burqa', detail: "A stiff face mask with a metallic sheen, now seen mostly on older women." },
];
