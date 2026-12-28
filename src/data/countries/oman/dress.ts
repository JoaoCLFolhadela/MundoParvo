import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import dishdasha from './dress/dishdasha.jpg';
import khanjar from './dress/khanjar.jpg';
import womens from './dress/womens.jpg';

export const dress: Dress[] = [
{ name: "Dishdasha and kumma", region: "All of Oman", image: dishdasha, imageCredit: 'CREDIT_dishdasha', imagePage: 'PAGE_dishdasha', detail: "Men’s long robe with a small tassel, worn with an embroidered cap." },
{ name: "Khanjar and massar", region: "Formal occasions", image: khanjar, imageCredit: 'CREDIT_khanjar', imagePage: 'PAGE_khanjar', detail: "A curved dagger on an ornate belt, worn with a wound woollen headcloth." },
{ name: "Embroidered dress and trousers", region: "Varies by region", image: womens, imageCredit: 'CREDIT_womens', imagePage: 'PAGE_womens', detail: "Women’s bright tunic over fitted trousers with a headscarf, often under a black cloak outdoors." },
];
