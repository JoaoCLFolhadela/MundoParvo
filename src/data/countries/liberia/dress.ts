import type { Dress } from '../../types';
import photo0 from './dress/performance-dress.jpg';
import photo1 from './dress/vai-wrappers.jpg';
import photo2 from './dress/lappa.jpg';

export const dress: Dress[] = [
  {
    name: 'Performance dress',
    region: 'Liberia',
    detail: 'Dance groups coordinate colour and cloth for public performances.',
    image: photo0,
    imageCredit: 'america.gov, CC BY-SA 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:LiberianPerformer2009.jpg',
  },
  {
    name: 'Vai wrappers',
    region: 'Western Liberia',
    detail: 'This archival photograph shows the use of wrapped cloth in early twentieth-century Vai dress.',
    image: photo1,
    imageCredit: 'Johnston, Harry Hamilton, Sir, 1858-1927; Royal Geographical Society (Great Britain), Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:JOHNSTON(1907)_Vai_Woman.jpg',
  },
  {
    name: 'Lappa',
    region: 'Maryland County',
    detail: 'A bright fabric wrap forms the basis of a party outfit in this photograph from Half Graway.',
    image: photo2,
    imageCredit: 'Fred van der Kraaij, CC BY-SA 4.0',
    imagePage:
      'https://commons.wikimedia.org/wiki/File:ASC_Leiden_-_F._van_der_Kraaij_Collection_-_06_-_074_-_A_woman_in_a_party_lappa_(traditional_Liberian_cloth)_with_a_small_boy_-_Half_Graway,_Maryland_County,_Liberia,_1978.tiff',
  },
];
