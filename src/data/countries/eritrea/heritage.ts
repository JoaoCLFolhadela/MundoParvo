import type { Culture } from '../../types';
import photo0 from './heritage/asmara.jpg';
import photo1 from './heritage/fiat-tagliero-building.jpg';
import photo2 from './heritage/cathedral-of-our-lady-of-the-rosary-asmara.jpg';
import photo3 from './heritage/st-mary-orthodox-cathedral-asmara.jpg';
import photo4 from './heritage/massawa.jpg';
import photo5 from './heritage/dahlak-archipelago.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Eritrea',
    url: 'https://whc.unesco.org/en/statesparties/er',
  },
  sites: [
    {
      name: 'Asmara',
      place: 'Central',
      inscribed: '2017',
      detail: "Modernist cinemas, cafés and public buildings line the capital's streets.",
      image: photo0,
      imageCredit: 'Tigernssnowy7, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Asmara_Montage.png',
    },
    {
      name: 'Fiat Tagliero Building',
      place: 'Asmara',
      inscribed: '2017',
      detail: "The service station's projecting concrete wings resemble an aircraft.",
      image: photo1,
      imageCredit: 'sailko, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Fiat_tagliero,_08.JPG',
    },
    {
      name: 'Cathedral of Our Lady of the Rosary, Asmara',
      place: 'Asmara',
      inscribed: '2017',
      detail: 'The Catholic cathedral has a tall Romanesque bell tower.',
      image: photo2,
      imageCredit: 'sailko, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Asmara,_cattedrale_cattolica,_01.JPG',
    },
    {
      name: 'St Mary Orthodox Cathedral, Asmara',
      place: 'Asmara',
      inscribed: '2017',
      detail: "The Orthodox cathedral forms part of Asmara's historic religious landscape.",
      image: photo3,
      imageCredit: 'sailko, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Asmara,_cattedrale_ortodossa_04.JPG',
    },
    {
      name: 'Massawa',
      place: 'Northern Red Sea',
      inscribed: 'Not inscribed',
      detail: "The old port's coral-stone buildings reflect Ottoman and Egyptian influences.",
      image: photo4,
      imageCredit: 'Reinhard Dietrich, CC0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Massawa_harbour.JPG',
    },
    {
      name: 'Dahlak Archipelago',
      place: 'Red Sea',
      inscribed: 'Not inscribed',
      detail: 'The islands shelter reefs and historic settlements off the coast.',
      image: photo5,
      imageCredit: 'Earth Science and Remote Sensing Unit , Lyndon B. Johnson Space Center, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:ISS067-E-939_-_View_of_Earth.jpg',
    },
  ],
};
