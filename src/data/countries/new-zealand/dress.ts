import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import korowai from './dress/korowai.jpg';
import piupiu from './dress/piupiu.jpg';
import swanndri from './dress/swanndri.jpg';

export const dress: Dress[] = [
{ name: 'Korowai', region: 'Māori, nationwide', image: korowai, imageCredit: 'Adana Dobranis, CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Maori_korowai_at_Pasifika_Festival._(PASF-D-2015-080).jpg', detail: 'A finely woven flax cloak, often hung with tassels or feathers, worn at important occasions.', wiki: 'https://en.wikipedia.org/wiki/Māori_traditional_textiles' },
{ name: 'Piupiu', region: 'Māori, nationwide', image: piupiu, imageCredit: 'Adana Dobranis, CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Maori_korowai_at_Pasifika_Festival._(PASF-D-2015-080).jpg', detail: 'A skirt of rolled flax strands that swing and click in dance.', wiki: 'https://en.wikipedia.org/wiki/Piupiu' },
{ name: 'Swanndri', region: 'Rural New Zealand', image: swanndri, imageCredit: 'CREDIT_swanndri', imagePage: 'PAGE_swanndri', detail: 'A thick woollen bush shirt worn by farmers and hunters.', wiki: 'https://en.wikipedia.org/wiki/Swanndri' },
];
