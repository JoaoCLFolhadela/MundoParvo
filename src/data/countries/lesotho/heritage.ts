import type { Culture } from '../../types';
import photo0 from './heritage/thaba-bosiu.jpg';
import photo1 from './heritage/maletsunyane-falls.jpg';
import photo2 from './heritage/katse-dam.jpg';
import photo3 from './heritage/sehlabathebe-national-park.jpg';
import photo4 from './heritage/sani-pass.jpg';
import photo5 from './heritage/kome-caves.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Lesotho',
    url: 'https://whc.unesco.org/en/statesparties/ls',
  },
  sites: [
    {
      name: 'Thaba Bosiu',
      place: 'Maseru district',
      inscribed: 'Not inscribed',
      detail: 'Moshoeshoe I made this defensible plateau the centre of his kingdom.',
      image: photo0,
      imageCredit: 'Marduk, CC0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:685_Thaba_Bosiu.jpg',
    },
    {
      name: 'Maletsunyane Falls',
      place: 'Semonkong',
      inscribed: 'Not inscribed',
      detail: 'A single drop sends the river into a basalt gorge.',
      image: photo1,
      imageCredit: 'BagelBelt, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Maletsunyanefalls.JPG',
    },
    {
      name: 'Katse Dam',
      place: 'Malibamatšo valley',
      inscribed: 'Not inscribed',
      detail: 'A high concrete arch stores water for transfer through the mountains.',
      image: photo2,
      imageCredit: 'SkyPixels, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Katse_Dam.jpg',
    },
    {
      name: 'Sehlabathebe National Park',
      place: 'Qacha’s Nek',
      inscribed: '2013',
      detail: 'High wetlands and rock shelters form the Lesotho part of the Maloti-Drakensberg Park.',
      image: photo3,
      imageCredit: 'Graham Maclachlan, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Early_Morning_view_from_Sehlabathebe_House_-_panoramio.jpg',
    },
    {
      name: 'Sani Pass',
      place: 'Eastern border',
      inscribed: 'Not inscribed',
      detail: 'A steep mountain road reaches the highlands from South Africa.',
      image: photo4,
      imageCredit: 'Vaiz Ha, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Sani_Pass_heading_into_Lesotho.jpg',
    },
    {
      name: 'Kome Caves',
      place: 'Berea',
      inscribed: 'Not inscribed',
      detail: 'Families built rounded earth dwellings beneath a sandstone overhang.',
      image: photo5,
      imageCredit: 'Amada44, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Kome_Cave_Dwellings_(Ha_Kome)_in_Lesotho_-_2382.jpg',
    },
  ],
};
