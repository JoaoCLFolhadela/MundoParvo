import type { Dress } from '../../types';
import photo0 from './dress/tsogo-mask.jpg';
import photo1 from './dress/punu-mask.jpg';
import photo2 from './dress/ngontang-helmet-mask.jpg';

export const dress: Dress[] = [
  {
    name: 'Tsogo mask',
    region: 'Ogooué region',
    detail:
      'Carved wooden masks form one part of ceremonial dress. The museum example shows the face without the rest of the costume.',
    image: photo0,
    imageCredit: 'cliff1066, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:TsogoMask.jpg',
  },
  {
    name: 'Punu mask',
    region: 'Southern Gabon',
    detail:
      'The carved face and elaborate coiffure are part of a masquerade tradition in which performers may dance on stilts.',
    image: photo1,
    imageCredit: 'Daderot, CC0',
    imagePage:
      'https://commons.wikimedia.org/wiki/File:Face_mask,_Punu_peoples,_Gabon,_late_19th_century,_wood,_pigment_-_Cincinnati_Art_Museum_-_DSC04293.JPG',
  },
  {
    name: 'Ngontang helmet mask',
    region: 'Fang communities',
    detail: 'Several painted faces look in different directions around a carved helmet worn by a dancer.',
    image: photo2,
    imageCredit: 'Daderot, CC0',
    imagePage:
      'https://commons.wikimedia.org/wiki/File:Ngontang_helmet_mask_with_four_faces_-_Fang_people,_Gazbon_-_Royal_Museum_for_Central_Africa_-_DSC06615.JPG',
  },
];
