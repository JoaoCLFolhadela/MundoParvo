import type { Dress } from '../../types';
import photo0 from '../dominica/dress/wob-dwiyet.jpg';
import photo1 from '../antigua-and-barbuda/dress/madras-cloth.jpg';
import photo2 from '../antigua-and-barbuda/dress/creole-festival-dress.jpg';

export const dress: Dress[] = [
  {
    name: 'Wòb dwiyèt',
    region: 'Saint Lucia',
    detail:
      'A full-length Creole dress is worn for formal occasions. The image is a historical postcard from Saint Lucia.',
    image: photo0,
    imageCredit: 'Clarke & Co., Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Saint_Lucia_-_Woman_in_national_dress.jpg',
  },
  {
    name: 'Madras dress',
    region: 'Saint Lucia',
    detail: 'Colourful checked fabric is used in national dress.',
    image: photo1,
    imageCredit: 'MadrasFabricPreppy, CC BY-SA 4.0',
    imagePage:
      'https://commons.wikimedia.org/wiki/File:Patchwork_madras_fabric,_made_from_Indian_cotton_madras_plaid.jpg',
  },
  {
    name: 'Creole carnival dress',
    region: 'Saint Lucia',
    detail:
      'Performers adapt traditional styles for Carnival. The photograph shows a regional example from Martinique.',
    image: photo2,
    imageCredit: 'Frameme~commonswiki, CC BY-SA 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Martinique_Costumes.JPG',
  },
];
