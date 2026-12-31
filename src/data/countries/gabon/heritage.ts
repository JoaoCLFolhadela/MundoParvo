import type { Culture } from '../../types';
import photo0 from './heritage/lope-okanda.jpg';
import photo1 from './heritage/ivindo-national-park.jpg';
import photo2 from './heritage/loango-national-park.jpg';
import photo3 from './heritage/franceville.jpg';
import photo4 from './heritage/lambarene.jpg';
import photo5 from './heritage/libreville-waterfront.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 2,
  source: {
    name: 'UNESCO · Gabon',
    url: 'https://whc.unesco.org/en/statesparties/ga',
  },
  sites: [
    {
      name: 'Lopé-Okanda',
      place: 'Central Gabon',
      inscribed: '2007',
      detail: 'A forest and savanna landscape preserves rock engravings and evidence of settlement.',
      image: photo0,
      imageCredit: 'FX, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Lop%C3%A9_National_Park_river_crop.jpg',
    },
    {
      name: 'Ivindo National Park',
      place: 'Northeastern Gabon',
      inscribed: '2021',
      detail: 'Rainforest rivers and waterfalls support diverse wildlife.',
      image: photo1,
      imageCredit: 'Jefe Le Gran, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Waterfall_ivindo_gabon.jpg',
    },
    {
      name: 'Loango National Park',
      place: 'Atlantic coast',
      inscribed: 'Not inscribed',
      detail: 'Coastal lagoons and forest shelter elephants and other wildlife.',
      image: photo2,
      imageCredit: 'Kurt Dundy at English Wikipedia, CC BY 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Gabon_Loango_National_Park_Elephant_with_offspring.jpeg',
    },
    {
      name: 'Franceville',
      place: 'Haut-Ogooué',
      inscribed: 'Not inscribed',
      detail: 'The railway from the coast ends in this southeastern city near the manganese mines of Moanda.',
      image: photo3,
      imageCredit: 'Sidney MBA, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Franceville.jpg',
    },
    {
      name: 'Lambaréné',
      place: 'Moyen-Ogooué',
      inscribed: 'Not inscribed',
      detail: 'The town is known for the hospital associated with Albert Schweitzer.',
      image: photo4,
      imageCredit: 'Oshilumbu5, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Lambarene1.JPG',
    },
    {
      name: 'Libreville waterfront',
      place: 'Gabon Estuary',
      inscribed: 'Not inscribed',
      detail: 'The seafront boulevard follows the northern shore of the estuary.',
      image: photo5,
      imageCredit: 'Shirmy25, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Libreville_frond_de_mer.jpg',
    },
  ],
};
