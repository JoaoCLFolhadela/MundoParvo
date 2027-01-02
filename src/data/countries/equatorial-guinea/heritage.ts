import type { Culture } from '../../types';
import photo0 from './heritage/santa-isabel-cathedral.jpg';
import photo1 from './heritage/pico-basile.jpg';
import photo2 from './heritage/monte-alen-national-park.jpg';
import photo3 from './heritage/bata.jpg';
import photo4 from './heritage/annobon.jpg';
import photo5 from './heritage/corisco-island.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  source: {
    name: 'UNESCO · Equatorial Guinea',
    url: 'https://whc.unesco.org/en/statesparties/gq',
  },
  sites: [
    {
      name: 'Santa Isabel Cathedral',
      place: 'Malabo',
      inscribed: 'Not inscribed',
      detail: 'The twin-spired cathedral faces the central square.',
      image: photo0,
      imageCredit: 'Denis Barthel, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Santa_Isabel_Malabo_20131224_140204.jpg',
    },
    {
      name: 'Pico Basilé',
      place: 'Bioko',
      inscribed: 'Not inscribed',
      detail: 'The volcanic mountain rises above the northern part of Bioko.',
      image: photo1,
      imageCredit: 'Serge Moons, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Pico_Basil%C3%A9.jpg',
    },
    {
      name: 'Monte Alén National Park',
      place: 'Wele-Nzas',
      inscribed: 'Not inscribed',
      detail: 'Rainforest covers the mountainous interior of the mainland park.',
      image: photo2,
      imageCredit: 'Mehlauge, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Nationalpark_Monte_Al%C3%A9n.jpg',
    },
    {
      name: 'Bata',
      place: 'Litoral',
      inscribed: 'Not inscribed',
      detail: 'The coastal city has a long waterfront promenade.',
      image: photo3,
      imageCredit: 'tadpolefarm, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Bata_street_market_-_panoramio.jpg',
    },
    {
      name: 'Annobón',
      place: 'Annobón Province',
      inscribed: 'Not inscribed',
      detail: 'The remote volcanic island rises steeply out of the Atlantic.',
      image: photo4,
      imageCredit: 'Bioko Islander, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Annobon_Island_Equatorial_Guinea.jpg',
    },
    {
      name: 'Corisco Island',
      place: 'Litoral',
      inscribed: 'Not inscribed',
      detail: 'Sandy beaches fringe the island in the Gulf of Guinea.',
      image: photo5,
      imageCredit: 'Bioko Islander, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Corisco_Island_Equatorial_Guinea.jpg',
    },
  ],
};
