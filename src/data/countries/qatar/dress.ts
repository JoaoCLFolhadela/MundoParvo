import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import thobe from './dress/thobe.jpg';
import abaya from './dress/abaya.jpg';
import batoola from './dress/batoola.jpg';

export const dress: Dress[] = [
{ name: "Thobe and ghutra", region: "All of Qatar", image: thobe, imageCredit: 'CREDIT_thobe', imagePage: 'PAGE_thobe', detail: "A long, usually white robe for men, worn with a headcloth held by a black cord." },
{ name: "Abaya and shayla", region: "All of Qatar", image: abaya, imageCredit: 'CREDIT_abaya', imagePage: 'PAGE_abaya', detail: "A flowing black cloak and light headscarf worn over everyday clothes." },
{ name: "Batoola", region: "Mostly older women", image: batoola, imageCredit: 'CREDIT_batoola', imagePage: 'PAGE_batoola', detail: "A stiff face mask with a metallic sheen, now rarely seen." },
];
