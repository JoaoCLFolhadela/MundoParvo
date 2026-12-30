import type { Culture } from '../../types';
import photo0 from './heritage/port-royal.jpg';
import photo1 from './heritage/blue-and-john-crow-mountains.jpg';
import photo2 from './heritage/devon-house.jpg';
import photo3 from './heritage/bob-marley-museum.jpg';
import photo4 from './heritage/rose-hall.jpg';
import photo5 from './heritage/dunns-river-falls.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 2,
  source: {
    name: 'UNESCO · Jamaica',
    url: 'https://whc.unesco.org/en/statesparties/jm',
  },
  sites: [
    {
      name: 'Port Royal',
      place: 'Kingston Harbour',
      inscribed: '2025',
      detail: 'Part of the town sank into the harbour during the 1692 earthquake.',
      image: photo0,
      imageCredit: 'Raychristofer, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Aerial_view_of_Port_Royal_Jamaica.JPG',
    },
    {
      name: 'Blue and John Crow Mountains',
      place: 'Eastern Jamaica',
      inscribed: '2015',
      detail: 'Forested ridges sheltered Maroon communities and support endemic birds.',
      image: photo1,
      imageCredit: 'Diego Tirira from Quito, Ecuador, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:JM_Blue_Mountain_Peak_1010_(78)_(17049629637).jpg',
    },
    {
      name: 'Devon House',
      place: 'Kingston',
      inscribed: 'Not inscribed',
      detail: 'George Stiebel built this nineteenth-century mansion after making his fortune abroad.',
      image: photo2,
      imageCredit: 'Unknown author, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Devonhouse.jpg',
    },
    {
      name: 'Bob Marley Museum',
      place: 'Kingston',
      inscribed: 'Not inscribed',
      detail: 'Marley’s former home and studio preserve the rooms where he worked.',
      image: photo3,
      imageCredit: 'RsAzevedo (attributed), Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:56hoperd.JPG',
    },
    {
      name: 'Rose Hall',
      place: 'St James',
      inscribed: 'Not inscribed',
      detail: 'The restored great house overlooks the site of a sugar plantation worked by enslaved people.',
      image: photo4,
      imageCredit: 'Don Ramey Logan, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Rose_Hall_Jamaica_Photo_Don_Ramey_Logan.jpg',
    },
    {
      name: 'Dunn’s River Falls',
      place: 'Ocho Rios',
      inscribed: 'Not inscribed',
      detail: 'Water cascades down limestone steps onto a Caribbean beach.',
      image: photo5,
      imageCredit: 'Don Ramey Logan, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Dunns_River_Falls_Photo_Don_Ramey_Logan.jpg',
    },
  ],
};
