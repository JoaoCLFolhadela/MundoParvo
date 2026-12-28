import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import hashimi from './dress/hashimi.jpg';
import dishdasha from './dress/dishdasha.jpg';
import kurdish from './dress/kurdish.jpg';

export const dress: Dress[] = [
{ name: 'Hashimi dress', region: 'Baghdad and the south', image: hashimi, imageCredit: '', imagePage: '', detail: 'A wide, flowing gown of light, often embroidered cloth, worn by women at celebrations.' },
{ name: 'Dishdasha and headcloth', region: 'Centre, west and south', image: dishdasha, imageCredit: '', imagePage: '', detail: 'A long robe for men, worn with a checked or white headcloth held by a black cord.' },
{ name: 'Kurdish dress', region: 'Kurdistan Region', image: kurdish, imageCredit: 'Levi Meir Clancy, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:A_Kurdish_woman_wearing_Kurdish_clothes_and_draped_in_the_Kurdistan_Region_flag_at_the_Citadel_of_Erbil_DSF7916.jpg', detail: 'Bright sequinned gowns for women; baggy trousers, short jacket and wide sash for men.' },
];
