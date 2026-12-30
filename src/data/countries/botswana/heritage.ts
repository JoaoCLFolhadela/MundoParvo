import type { Culture } from '../../types';
import photo0 from './heritage/okavango-delta.jpg';
import photo1 from './heritage/tsodilo.jpg';
import photo2 from './heritage/chobe-national-park.jpg';
import photo3 from './heritage/makgadikgadi-pans.jpg';
import photo4 from './heritage/moremi-game-reserve.jpg';
import photo5 from './heritage/kalahari-desert.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 2,
  source: {
    name: 'UNESCO · Botswana',
    url: 'https://whc.unesco.org/en/statesparties/bw',
  },
  sites: [
    {
      name: 'Okavango Delta',
      place: 'Northwest',
      inscribed: '2014',
      detail: 'Floodwater arrives from Angola and spreads through papyrus channels during the dry season.',
      image: photo0,
      imageCredit: 'Joachim Huber, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Okavango_Delta,_Botswana1.jpg',
    },
    {
      name: 'Tsodilo',
      place: 'Northwest',
      inscribed: '2001',
      detail: 'Thousands of paintings survive on the rock faces of these sacred hills.',
      image: photo1,
      imageCredit: 'cj Huo, CC BY-SA 1.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Tsodilo_rock_paintings_1.jpg',
    },
    {
      name: 'Chobe National Park',
      place: 'Kasane',
      inscribed: 'Not inscribed',
      detail: 'Elephants gather along the riverfront during the dry season.',
      image: photo2,
      imageCredit: 'Gorgo, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Gnus_zebras_chobe_national_park.jpg',
    },
    {
      name: 'Makgadikgadi Pans',
      place: 'Northeast',
      inscribed: 'Not inscribed',
      detail: 'Baobabs grow among the granite boulders of Kubu Island, surrounded by salt flats.',
      image: photo3,
      imageCredit: 'Stefan Huchler, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:KubuIsland_02.jpg',
    },
    {
      name: 'Moremi Game Reserve',
      place: 'Okavango',
      inscribed: 'Not inscribed',
      detail: 'Mopane woodland meets floodplain on the eastern side of the delta.',
      image: photo4,
      imageCredit: 'Ian Sewell, CC BY-SA 2.5',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Moremi_elephant.jpg',
    },
    {
      name: 'Kalahari Desert',
      place: 'Interior',
      inscribed: 'Not inscribed',
      detail: 'The Kalahari extends into Namibia and South Africa. The photograph shows the baobabs of Nxai Pan.',
      image: photo5,
      imageCredit: 'Ralf Ellerich, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Botswana_Nxai_Pan_NP_Baynes_Baobabs.jpg',
    },
  ],
};
