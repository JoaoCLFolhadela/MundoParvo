import type { Dress } from '../../types';
import photo0 from './dress/moutya-dress.jpg';
import photo1 from './dress/creole-skirts.jpg';
import photo2 from './dress/drummers-shirt.jpg';

export const dress: Dress[] = [
  {
    name: 'Moutya dress',
    region: 'Mahé and neighbouring islands',
    detail: 'Full skirts swing as dancers turn to the beat of frame drums.',
    image: photo0,
    imageCredit: 'Gerard Larose, Seychelles Tourism Board, CC BY 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Moutya_dance_Seychelles.jpg',
  },
  {
    name: 'Creole skirts',
    region: 'Victoria',
    detail: 'Bold floral prints cover gathered skirts sold at the market.',
    image: photo1,
    imageCredit: 'Tribalninja, CC BY 3.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Colourful_Skirts_at_Seychelles_Market.jpg',
  },
  {
    name: 'Drummer’s shirt',
    region: 'Island performances',
    detail: 'Bright printed shirts are part of the coordinated outfits of some Creole music ensembles.',
    image: photo2,
    imageCredit: 'Gerard Larose, Seychelles Tourism Board, CC BY 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Drum_player_Seychelles.jpg',
  },
];
