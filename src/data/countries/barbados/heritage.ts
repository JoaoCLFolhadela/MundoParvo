import type { Culture } from '../../types';
import photo0 from './heritage/historic-bridgetown-and-its-garrison.jpg';
import photo1 from './heritage/harrisons-cave.jpg';
import photo2 from './heritage/bathsheba.jpg';
import photo3 from './heritage/st-nicholas-abbey.jpg';
import photo4 from './heritage/carlisle-bay.jpg';
import photo5 from './heritage/kensington-oval.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Barbados',
    url: 'https://whc.unesco.org/en/statesparties/bb',
  },
  sites: [
    {
      name: 'Historic Bridgetown and its Garrison',
      place: 'Saint Michael',
      inscribed: '2011',
      detail: 'A natural harbour, winding streets and military buildings trace the city’s colonial history.',
      image: photo0,
      imageCredit: 'P.Lechien, CC0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Bridgetown_aerial.JPG',
    },
    {
      name: 'Harrison’s Cave',
      place: 'Saint Thomas',
      inscribed: 'Not inscribed',
      detail: 'Water flows past columns of deposited calcite in underground galleries.',
      image: photo1,
      imageCredit: 'NeilEvans at English Wikipedia, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Harrisoncave1.JPG',
    },
    {
      name: 'Bathsheba',
      place: 'Saint Joseph',
      inscribed: 'Not inscribed',
      detail: 'Large blocks of reef limestone stand just off the beach.',
      image: photo2,
      imageCredit: 'Postdlf, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Bathsheba,_Barbados_08.jpg',
    },
    {
      name: 'St Nicholas Abbey',
      place: 'Saint Peter',
      inscribed: 'Not inscribed',
      detail: 'A Jacobean house survives on a former sugar plantation worked by enslaved people.',
      image: photo3,
      imageCredit: 'Pontificalibus, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:StNicholasAbbey.jpg',
    },
    {
      name: 'Carlisle Bay',
      place: 'Saint Michael',
      inscribed: 'Not inscribed',
      detail: 'Shipwrecks shelter marine life close to the city.',
      image: photo4,
      imageCredit: 'Pontificalibus, CC0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Carlisle_Bay,_Barbados.jpg',
    },
    {
      name: 'Kensington Oval',
      place: 'Bridgetown',
      inscribed: 'Not inscribed',
      detail: 'An international cricket ground hosted the 2007 World Cup final.',
      image: photo5,
      imageCredit: 'Barry haynes, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Aerial_View_of_Kensington_Oval_in_Bridgetown_Barbados.jpg',
    },
  ],
};
