import type { Dress } from '../../types';
import photo0 from './dress/koto.jpg';
import photo1 from './dress/angisa.jpg';
import photo2 from './dress/javanese-wrap.jpg';

export const dress: Dress[] = [
  {
    name: 'Koto',
    region: 'Afro-Surinamese communities',
    detail: 'Layers of fabric shape a full skirt worn with a short jacket.',
    image: photo0,
    imageCredit: 'Augusta Curiel, CC BY-SA 3.0',
    imagePage:
      'https://commons.wikimedia.org/wiki/File:Tropenmuseum_Royal_Tropical_Institute_Objectnumber_60005741_Creoolse_vrouw_in_kotomisi.jpg',
  },
  {
    name: 'Angisa',
    region: 'Paramaribo',
    detail: 'Starch and carefully arranged folds hold a headscarf in a chosen shape.',
    image: photo1,
    imageCredit: 'Tropenmuseum, object 3325-177 (maker unknown), CC BY-SA 3.0',
    imagePage:
      'https://commons.wikimedia.org/wiki/File:Tropenmuseum_Royal_Tropical_Institute_Objectnumber_3325-177_Model_van_een_Surinaams-Creoolse_hoof.jpg',
  },
  {
    name: 'Javanese wrap',
    region: 'Javanese Surinamese communities',
    detail: 'A patterned length of cloth can serve as a skirt or as a sling to carry a child.',
    image: photo2,
    imageCredit: 'Augusta Curiel, CC BY-SA 3.0',
    imagePage:
      'https://commons.wikimedia.org/wiki/File:Tropenmuseum_Royal_Tropical_Institute_Objectnumber_60006336_Portret_van_een_Javaanse_vrouw_met_ee.jpg',
  },
];
