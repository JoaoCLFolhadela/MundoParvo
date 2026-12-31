import type { Culture } from '../../types';
import photo0 from './heritage/gola-tiwai-complex.jpg';
import photo1 from './heritage/national-railway-museum.jpg';
import photo2 from './heritage/bunce-island.jpg';
import photo3 from './heritage/freetown-peninsula.jpg';
import photo4 from './heritage/cotton-tree-site.jpg';
import photo5 from './heritage/koidu.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Sierra Leone',
    url: 'https://whc.unesco.org/en/statesparties/sl',
  },
  sites: [
    {
      name: 'Gola-Tiwai Complex',
      place: 'Eastern Sierra Leone',
      inscribed: '2025',
      detail: 'The listed forest complex includes Gola and the wildlife-rich Tiwai Island.',
      image: photo0,
      imageCredit: 'Stephanie Zito, CC BY-SA 1.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Tiwai_Island_River.jpg',
    },
    {
      name: 'National Railway Museum',
      place: 'Cline Town',
      inscribed: 'Not inscribed',
      detail:
        'Inside the former railway workshops, locomotives and carriages recall the narrow-gauge line that linked Freetown with the interior.',
      image: photo1,
      imageCredit: ' (WT-shared) Davidbstanley at wts wikivoyage, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Freetown_Railway_Museum.jpg',
    },
    {
      name: 'Bunce Island',
      place: 'Sierra Leone estuary',
      inscribed: 'Not inscribed',
      detail:
        'A historical engraving depicts the fort used to imprison captive Africans before their forced passage across the Atlantic.',
      image: photo2,
      imageCredit: 'Unknown author, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Bunce_Island_north-west.JPG',
    },
    {
      name: 'Freetown peninsula',
      place: 'Western Area',
      inscribed: 'Not inscribed',
      detail: 'The capital climbs the hills between the estuary and a forested ridge.',
      image: photo3,
      imageCredit: 'David Hond, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Freetown-aerialview.jpg',
    },
    {
      name: 'Cotton Tree site',
      place: 'Freetown',
      inscribed: 'Not inscribed',
      detail: 'The historic tree was a landmark until it fell in a 2023 storm.',
      image: photo4,
      imageCredit: 'Smoking Tyre, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Cotton_Tree_with_stump_and_Sierra_Leonean_flag.jpg',
    },
    {
      name: 'Koidu',
      place: 'Kono District',
      inscribed: 'Not inscribed',
      detail: 'The eastern town is a centre of the diamond-mining region.',
      image: photo5,
      imageCredit: 'Brian Harrington Spier, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:KoiduStreet.jpg',
    },
  ],
};
