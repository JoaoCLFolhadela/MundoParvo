import type { Culture } from '../../types';
import photo0 from './heritage/east-rennell.jpg';
import photo1 from './heritage/lake-tegano.jpg';
import photo2 from './heritage/guadalcanal.jpg';
import photo3 from './heritage/matanikau-river.jpg';
import photo4 from './heritage/marovo-lagoon.jpg';
import photo5 from './heritage/tetepare-island.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Solomon Islands',
    url: 'https://whc.unesco.org/en/statesparties/sb',
  },
  sites: [
    {
      name: 'East Rennell',
      place: 'Rennell Island',
      inscribed: '1998',
      detail: 'A raised coral atoll encloses a large brackish lake.',
      image: photo0,
      imageCredit: 'S. A. Tabbasum, CC BY-SA 3.0 igo',
      imagePage: 'https://commons.wikimedia.org/wiki/File:East_Rennell-112635.jpg',
    },
    {
      name: 'Lake Tegano',
      place: 'Rennell Island',
      inscribed: '1998',
      detail: 'The lake fills the eastern part of the raised atoll.',
      image: photo1,
      imageCredit: 'L-Bit, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Dugout_canoe_Rennell.jpg',
    },
    {
      name: 'Guadalcanal',
      place: 'Guadalcanal',
      inscribed: 'Not inscribed',
      detail: "A rugged mountain range rises behind the island's coastal plains.",
      image: photo2,
      imageCredit: 'StewyOz, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Visale,_Solomon_Islands.JPG',
    },
    {
      name: 'Matanikau River',
      place: 'Guadalcanal',
      inscribed: 'Not inscribed',
      detail: 'The river reaches the coast near Honiara.',
      image: photo3,
      imageCredit: 'Unknown author, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:GuadPatrol.jpg',
    },
    {
      name: 'Marovo Lagoon',
      place: 'Western Province',
      inscribed: 'Not inscribed',
      detail: 'A broad lagoon lies behind a chain of forested islands.',
      image: photo4,
      imageCredit: 'NASA World Wind, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Vangunu_Island_NASA.jpg',
    },
    {
      name: 'Tetepare Island',
      place: 'Western Province',
      inscribed: 'Not inscribed',
      detail: 'Rainforest and beaches cover the remote island.',
      image: photo5,
      imageCredit: 'NASA World Wind, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Tetepare_Island_NASA.jpg',
    },
  ],
};
