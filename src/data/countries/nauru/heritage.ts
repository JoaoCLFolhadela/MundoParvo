import type { Culture } from '../../types';
import photo0 from './heritage/buada-lagoon.jpg';
import photo1 from './heritage/anibare-bay.jpg';
import photo2 from './heritage/command-ridge.jpg';
import photo3 from './heritage/nauru-international-airport.jpg';
import photo4 from './heritage/fringing-reef.jpg';
import photo5 from './heritage/topside.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  source: {
    name: 'UNESCO · Nauru',
    url: 'https://whc.unesco.org/en/statesparties/nr',
  },
  sites: [
    {
      name: 'Buada Lagoon',
      place: 'Buada',
      inscribed: 'Not inscribed',
      detail: 'The inland freshwater lagoon is ringed by cultivated land.',
      image: photo0,
      imageCredit: 'Lorrie Graham/AusAID, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Buada_Lagoon,_Nauru_2007.jpg',
    },
    {
      name: 'Anibare Bay',
      place: 'Anibare',
      inscribed: 'Not inscribed',
      detail: 'A wide crescent of sand borders the eastern shore.',
      image: photo1,
      imageCredit: 'Hadi Zaher from Melbourne, Australia, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Living_on_a_Blue_Planet_-_Nauru.jpg',
    },
    {
      name: 'Command Ridge',
      place: 'Ijuw',
      inscribed: 'Not inscribed',
      detail: "The ridge offers views over the island's raised interior.",
      image: photo2,
      imageCredit: 'Aussie19753, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Nauru-WWIIrelic.jpg',
    },
    {
      name: 'Nauru International Airport',
      place: 'Yaren',
      inscribed: 'Not inscribed',
      detail: 'The runway runs along the narrow coastal plain.',
      image: photo3,
      imageCredit: 'Cedric Favero, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:View_of_Nauru_airport.jpg',
    },
    {
      name: 'Fringing reef',
      place: 'Coast of Nauru',
      inscribed: 'Not inscribed',
      detail: 'A shallow coral platform fringes the island and is visible at low tide.',
      image: photo4,
      imageCredit: 'd-online, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Coral_reef_on_Nauru.jpg',
    },
    {
      name: 'Topside',
      place: 'Central plateau',
      inscribed: 'Not inscribed',
      detail: 'Limestone pinnacles stand across the mined phosphate plateau.',
      image: photo5,
      imageCredit: 'Sean Kelleher from Melbourne, Australia, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Pinnacles_after_secondary_mining_(15410829361).jpg',
    },
  ],
};
