import type { Culture } from '../../types';
import photo0 from './heritage/joya-de-ceren.jpg';
import photo1 from './heritage/tazumal.jpg';
import photo2 from './heritage/san-andres.jpg';
import photo3 from './heritage/santa-ana-volcano.jpg';
import photo4 from './heritage/lake-coatepeque.jpg';
import photo5 from './heritage/monument-to-the-divine-saviour.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · El Salvador',
    url: 'https://whc.unesco.org/en/statesparties/sv',
  },
  sites: [
    {
      name: 'Joya de Cerén',
      place: 'La Libertad',
      inscribed: '1993',
      detail: 'Volcanic ash preserved a farming settlement with homes, storehouses and a sweat bath.',
      image: photo0,
      imageCredit: 'Mariordo (Mario Roberto Duran Ortiz), CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:ES_Estructura_1_Area_1_Joya_Ceren_05_2012_1513.jpg',
    },
    {
      name: 'Tazumal',
      place: 'Chalchuapa',
      inscribed: 'Not inscribed',
      detail: 'Successive generations built larger platforms over earlier structures.',
      image: photo1,
      imageCredit: 'Mariordo (Mario Roberto Durán Ortiz), CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:ES_Tazumal_06_2011_2236.jpg',
    },
    {
      name: 'San Andrés',
      place: 'Zapotitán Valley',
      inscribed: 'Not inscribed',
      detail: 'An elevated acropolis formed the heart of a regional Maya centre.',
      image: photo2,
      imageCredit: 'Mariordo (Mario Roberto Durán Ortiz), CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:ES_SanAndres_06_2011_Estructura_1_La_Acropolis_2161.jpg',
    },
    {
      name: 'Santa Ana Volcano',
      place: 'Santa Ana',
      inscribed: 'Not inscribed',
      detail: 'A steep crater encloses a lake near the highest volcanic summit in the country.',
      image: photo3,
      imageCredit: 'Unknown author, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Santa_Ana_Volcano.USAF.C-130.1.jpg',
    },
    {
      name: 'Lake Coatepeque',
      place: 'Santa Ana',
      inscribed: 'Not inscribed',
      detail: 'A volcanic collapse left a broad basin that filled with water.',
      image: photo4,
      imageCredit: 'Carlos Reyes, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Coatepeque_Lake.JPG',
    },
    {
      name: 'Monument to the Divine Saviour',
      place: 'San Salvador',
      inscribed: 'Not inscribed',
      detail: 'A statue of Christ stands on a globe above the capital’s Plaza Salvador del Mundo.',
      image: photo5,
      imageCredit: 'Frankjh, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Monumento_al_Salvador_del_Mundo_1.jpg',
    },
  ],
};
