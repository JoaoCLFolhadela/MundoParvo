import type { Culture } from '../../types';
import photo0 from './heritage/kunya-urgench.jpg';
import photo1 from './heritage/nisa-turkmenistan.jpg';
import photo2 from './heritage/merv.jpg';
import photo3 from './heritage/darvaza-gas-crater.jpg';
import photo4 from './heritage/ashgabat.jpg';
import photo5 from './heritage/yangykala-canyon.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 5,
  source: {
    name: 'UNESCO · Turkmenistan',
    url: 'https://whc.unesco.org/en/statesparties/tm',
  },
  sites: [
    {
      name: 'Kunya-Urgench',
      place: 'Daşoguz',
      inscribed: '2005',
      detail: 'Mausoleums and a tall minaret survive in the former Silk Road city.',
      image: photo0,
      imageCredit: 'The original uploader was Atilin at French Wikipedia ., CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Urgench.jpg',
    },
    {
      name: 'Nisa, Turkmenistan',
      place: 'Ahal',
      inscribed: '2007',
      detail: 'The mud-brick ruins preserve the fortified centre of an early Parthian capital.',
      image: photo1,
      imageCredit: 'Bjørn Christian Tørrissen, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Nisa-Entrance-2015.JPG',
    },
    {
      name: 'Merv',
      place: 'Mary',
      inscribed: '1999',
      detail: 'Successive walled cities and mausoleums mark the great oasis settlement.',
      image: photo2,
      imageCredit: 'Kalpak Travel, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Turkmenistan_Merv_city.jpg',
    },
    {
      name: 'Darvaza gas crater',
      place: 'Ahal',
      inscribed: 'Not inscribed',
      detail: 'Flames illuminate a gas crater in the Karakum Desert.',
      image: photo3,
      imageCredit: 'Tormod Sandtorv, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Darvasa_gas_crater_panorama.jpg',
    },
    {
      name: 'Ashgabat',
      place: 'Ahal foothills',
      inscribed: 'Not inscribed',
      detail: "White marble buildings and monuments shape the capital's skyline.",
      image: photo4,
      imageCredit: 'John Pavelka from Austin, TX, USA, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:View_of_Ashgabat_(42376779291).jpg',
    },
    {
      name: 'Yangykala Canyon',
      place: 'Balkan',
      inscribed: 'Not inscribed',
      detail: 'Layered cliffs expose bands of pink and white rock.',
      image: photo5,
      imageCredit: 'Kalpak Travel, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Turkmenistan_Nature.jpg',
    },
  ],
};
