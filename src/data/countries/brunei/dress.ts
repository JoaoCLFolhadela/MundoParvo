import type { Dress } from '../../types';
import photo0 from './dress/baju-melayu.jpg';
import photo1 from './dress/sinjang.jpg';
import photo2 from './dress/baju-kurung.jpg';

export const dress: Dress[] = [
  {
    name: 'Baju Melayu',
    region: 'Brunei',
    detail: 'A long tunic and trousers are worn with a short cloth wrapped around the waist.',
    image: photo0,
    imageCredit: 'CuLeX-, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Baju_Melayu.jpg',
  },
  {
    name: 'Sinjang',
    region: 'Brunei',
    detail: 'Patterned fabric is folded over trousers for formal occasions.',
    image: photo1,
    imageCredit: 'Taufik, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Sinjang.jpg',
  },
  {
    name: 'Baju kurung',
    region: 'Malay communities',
    detail: 'A loose long blouse falls over a matching skirt. The historical photograph shows a related style from Kedah.',
    image: photo2,
    imageCredit: 'Upload by Luqman134 on Wikimedia Commons, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Wanita_Kedah.jpg',
  },
];
