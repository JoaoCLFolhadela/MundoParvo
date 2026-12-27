import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import shalwarkameez from './dress/shalwarkameez.jpg';
import ajrak from './dress/ajrak.jpg';
import kalash from './dress/kalash.jpg';

export const dress: Dress[] = [
{ name: 'Shalwar kameez', region: 'Nationwide', image: shalwarkameez, imageCredit: 'Vicki Francis/Department for International Development, Unit, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Schoolgirls_in_Shalwar_Kameez,_Abbotabad_Pakistan_-_UK_International_Development.jpg', detail: 'A long tunic over loose trousers, worn by men and women, often with a scarf called a dupatta.' },
{ name: 'Ajrak', region: 'Sindh', image: ajrak, imageCredit: 'Ahub1988, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ajrak.jpg', detail: 'A block-printed shawl in deep blue and red, worn with the mirrored Sindhi cap.' },
{ name: 'Kalash dress', region: 'Chitral', image: kalash, imageCredit: 'CREDIT_kalash', imagePage: 'PAGE_kalash', detail: 'Long black robes with bright stitching, beads and headdresses of shells, worn by Kalash women.' },
];
