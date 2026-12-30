import type { Culture } from '../../types';
import photo0 from './heritage/vallee-de-mai.jpg';
import photo1 from './heritage/aldabra-atoll.jpg';
import photo2 from './heritage/la-digue.jpg';
import photo3 from './heritage/morne-seychellois-national-park.jpg';
import photo4 from './heritage/victoria.jpg';
import photo5 from './heritage/anse-lazio.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 2,
  source: {
    name: 'UNESCO · Seychelles',
    url: 'https://whc.unesco.org/en/statesparties/sc',
  },
  sites: [
    {
      name: 'Vallée de Mai',
      place: 'Praslin',
      inscribed: '1983',
      detail: 'A palm forest shelters the endemic Seychelles black parrot.',
      image: photo0,
      imageCredit: 'WL~commonswiki, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Valle%C3%A9_de_mai2.jpg',
    },
    {
      name: 'Aldabra Atoll',
      place: 'Outer Islands',
      inscribed: '1982',
      detail: 'Giant tortoises roam coral limestone islands separated by tidal channels.',
      image: photo1,
      imageCredit:
        'NASA Earth Observatory image by Wanmei Liang, using Landsat data from the U.S. Geological Survey, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:An_Outpost_for_Evolution_at_Aldabra_Atoll.jpg',
    },
    {
      name: 'La Digue',
      place: 'Inner Islands',
      inscribed: 'Not inscribed',
      detail: 'Granite boulders divide the beaches into small coves.',
      image: photo2,
      imageCredit: 'dronepicr, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Luftbild_Insel_La_Digue_Seychellen.DNG_(39617026111).jpg',
    },
    {
      name: 'Morne Seychellois National Park',
      place: 'Mahé',
      inscribed: 'Not inscribed',
      detail: 'Trails climb from coastal forest towards the country’s highest point.',
      image: photo3,
      imageCredit: 'Photography by Dino Sassi - Marcel Fayon, Photo Eden LTD, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Morne_Seychellois_NP_footpath.jpg',
    },
    {
      name: 'Victoria',
      place: 'Mahé',
      inscribed: 'Not inscribed',
      detail: 'A silver clock tower marks the centre of the capital.',
      image: photo4,
      imageCredit: 'Gerard Larose, Seychelles Tourism Board, CC BY 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Victoria_clock_tower.jpg',
    },
    {
      name: 'Anse Lazio',
      place: 'Praslin',
      inscribed: 'Not inscribed',
      detail: 'Rocky headlands shelter a broad northwestern beach.',
      image: photo5,
      imageCredit: 'Bjørn Christian Tørrissen, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Anse_Lazio-rama_2015.JPG',
    },
  ],
};
