import type { Dress } from '../../types';
import photo0 from './dress/sinh.jpg';
import photo1 from './dress/hmong-festival-dress.jpg';
import photo2 from './dress/nang-sangkhane-dress.jpg';

export const dress: Dress[] = [
  {
    name: 'Sinh',
    region: 'Lowland communities',
    detail: 'A woven tube skirt has a waistband, a long body and a patterned lower border.',
    image: photo0,
    imageCredit: 'PTD Phonsavan, CC BY 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Phuan_Girls.JPG',
  },
  {
    name: 'Hmong festival dress',
    region: 'Northern uplands',
    detail: 'Embroidered panels, pleats and silver ornaments vary between communities.',
    image: photo1,
    imageCredit: 'Everhard van Eimeren, CC BY-SA 4.0',
    imagePage:
      'https://commons.wikimedia.org/wiki/File:Hmong_traditional_clothes_in_UNESCO_World_Heritage_parade_Luang_Prabang_Laos_25Nov2005.jpg',
  },
  {
    name: 'Nang Sangkhane dress',
    region: 'Luang Prabang',
    detail: 'A sash, silk skirt and elaborate jewellery form the ceremonial costume for the New Year procession.',
    image: photo2,
    imageCredit: 'Lanphraya, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Nangsangkhane.jpg',
  },
];
