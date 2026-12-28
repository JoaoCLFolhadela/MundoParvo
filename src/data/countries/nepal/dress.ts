import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import daura from './dress/daura.jpg';
import gunyu from './dress/gunyu.jpg';
import haku from './dress/haku.jpg';

export const dress: Dress[] = [
{"name": "Daura suruwal", "region": "Hill regions", "imageCredit": '', "imagePage": '', "detail": "A double-breasted tied shirt and fitted trousers, worn by men with a topi cap.", image: daura },
{"name": "Gunyu cholo", "region": "Hill regions", "imageCredit": "", "imagePage": "", "detail": "A wrapped skirt and fitted blouse, often given to girls at a coming-of-age rite.", image: gunyu },
{"name": "Haku patasi", "region": "Newar communities of the Kathmandu Valley", "imageCredit": 'Nabin K. Sapkota, CC BY-SA 4.0', "imagePage": 'https://commons.wikimedia.org/wiki/File:Women_wearinhg_tradtional_Newari_dress_-_Haku_Patasi_03.jpg', "detail": "A black hand-woven sari with a red border.", image: haku },
];
