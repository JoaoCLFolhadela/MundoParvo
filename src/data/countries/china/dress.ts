import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import hanfu from './dress/hanfu.jpg';
import qipao from './dress/qipao.jpg';
import tangzhuang from './dress/tangzhuang.jpg';
import zhongshan from './dress/zhongshan.jpg';
import chuba from './dress/chuba.jpg';
import miao from './dress/miao.jpg';

export const dress: Dress[] = [
{ name: 'Hanfu', region: 'Han Chinese', image: hanfu, imageCredit: 'Anonymous Song Chinese artist after the original by Gu Hongz, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Gu_Hongzhong%27s_Night_Revels,_Detail_1.jpg', detail: 'Flowing robes with crossed collars and wide sleeves, the historic dress of the Han, now revived by young people.', wiki: 'https://en.wikipedia.org/wiki/Hanfu' },
{ name: 'Qipao', region: 'Shanghai and beyond', image: qipao, imageCredit: '非主流影像派, CC BY 2.5 cn', imagePage: 'https://commons.wikimedia.org/wiki/File:Qipao_woman.jpg', detail: 'A close-fitting dress with a high collar and side slits, made fashionable in 1920s and 1930s Shanghai; also called cheongsam.', wiki: 'https://en.wikipedia.org/wiki/Cheongsam' },
{ name: 'Tang suit', region: 'Across China', image: tangzhuang, imageCredit: 'Xuan Zheng, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Chinese_beautiful_girl.jpg', detail: 'A jacket with a standing collar and knotted buttons, often worn at New Year and festivals.', wiki: 'https://en.wikipedia.org/wiki/Tangzhuang' },
{ name: 'Zhongshan suit', region: 'Across China', image: zhongshan, imageCredit: 'Wikimedia Commons, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Sun_Yat-sen_2.jpg', detail: 'A buttoned jacket with a turned-down collar and four pockets, named after Sun Yat-sen and known abroad as the Mao suit.', wiki: 'https://en.wikipedia.org/wiki/Mao_suit' },
{ name: 'Chuba', region: 'Tibet', image: chuba, imageCredit: 'Antoine Taveneaux, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:People_of_Tibet44.jpg', detail: 'A long, warm robe tied with a sash, often with one sleeve left hanging.', wiki: 'https://en.wikipedia.org/wiki/Chuba' },
{ name: 'Miao silver dress', region: 'Guizhou and neighbours', image: miao, imageCredit: 'Quejaytee, CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Long_Horn_Miao_in_Longga_10.jpg', detail: 'Embroidered clothes worn at festivals with heavy silver headdresses and necklaces.', wiki: 'https://en.wikipedia.org/wiki/Miao_people' },
];
