import type { Dress } from '../../types';
import photo0 from './dress/shiromani.jpg';
import photo1 from './dress/kofia.jpg';
import photo2 from '../bahrain/dress/thobe.jpg';

export const dress: Dress[] = [
  {
    name: 'Shiromani',
    region: 'Comoros',
    detail: 'A patterned cloth is worn wrapped around the body.',
    image: photo0,
    imageCredit: 'David Stanley from Nanaimo, Canada, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Comorian_Woman_(10878313353).jpg',
  },
  {
    name: 'Kofia',
    region: 'Comoros',
    detail: 'Men may wear an embroidered cap with a long robe. The pictured cap was photographed in Somalia.',
    image: photo1,
    imageCredit: 'AMISOM Public Information, CC0',
    imagePage:
      'https://commons.wikimedia.org/wiki/File:UNPOS_CONFERENCE_SEPT_5th_and_6th,_Mogadishu_Somalia_(6129246599)_(cropped).jpg',
  },
  {
    name: 'Long robe',
    region: 'Comoros',
    detail: 'A light ankle-length robe is worn on formal occasions. The photo shows a Gulf example.',
    image: photo2,
    imageCredit: 'Mary Paulose from Muscat, Oman, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Dishdasha.jpg',
  },
];
