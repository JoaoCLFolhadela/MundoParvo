import type { Culture } from '../../types';
import photo0 from './heritage/nan-madol.jpg';
import photo1 from './heritage/sokehs-rock.jpg';
import photo2 from './heritage/pohnpei.jpg';
import photo3 from './heritage/kepirohi-waterfall.jpg';
import photo4 from './heritage/chuuk-lagoon.jpg';
import photo5 from './heritage/ant-atoll.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Micronesia',
    url: 'https://whc.unesco.org/en/statesparties/fm',
  },
  sites: [
    {
      name: 'Nan Madol',
      place: 'Pohnpei',
      inscribed: '2016',
      detail: 'Basalt walls enclose artificial islets built across a shallow lagoon.',
      image: photo0,
      imageCredit: 'NOAA, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Nan_madol.jpg',
    },
    {
      name: 'Sokehs Rock',
      place: 'Pohnpei',
      inscribed: 'Not inscribed',
      detail: 'A striking basalt cliff rises above the harbour near Kolonia.',
      image: photo1,
      imageCredit: 'Turnip66, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Sokehs_rock_2014-05-05_16-46.jpg',
    },
    {
      name: 'Pohnpei',
      place: 'Pohnpei',
      inscribed: 'Not inscribed',
      detail: 'Forested mountains rise above mangroves and a surrounding lagoon.',
      image: photo2,
      imageCredit: 'Gargoylepni at en.wikipedia, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Koloniasokehs.jpg',
    },
    {
      name: 'Kepirohi Waterfall',
      place: 'Pohnpei',
      inscribed: 'Not inscribed',
      detail: 'A broad waterfall spills over columnar basalt.',
      image: photo3,
      imageCredit: 'Uhooep, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Kepirohi_Waterfall_river.jpg',
    },
    {
      name: 'Chuuk Lagoon',
      place: 'Chuuk',
      inscribed: 'Not inscribed',
      detail: 'A wide lagoon shelters islands and historic shipwrecks.',
      image: photo4,
      imageCredit: 'w:en:Aquaimages ( talk | contribs ), CC BY-SA 2.5',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:Bow_gun_of_the_Fujikawa_Maru_wreck,_Truk_Lagoon,_Micronesia.jpg',
    },
    {
      name: 'Ant Atoll',
      place: 'Pohnpei',
      inscribed: 'Not inscribed',
      detail: 'A ring of small islands encloses a clear lagoon.',
      image: photo5,
      imageCredit: 'Patrick Nunn, CC BY-SA 4.0',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:Inside_the_lagoon_of_Ant_Atoll,_southwest_of_Pohnpei_(Federated_States_of_Micronesia)_1.jpg',
    },
  ],
};
