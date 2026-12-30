import type { Culture } from '../../types';
import photo0 from './heritage/kaieteur-falls.jpg';
import photo1 from './heritage/st-georges-cathedral.jpg';
import photo2 from './heritage/stabroek-market.jpg';
import photo3 from './heritage/iwokrama-forest.jpg';
import photo4 from './heritage/mount-roraima.jpg';
import photo5 from './heritage/demerara-harbour-bridge.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  source: {
    name: 'UNESCO · Guyana',
    url: 'https://whc.unesco.org/en/statesparties/gy',
  },
  sites: [
    {
      name: 'Kaieteur Falls',
      place: 'Potaro-Siparuni',
      inscribed: 'Not inscribed',
      detail: 'The Potaro tumbles over an exposed ledge surrounded by rainforest.',
      image: photo0,
      imageCredit: 'Sorenriise at English Wikipedia, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:GuyanaKaieteurFalls2004.jpg',
    },
    {
      name: 'St George’s Cathedral',
      place: 'Georgetown',
      inscribed: 'Not inscribed',
      detail: 'A tall spire rises above the timber Anglican cathedral.',
      image: photo1,
      imageCredit: 'Dan Lundberg, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:20191121_Guyana_0048_Georgetown_sRGB_(49295795336).jpg',
    },
    {
      name: 'Stabroek Market',
      place: 'Georgetown',
      inscribed: 'Not inscribed',
      detail: 'An iron clock tower marks the market beside the Demerara.',
      image: photo2,
      imageCredit: '(WT-shared) Roundtheworld 15:21, 16 November 2010 (EST), CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Stabroek.JPG',
    },
    {
      name: 'Iwokrama Forest',
      place: 'Essequibo',
      inscribed: 'Not inscribed',
      detail: 'A research centre studies conservation and sustainable forestry.',
      image: photo3,
      imageCredit: 'M M from Switzerland, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Iwokrama_Rainforest,_Guyana_(12179378186).jpg',
    },
    {
      name: 'Mount Roraima',
      place: 'Western frontier',
      inscribed: 'Not inscribed',
      detail: 'The summit plateau spans the borders of Guyana, Brazil and Venezuela.',
      image: photo4,
      imageCredit: 'Paolo Costa Baldi, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Roraima3_(79).JPG',
    },
    {
      name: 'Demerara Harbour Bridge',
      place: 'Demerara River',
      inscribed: 'Not inscribed',
      detail: 'The floating bridge opened in 1978 and carried traffic before a fixed crossing replaced it.',
      image: photo5,
      imageCredit: 'Dan Lundberg, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:20191122_Guyana_0171_Georgetown_sRGB_(49295935467).jpg',
    },
  ],
};
