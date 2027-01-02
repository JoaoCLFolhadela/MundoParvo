import type { Dress } from '../../types';
import photo0 from './dress/wob-dwiyet.jpg';
import photo1 from '../antigua-and-barbuda/dress/madras-cloth.jpg';
import photo2 from '../antigua-and-barbuda/dress/creole-festival-dress.jpg';

export const dress: Dress[] = [
  {
    name: 'Wòb dwiyèt',
    region: 'Dominica',
    detail:
      'A long Creole dress is worn with a petticoat and head tie. The image is a historical postcard from Saint Lucia.',
    image: photo0,
    imageCredit: 'Clarke & Co., Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Saint_Lucia_-_Woman_in_national_dress.jpg',
  },
  {
    name: 'Madras headwrap',
    region: 'Dominica',
    detail: 'A bright checked cloth is tied around the head.',
    image: photo1,
    imageCredit: 'MadrasFabricPreppy, CC BY-SA 4.0',
    imagePage:
      'https://commons.wikimedia.org/wiki/File:Patchwork_madras_fabric,_made_from_Indian_cotton_madras_plaid.jpg',
  },
  {
    name: 'Creole festival costume',
    region: 'Caribbean',
    detail:
      'Layered skirts and patterned cloth are worn at celebrations. The picture shows a regional example from Martinique.',
    image: photo2,
    imageCredit: 'Frameme~commonswiki, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Martinique_Costumes.JPG',
  },
];
