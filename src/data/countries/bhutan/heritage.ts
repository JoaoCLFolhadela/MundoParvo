import type { Culture } from '../../types';
import photo0 from './heritage/paro-taktsang.jpg';
import photo1 from './heritage/punakha-dzong.jpg';
import photo2 from './heritage/tashichho-dzong.jpg';
import photo3 from './heritage/rinpung-dzong.jpg';
import photo4 from './heritage/buddha-dordenma.jpg';
import photo5 from './heritage/dochula-pass.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  source: {
    name: 'UNESCO · Bhutan',
    url: 'https://whc.unesco.org/en/statesparties/bt',
  },
  sites: [
    {
      name: 'Paro Taktsang',
      place: 'Paro',
      inscribed: 'Not inscribed',
      detail: 'The Tiger’s Nest monastery clings to a cliff high above the valley.',
      image: photo0,
      imageCredit: 'Original: Nina R from Africa Derivative work: UnpetitproleX, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Paro_Taktsang,_Bhutan_(edited).jpg',
    },
    {
      name: 'Punakha Dzong',
      place: 'Punakha',
      inscribed: 'Not inscribed',
      detail: 'A covered bridge leads to the fortress at the meeting of two rivers.',
      image: photo1,
      imageCredit: 'Bernard Gagnon, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Punakha_Dzong,_Bhutan_02.jpg',
    },
    {
      name: 'Tashichho Dzong',
      place: 'Thimphu',
      inscribed: 'Not inscribed',
      detail: 'The complex houses government offices and the summer seat of the central monastic body.',
      image: photo2,
      imageCredit: 'Bernard Gagnon, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Tashichho_Dzong,_Bhutan_02.jpg',
    },
    {
      name: 'Rinpung Dzong',
      place: 'Paro',
      inscribed: 'Not inscribed',
      detail: 'A fortified monastery dominates the approach to the town.',
      image: photo3,
      imageCredit: 'Bernard Gagnon, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Rinpung_Dzong,_Bhutan_01.jpg',
    },
    {
      name: 'Buddha Dordenma',
      place: 'Thimphu',
      inscribed: 'Not inscribed',
      detail: 'A bronze Buddha overlooks the valley from Kuensel Phodrang.',
      image: photo4,
      imageCredit: 'Jyotishkardey, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Buddha_Dordenma_Panoramic.jpg',
    },
    {
      name: 'Dochula Pass',
      place: 'Thimphu–Punakha road',
      inscribed: 'Not inscribed',
      detail: 'A group of 108 memorial chortens stands on the mountain pass.',
      image: photo5,
      imageCredit: 'Bernard Gagnon, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Druk_Wangyal_Chortens,_Bhutan_01.jpg',
    },
  ],
};
