import type { Dress } from '../../types';
import photo0 from './dress/kente-cloth.jpg';
import photo1 from './dress/pagne.jpg';
import photo2 from './dress/wax-print.jpg';

export const dress: Dress[] = [
  {
    name: 'Kente cloth',
    region: 'Ewe communities',
    detail: 'Woven strips with bright geometric patterns are joined and draped or tailored.',
    image: photo0,
    imageCredit: 'Bottracker, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Kent_wove.jpg',
  },
  {
    name: 'Pagne',
    region: 'Togo',
    detail: 'A length of printed cloth wraps around the waist and may be paired with a blouse.',
    image: photo1,
    imageCredit: 'Belac24, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Femme_togolaise_en_pagne.jpeg',
  },
  {
    name: 'Wax print',
    region: 'Lomé',
    detail: 'Traders sell vividly patterned lengths of cloth that customers take to tailors for fitted outfits.',
    image: photo2,
    imageCredit: 'Alexander Sarlay, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:African_Waxprints,_West_Africa.jpg',
  },
];
