import type { Dress } from '../../types';
import photo0 from './dress/phathisi-dance-dress.jpg';
import photo1 from './dress/tswana-mens-dress.jpg';
import photo2 from './dress/chiefly-dress.jpg';

export const dress: Dress[] = [
  {
    name: 'Phathisi dance dress',
    region: 'Kweneng',
    detail: 'Dancers tie stiff rattling pieces to the lower legs to mark the beat.',
    image: photo0,
    imageCredit: 'Tsholofelo Lecha, CC BY-SA 4.0',
    imagePage:
      'https://commons.wikimedia.org/wiki/File:Botswana_Traditional_Clothes_made_with_animal_skin_used_by_traditional_dancers_in_Tsutsube_%26_Phatisi.jpg',
  },
  {
    name: 'Tswana men’s dress',
    region: 'Historical',
    detail: 'This 1946 photograph records a group of Batswana men wearing traditional regalia.',
    image: photo1,
    imageCredit: 'Lesego Khama, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Batswana_Men_1946_in_traditional_attire.jpg',
  },
  {
    name: 'Chiefly dress',
    region: 'Kweneng',
    detail: 'A nineteenth-century portrait shows Sechele and members of his guard in layered wraps.',
    image: photo2,
    imageCredit: 'by the photograph by J. M. Kemp, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Duke_Sechele_of_Malopolole_and_his_guard_(c._1890).jpg',
  },
];
