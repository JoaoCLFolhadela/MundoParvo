import type { Dress } from '../../types';
import photo0 from './dress/mashramani-costume.jpg';
import photo1 from './dress/wai-wai-featherwork.jpg';
import photo2 from '../india/dress/sari.jpg';

export const dress: Dress[] = [
  {
    name: 'Mashramani costume',
    region: 'Georgetown',
    detail: 'Large decorated frames, bright fabrics and headpieces form part of the Republic Day parade.',
    image: photo0,
    imageCredit: 'King sheik at English Wikipedia, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Mashramani-in-Guyana-2007-by-GuyaneseTavern.jpg',
  },
  {
    name: 'Wai Wai featherwork',
    region: 'Southern Guyana and Brazil',
    detail: 'Feathers form tall ceremonial headdresses. This regional example was photographed in Brazil.',
    image: photo1,
    imageCredit: 'Marcelo Camargo/Agência Brasil, CC BY 3.0 br',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Waiwai.jpg',
  },
  {
    name: 'Sari',
    region: 'Indo-Guyanese communities',
    detail:
      'A long length of cloth is pleated at the waist and draped over one shoulder for weddings and religious celebrations.',
    image: photo2,
    imageCredit: 'Suyash.dwivedi, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Sari_on_mannequin_for_demo.jpg',
  },
];
