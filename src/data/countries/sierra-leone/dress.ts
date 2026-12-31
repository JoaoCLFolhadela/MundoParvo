import type { Dress } from '../../types';
import photo0 from './dress/country-cloth.jpg';
import photo1 from './dress/head-tie.jpg';
import photo2 from './dress/krio-print-dress.jpg';

export const dress: Dress[] = [
  {
    name: 'Country cloth',
    region: 'Sierra Leone',
    detail: 'Narrow woven strips are sewn together to make gowns and shirts.',
    image: photo0,
    imageCredit: 'Beatty, Kenneth James, (Sir); Sierra Leone., Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:BEATTY(1915)_Fig10_Weaving_country_cloth.jpg',
  },
  {
    name: 'Head tie',
    region: 'Sierra Leone',
    detail: 'A scarf folded and tied around the head can match the fabric of a blouse or dress.',
    image: photo1,
    imageCredit: 'LindsayStark, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Sierra_Leone_village_woman.jpg',
  },
  {
    name: 'Krio print dress',
    region: 'Western Area',
    detail: 'Patterned cotton dresses bring a shared colour or motif to group celebrations.',
    image: photo2,
    imageCredit: 'ODC-SIERRA-LEONE, CC0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Typical_Print_dress.jpg',
  },
];
