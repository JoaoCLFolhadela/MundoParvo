import type { Culture } from '../../types';
import photo0 from './heritage/queens-staircase.jpg';
import photo1 from './heritage/exuma-cays-land-and-sea-park.jpg';
import photo2 from './heritage/deans-blue-hole.jpg';
import photo3 from './heritage/fort-charlotte.jpg';
import photo4 from './heritage/paradise-island.jpg';
import photo5 from './heritage/straw-market.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  source: {
    name: 'UNESCO · Bahamas',
    url: 'https://whc.unesco.org/en/statesparties/bs',
  },
  sites: [
    {
      name: 'Queen’s Staircase',
      place: 'Nassau',
      inscribed: 'Not inscribed',
      detail: 'Enslaved workers cut a passage through limestone below Fort Fincastle.',
      image: photo0,
      imageCredit: 'JERRYE AND ROY KLOTZ MD, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Queen%27s_staircase,_Nassau,_Bahamas.jpg',
    },
    {
      name: 'Exuma Cays Land and Sea Park',
      place: 'Exuma',
      inscribed: 'Not inscribed',
      detail: 'A protected chain of cays includes reefs and shallow marine habitats.',
      image: photo1,
      imageCredit: 'Craig Stanfill, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Exuma_Cays_Land_and_Sea_Park_2.jpeg',
    },
    {
      name: 'Dean’s Blue Hole',
      place: 'Long Island',
      inscribed: 'Not inscribed',
      detail: 'A flooded sinkhole descends just beyond a sandy beach.',
      image: photo2,
      imageCredit: 'Oceanwave77, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Dean%E2%80%99s_Blue_Hole.jpg',
    },
    {
      name: 'Fort Charlotte',
      place: 'Nassau',
      inscribed: 'Not inscribed',
      detail: 'The late eighteenth-century fort overlooks the western approach to the harbour.',
      image: photo3,
      imageCredit: 'Ahodges7, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Fort_Charlotte,_Nassau,_The_Bahamas.jpg',
    },
    {
      name: 'Paradise Island',
      place: 'New Providence harbour',
      inscribed: 'Not inscribed',
      detail: 'Bridges link this resort island to Nassau.',
      image: photo4,
      imageCredit: 'JK Liu, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Paradise_Island_2026-09-09.jpg',
    },
    {
      name: 'Straw Market',
      place: 'Nassau',
      inscribed: 'Not inscribed',
      detail: 'Vendors sell woven baskets, bags and hats along Bay Street.',
      image: photo5,
      imageCredit: 'ArnoldReinhold, CC BY 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Straw_Market_Nassau.agr.jpg',
    },
  ],
};
