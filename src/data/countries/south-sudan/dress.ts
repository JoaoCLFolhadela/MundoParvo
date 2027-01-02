import type { Dress } from '../../types';
import photo0 from './dress/dinka-attire.jpg';
import photo1 from './dress/dinka-beaded-corset.jpg';
import photo2 from './dress/beaded-necklace.jpg';

export const dress: Dress[] = [
  {
    name: 'Dinka attire',
    region: 'South Sudan',
    detail: 'Cloth wraps and decorative beadwork feature in some Dinka dress traditions.',
    image: photo0,
    imageCredit: 'Eawisdom, CC0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Dinka_culture_IMG_2362.jpg',
  },
  {
    name: 'Dinka beaded corset',
    region: 'South Sudan',
    detail: 'Rows of beads are strung into a fitted garment. Colour and shape can indicate the wearer’s age group.',
    image: photo1,
    imageCredit: 'Ann Porteus from Tasmania, Australia, CC BY 2.0',
    imagePage:
      'https://commons.wikimedia.org/wiki/File:P2253810g_Dinka_Mans_beaded_corset,_Southern_Sudan_(8506514460).jpg',
  },
  {
    name: 'Beaded necklace',
    region: 'South Sudan',
    detail: 'Coloured beads are threaded into decorative necklaces.',
    image: photo2,
    imageCredit: 'Imogen Thurbon, CC BY 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Dinka_beaded_collar_Sudan_Ethnographic_Museum.jpg',
  },
];
