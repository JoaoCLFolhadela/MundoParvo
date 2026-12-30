import type { Dress } from '../../types';
import photo0 from './dress/tuk-band-uniform.jpg';
import photo1 from './dress/landship-uniform.jpg';
import photo2 from './dress/market-dress.jpg';

export const dress: Dress[] = [
  {
    name: 'Tuk band uniform',
    region: 'Crop Over',
    detail: 'Musicians coordinate bright shirts and hats for street performances.',
    image: photo0,
    imageCredit: 'Ronaldwalcott, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Tuk_band.jpg',
  },
  {
    name: 'Landship uniform',
    region: 'Barbados',
    detail: 'Naval-style dress identifies the ranks of the Landship’s performing crew.',
    image: photo1,
    imageCredit: 'Ronaldwalcott, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Landship_leader.jpg',
  },
  {
    name: 'Market dress',
    region: 'Historical Bridgetown',
    detail: 'A period postcard records the long skirts, blouses and head coverings of sugar cake sellers.',
    image: photo2,
    imageCredit: 'Unknown author, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Barbados_-_Sugar_Cake_Sellers.jpg',
  },
];
