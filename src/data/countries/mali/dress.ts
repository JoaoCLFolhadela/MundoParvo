import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import boubou from './dress/boubou.jpg';
import tagelmust from './dress/tagelmust.jpg';
import bogolan from './dress/bogolan.jpg';

export const dress: Dress[] = [
{ name: "Grand boubou", region: "Across the south and cities", image: boubou, imageCredit: '', imagePage: '', detail: "A wide flowing robe, often of glossy dyed damask called bazin, embroidered for feasts." },
{ name: "Tagelmust", region: "Tuareg north", image: tagelmust, imageCredit: '', imagePage: '', detail: "A long veil and turban worn by Tuareg men against sun and sand, often dyed indigo." },
{ name: "Bogolan cloth", region: "Bamana country", image: bogolan, imageCredit: 'Malidirect at English Wikipedia, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Traditional_mud_cloth.jpg', detail: "Cotton strips painted with fermented mud, sewn into tunics and wraps." },
];
