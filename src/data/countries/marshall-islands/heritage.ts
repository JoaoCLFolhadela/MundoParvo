import type { Culture } from '../../types';
import photo0 from './heritage/bikini-atoll-nuclear-test-site.jpg';
import photo1 from './heritage/majuro.jpg';
import photo2 from './heritage/jaluit-atoll.jpg';
import photo3 from './heritage/kwajalein-atoll.jpg';
import photo4 from './heritage/mili-atoll.jpg';
import photo5 from './heritage/arno-atoll.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Marshall Islands',
    url: 'https://whc.unesco.org/en/statesparties/mh',
  },
  sites: [
    {
      name: 'Bikini Atoll Nuclear Test Site',
      place: 'Bikini',
      inscribed: '2010',
      detail: 'The atoll and lagoon preserve traces of twentieth-century nuclear testing.',
      image: photo0,
      imageCredit: 'NASA, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Bikini_Atoll_2001-01-14,_Landsat_7_ETM%2B,_bands_3-2-1-8.png',
    },
    {
      name: 'Majuro',
      place: 'Majuro Atoll',
      inscribed: 'Not inscribed',
      detail: 'A narrow chain of inhabited islets curves around the lagoon.',
      image: photo1,
      imageCredit: 'Cliff Hansen, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Eneko_Islet_02.JPG',
    },
    {
      name: 'Jaluit Atoll',
      place: 'Jaluit',
      inscribed: 'Not inscribed',
      detail: 'Low islands surround a broad lagoon in the southwest.',
      image: photo2,
      imageCredit: 'NASA Johnson Space Center - Earth Sciences and Image Analysis, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Jaluit.jpg',
    },
    {
      name: 'Kwajalein Atoll',
      place: 'Ralik Chain',
      inscribed: 'Not inscribed',
      detail: 'The large atoll encloses an extensive lagoon.',
      image: photo3,
      imageCredit: 'NASA, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Kwajalein_Atoll_2003-02-07_-_Landsat_7_-_30m.png',
    },
    {
      name: 'Mili Atoll',
      place: 'Ratak Chain',
      inscribed: 'Not inscribed',
      detail: 'A necklace of low coral islands surrounds the lagoon.',
      image: photo4,
      imageCredit: 'NASA, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Mili_Atoll_STS068.jpg',
    },
    {
      name: 'Arno Atoll',
      place: 'Ratak Chain',
      inscribed: 'Not inscribed',
      detail: 'Palm-fringed islets ring the lagoon east of Majuro.',
      image: photo5,
      imageCredit: 'NASA/GSFC/MITI/ERSDAC/JAROS, and U.S./Japan ASTER Science Team, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:ArnoAtoll_ASTER_2002jul25.jpg',
    },
  ],
};
