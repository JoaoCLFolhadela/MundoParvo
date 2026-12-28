import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import dishdasha from './dress/dishdasha.jpg';
import khanjar from './dress/khanjar.jpg';
import womens from './dress/womens.jpg';

export const dress: Dress[] = [
{ name: "Dishdasha and kumma", region: "All of Oman", image: dishdasha, imageCredit: 'Mary Paulose from Muscat, Oman, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Dishdasha.jpg', detail: "Men’s long robe with a small tassel, worn with an embroidered cap." },
{ name: "Khanjar and massar", region: "Formal occasions", image: khanjar, imageCredit: 'No machine-readable author provided. Looi~commonswiki assume, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Khanjar.jpg', detail: "A curved dagger on an ornate belt, worn with a wound woollen headcloth." },
{ name: "Embroidered dress and trousers", region: "Varies by region", image: womens, imageCredit: '', imagePage: '', detail: "Women’s bright tunic over fitted trousers with a headscarf, often under a black cloak outdoors." },
];
