import type { Dress } from '../../types';
import boubou from './dress/boubou.jpg';
import ndockette from './dress/ndockette.jpg';
import bayefall from './dress/bayefall.jpg';

export const dress: Dress[] = [
{ name: "Grand boubou", region: "Nationwide", image: boubou, imageCredit: 'CREDIT_boubou', imagePage: 'PAGE_boubou', detail: "A wide, flowing robe, often of starched and embroidered cloth, worn for Friday prayers and feasts." },
{ name: "Ndockette", region: "Wolof areas and Dakar", image: ndockette, imageCredit: 'CREDIT_ndockette', imagePage: 'PAGE_ndockette', detail: "A full, ruffled dress with a matching head wrap, worn for celebrations." },
{ name: "Baye Fall patchwork", region: "Touba and Mouride communities", image: bayefall, imageCredit: 'CREDIT_bayefall', imagePage: 'PAGE_bayefall', detail: "Bright patchwork robes worn by the Baye Fall, a branch of the Mouride brotherhood known for hard work." },
];
