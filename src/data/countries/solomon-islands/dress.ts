import type { Dress } from '../../types';
import photo0 from './dress/grass-skirt.jpg';
import photo1 from './dress/shell-ornaments.jpg';
import photo2 from '../micronesia/dress/flower-adornment.jpg';

export const dress: Dress[] = [
  {
    name: 'Grass skirt',
    region: 'Solomon Islands',
    detail: 'Plant-fibre skirts are worn in some traditional dances.',
    image: photo0,
    imageCredit: 'Ramsi Exhibitions, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:4._Sogavare_greeted_by_traditional_dancers_(45836622652).jpg',
  },
  {
    name: 'Shell ornaments',
    region: 'Malaita',
    detail: 'Shell beads can be assembled into ceremonial adornments.',
    image: photo1,
    imageCredit: 'Daderot, CC0',
    imagePage:
      'https://commons.wikimedia.org/wiki/File:Disk_necklace,_Langu_Langu_Lagoon,_Lau_Lassi_Village,_Malaita_Isle,_Solomon_Islands,_1900-1945,_shell,_coral,_seed_pod_-_Spurlock_Museum,_UIUC_-_DDSC06000.jpg',
  },
  {
    name: 'Flower garland',
    region: 'Solomon Islands',
    detail: 'Flowers are worn as festive head decorations. The photograph illustrates a floral lei.',
    image: photo2,
    imageCredit: 'Amy Lenzo, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Flower_lei.jpg',
  },
];
