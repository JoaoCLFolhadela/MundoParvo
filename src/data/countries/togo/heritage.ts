import type { Culture } from '../../types';
import photo0 from './heritage/koutammakou.jpg';
import photo1 from './heritage/fazao-malfakassa-national-park.jpg';
import photo2 from './heritage/togoville.jpg';
import photo3 from './heritage/sacred-heart-cathedral.jpg';
import photo4 from './heritage/kpalime.jpg';
import photo5 from './heritage/lake-togo.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Togo',
    url: 'https://whc.unesco.org/en/statesparties/tg',
  },
  sites: [
    {
      name: 'Koutammakou',
      place: 'Kara region',
      inscribed: '2004',
      detail: 'The Batammariba landscape is known for earthen tower houses and sacred sites.',
      image: photo0,
      imageCredit: 'Erik Kristensen, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Togo_Taberma_house_02.jpg',
    },
    {
      name: 'Fazao-Malfakassa National Park',
      place: 'Central Togo',
      inscribed: 'Not inscribed',
      detail: 'Woodland and hills form a large protected landscape.',
      image: photo1,
      imageCredit: 'Zayneb Dhahbi, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Vue_de_la_montagne_%C3%A0_Fazao.jpg',
    },
    {
      name: 'Togoville',
      place: 'Lake Togo',
      inscribed: 'Not inscribed',
      detail: 'The lakeside town is associated with Vodun traditions and a Catholic cathedral.',
      image: photo2,
      imageCredit: 'Александра Пугачевская (Alexandra Pugachevsky), CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Togoville,_Togo_view.jpg',
    },
    {
      name: 'Sacred Heart Cathedral',
      place: 'Lomé',
      inscribed: 'Not inscribed',
      detail: 'The red-and-white cathedral stands near the central market.',
      image: photo3,
      imageCredit: 'Dan Sloan, CC BY-SA 2.0',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:Lom%C3%A9_Grand_March%C3%A9_with_the_Cath%C3%A9drale_du_Sacr%C3%A9_Coeur_(33592985581).jpg',
    },
    {
      name: 'Kpalimé',
      place: 'Plateaux region',
      inscribed: 'Not inscribed',
      detail: 'The town lies amid wooded hills and cocoa-growing areas.',
      image: photo4,
      imageCredit: 'HpBob, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Kpalime.jpg',
    },
    {
      name: 'Lake Togo',
      place: 'Maritime region',
      inscribed: 'Not inscribed',
      detail: 'A coastal lagoon supports fishing and boat crossings.',
      image: photo5,
      imageCredit: 'MaHeHoe, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Lagune_in_An%C3%A9ho.jpg',
    },
  ],
};
