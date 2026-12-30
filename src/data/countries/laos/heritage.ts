import type { Culture } from '../../types';
import photo0 from './heritage/luang-prabang.jpg';
import photo1 from './heritage/vat-phou.jpg';
import photo2 from './heritage/plain-of-jars.jpg';
import photo3 from './heritage/pha-that-luang.jpg';
import photo4 from './heritage/wat-xieng-thong.jpg';
import photo5 from './heritage/buddha-park.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 4,
  source: {
    name: 'UNESCO · Laos',
    url: 'https://whc.unesco.org/en/statesparties/la',
  },
  sites: [
    {
      name: 'Luang Prabang',
      place: 'Northern Laos',
      inscribed: '1995',
      detail: 'Monasteries and timber houses line a peninsula between the Mekong and Nam Khan.',
      image: photo0,
      imageCredit: '松岡明芳, CC BY-SA 3.0',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:Phou_si_Luang_Prabang_Laos_%E3%83%97%E3%83%BC%E3%82%B7%E3%83%BC%E3%81%AE%E4%B8%98_%E3%83%A9%E3%82%AA%E3%82%B9%E3%83%BB%E3%83%AB%E3%82%A2%E3%83%B3%E3%83%97%E3%83%A9%E3%83%90%E3%83%BC%E3%83%B3_DSCF6777.jpg',
    },
    {
      name: 'Vat Phou',
      place: 'Champasak',
      inscribed: '2001',
      detail: 'A processional route climbs from reservoirs to a Khmer sanctuary at the foot of a mountain.',
      image: photo1,
      imageCredit: 'Mattana, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Champasak,_Laos,_Wat_Poo_03.jpg',
    },
    {
      name: 'Plain of Jars',
      place: 'Xiangkhouang',
      inscribed: '2019',
      detail: 'Megalithic jars stand in groups across an ancient funerary landscape.',
      image: photo2,
      imageCredit: 'Oliver Spalt, CC BY-SA 2.5',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Plainofjars_2.jpg',
    },
    {
      name: 'Pha That Luang',
      place: 'Vientiane',
      inscribed: 'Not inscribed',
      detail: 'The gilded stupa is a focus of an annual Buddhist festival.',
      image: photo3,
      imageCredit: 'Coalfruit1012, CC0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Pha_That_Luang,_July_2023.jpg',
    },
    {
      name: 'Wat Xieng Thong',
      place: 'Luang Prabang',
      inscribed: 'Not inscribed',
      detail: 'Sweeping roof tiers shelter a sanctuary in the old town, part of the wider listed site.',
      image: photo4,
      imageCredit: 'Basile Morin, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Temple_Wat_Xieng_Thong_-_Luang_Prabang_-_Laos.jpg',
    },
    {
      name: 'Buddha Park',
      place: 'Xieng Khuan',
      inscribed: 'Not inscribed',
      detail: 'Concrete figures from Buddhist and Hindu traditions stand in a riverside garden.',
      image: photo5,
      imageCredit: 'Dezwitser, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Buddha_Park.jpg',
    },
  ],
};
