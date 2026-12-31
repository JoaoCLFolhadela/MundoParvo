import type { Culture } from '../../types';
import photo0 from './heritage/providence-island.jpg';
import photo1 from './heritage/executive-mansion.jpg';
import photo2 from './heritage/lake-piso.jpg';
import photo3 from './heritage/ducor-hotel.jpg';
import photo4 from './heritage/robertsport.jpg';
import photo5 from './heritage/harper.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  source: {
    name: 'UNESCO · Liberia',
    url: 'https://whc.unesco.org/en/statesparties/lr',
  },
  sites: [
    {
      name: 'Providence Island',
      place: 'Monrovia',
      inscribed: 'Not inscribed',
      detail: 'The island recalls the early settlement of freed African Americans.',
      image: photo0,
      imageCredit: 'Jforest59, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Providence_Island_view_of_downtown_Monrovia.jpg',
    },
    {
      name: 'Executive Mansion',
      place: 'Monrovia',
      inscribed: 'Not inscribed',
      detail: 'The modern presidential building overlooks the Atlantic from Capitol Hill.',
      image: photo1,
      imageCredit: 'my-self, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Executive_Mansion_Apr_09.JPG',
    },
    {
      name: 'Lake Piso',
      place: 'Grand Cape Mount County',
      inscribed: 'Not inscribed',
      detail: 'A channel connects this broad coastal lagoon to the Atlantic near Robertsport.',
      image: photo2,
      imageCredit: 'Bethel. Anthony Chisom, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Lake_Piso.jpg',
    },
    {
      name: 'Ducor Hotel',
      place: 'Monrovia',
      inscribed: 'Not inscribed',
      detail: 'The former hilltop hotel overlooks the capital and harbour.',
      image: photo3,
      imageCredit: 'Bwoart, CC BY 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Ducor_Intercontinental_Hotel.png',
    },
    {
      name: 'Robertsport',
      place: 'Grand Cape Mount County',
      inscribed: 'Not inscribed',
      detail: 'A coastal town sits between the Atlantic and Lake Piso.',
      image: photo4,
      imageCredit: 'mjmkeating, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Robertsport_hillside.jpg',
    },
    {
      name: 'Harper',
      place: 'Cape Palmas',
      inscribed: 'Not inscribed',
      detail: 'The southeastern port was once the capital of the independent Republic of Maryland.',
      image: photo5,
      imageCredit: 'Global Photographer, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:HarperLiberia.jpg',
    },
  ],
};
