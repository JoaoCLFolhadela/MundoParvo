import type { Dress } from '../../types';
import photo0 from './dress/tais.jpg';
import photo1 from './dress/tais-skirt.jpg';
import photo2 from './dress/tais-scarf.jpg';

export const dress: Dress[] = [
  {
    name: 'Tais',
    region: 'Timor-Leste',
    detail: 'Handwoven textiles feature distinctive patterns and are worn for ceremonies.',
    image: photo0,
    imageCredit: 'David Palazón, Tatoli ba Kultura, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Tais_Cova_Lima_3.jpg',
  },
  {
    name: 'Tais skirt',
    region: 'Timor-Leste',
    detail: 'A woven tube of cloth can be worn as a skirt.',
    image: photo1,
    imageCredit: 'Graham Crumb, CC BY-SA 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Timorese_Dancers.jpg',
  },
  {
    name: 'Tais scarf',
    region: 'Timor-Leste',
    detail: 'Narrow woven cloths are draped over the shoulders.',
    image: photo2,
    imageCredit: 'Jen Hughes, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Veronica_Portrait_w_tais.jpg',
  },
];
