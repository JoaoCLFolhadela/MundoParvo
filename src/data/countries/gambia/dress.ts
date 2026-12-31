import type { Dress } from '../../types';
import photo0 from '../senegal/dress/boubou.jpg';
import photo1 from './dress/wedding-attire.jpg';
import photo2 from './dress/musicians-dress.jpg';

export const dress: Dress[] = [
  {
    name: 'Boubou',
    region: 'Gambian formal occasions',
    detail: 'A wide flowing robe is worn over trousers, often with a matching cap.',
    image: photo0,
    imageCredit: 'White House photo by Eric Draper, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Mamadou_Tandja_2005.jpg',
  },
  {
    name: 'Wedding attire',
    region: 'Gambian celebrations',
    detail: 'A fitted blouse and long skirt in coordinating cloth make a festive outfit.',
    image: photo1,
    imageCredit: 'gisela gerson lohman-braun, CC BY-SA 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Beautiful_women_in_Gambia,_dressed_for_a_wedding_(12432856194).jpg',
  },
  {
    name: 'Musicians’ dress',
    region: 'Gambian performance groups',
    detail: 'Drummers and dancers wear coordinated prints and head coverings during group performances.',
    image: photo2,
    imageCredit: 'US National Institute of Allergy and Infectious Diseases, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Gambia_-_drummer.jpg',
  },
];
