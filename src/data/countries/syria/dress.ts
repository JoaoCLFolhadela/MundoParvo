import type { Dress } from '../../types';
import thobe from './dress/thobe.jpg';
import sherwal from './dress/sherwal.jpg';
import kurdish from './dress/kurdish.jpg';

export const dress: Dress[] = [
{ name: 'Embroidered thobe', region: 'Hauran and village Syria', image: thobe, imageCredit: 'CREDIT_thobe', imagePage: 'PAGE_thobe', detail: 'A long dress whose stitched patterns and colours told where a woman came from.' },
{ name: 'Sherwal and vest', region: 'Damascus and the cities', image: sherwal, imageCredit: 'CREDIT_sherwal', imagePage: 'PAGE_sherwal', detail: 'Baggy trousers with a shirt, short vest and sash, seen today on performers and café storytellers.' },
{ name: 'Kurdish dress', region: 'The north and northeast', image: kurdish, imageCredit: 'CREDIT_kurdish', imagePage: 'PAGE_kurdish', detail: 'Bright layered gowns for women and wide trousers with a sash for men, worn at Newroz and weddings.' },
];
