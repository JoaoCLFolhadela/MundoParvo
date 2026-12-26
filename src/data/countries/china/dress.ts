import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import hanfu from './dress/hanfu.jpg';
import qipao from './dress/qipao.jpg';
import chuba from './dress/chuba.jpg';

export const dress: Dress[] = [
{ name: 'Hanfu', region: 'Han Chinese', image: hanfu, imageCredit: 'Anonymous Song Chinese artist after the original by Gu Hongz, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Gu_Hongzhong%27s_Night_Revels,_Detail_1.jpg', detail: 'Flowing robes with crossed collars and wide sleeves, the historic dress of the Han, now revived by young people.', wiki: 'https://en.wikipedia.org/wiki/Hanfu' },
{ name: 'Qipao', region: 'Shanghai and beyond', image: qipao, imageCredit: '非主流影像派, CC BY 2.5 cn', imagePage: 'https://commons.wikimedia.org/wiki/File:Qipao_woman.jpg', detail: 'A close-fitting dress with a high collar and side slits, made fashionable in 1920s and 1930s Shanghai; also called cheongsam.', wiki: 'https://en.wikipedia.org/wiki/Cheongsam' },
{ name: 'Chuba', region: 'Tibet', image: chuba, imageCredit: 'Antoine Taveneaux, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:People_of_Tibet44.jpg', detail: 'A long, warm robe tied with a sash, often with one sleeve left hanging.', wiki: 'https://en.wikipedia.org/wiki/Chuba' },
];
