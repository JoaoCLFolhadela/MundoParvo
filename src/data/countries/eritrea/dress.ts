import type { Dress } from '../../types';
import photo0 from './dress/gabi.jpg';
import photo1 from './dress/netela.jpg';
import photo2 from './dress/mens-ceremonial-clothing.jpg';

export const dress: Dress[] = [
  {
    name: 'Gabi',
    region: 'Eritrea',
    detail: 'A woven shawl wraps around the shoulders. The image also shows the braided shiruba hairstyle.',
    image: photo0,
    imageCredit: 'Rodrick rajive lal, CC BY-SA 4.0',
    imagePage:
      'https://commons.wikimedia.org/wiki/File:Eritrean_Traditional_Hairdo_(Shiruba)_and_Traditional_dress-Gabi.jpg',
  },
  {
    name: 'Netela',
    region: 'Eritrea',
    detail:
      'A lightweight white shawl is draped over the shoulders. The image shows an Ethiopian fashion presentation.',
    image: photo1,
    imageCredit: 'Ed Schipul, CC BY-SA 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Houston_IFest_2008_Ethiopian_Fashion_4.jpg',
  },
  {
    name: 'Men’s ceremonial clothing',
    region: 'Eritrea',
    detail: 'White woven garments are worn with a shoulder shawl.',
    image: photo2,
    imageCredit: 'Rodrick rajive lal, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Eritrean_Traditional_Dress_and_Stringed_Musical_Instrument.jpg',
  },
];
