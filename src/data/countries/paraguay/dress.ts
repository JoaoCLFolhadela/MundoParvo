import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import aopoi from './dress/ao-poi.jpg';
import nanduti from './dress/nanduti.jpg';
import jeroky from './dress/jeroky.jpg';

export const dress: Dress[] = [
{ name: 'Ao po’i shirt', region: 'Guairá, above all Yataity', image: aopoi, imageCredit: 'CREDIT_aopoi', imagePage: 'PAGE_aopoi', detail: 'A light hand-embroidered cotton shirt; its Guarani name means fine cloth.' },
{ name: 'Ñandutí dress', region: 'Itauguá', image: nanduti, imageCredit: 'CREDIT_nanduti', imagePage: 'PAGE_nanduti', detail: 'Dresses trimmed with a lace of bright wheels named after the spider’s web.' },
{ name: 'Dancer’s costume', region: 'Across the country', image: jeroky, imageCredit: 'CREDIT_jeroky', imagePage: 'PAGE_jeroky', detail: 'Wide skirt, lace blouse and shawl for women; white shirt, sash and hat for men, worn for folk dances.' },
];
