import type { Culture } from '../../types';
import photo0 from './heritage/belize-barrier-reef-reserve-system.jpg';
import photo1 from './heritage/caracol.jpg';
import photo2 from './heritage/xunantunich.jpg';
import photo3 from './heritage/lamanai.jpg';
import photo4 from './heritage/altun-ha.jpg';
import photo5 from './heritage/hol-chan-marine-reserve.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Belize',
    url: 'https://whc.unesco.org/en/statesparties/bz',
  },
  sites: [
    {
      name: 'Belize Barrier Reef Reserve System',
      place: 'Caribbean coast',
      inscribed: '1996',
      detail: 'Seven protected areas include the Great Blue Hole pictured here.',
      image: photo0,
      imageCredit: 'U.S. Geological Survey (USGS), Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Great_Blue_Hole.jpg',
    },
    {
      name: 'Caracol',
      place: 'Cayo',
      inscribed: 'Not inscribed',
      detail: 'The Caana complex rises above the forest canopy in the Maya Mountains.',
      image: photo1,
      imageCredit: 'Pgbk87, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Panorama_atop_Caracol.png',
    },
    {
      name: 'Xunantunich',
      place: 'Cayo',
      inscribed: 'Not inscribed',
      detail: 'A ferry crosses the Mopan River on the approach to the ancient city.',
      image: photo2,
      imageCredit: 'Denis Barthel, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Xunantunich_Belize_1_19.jpg',
    },
    {
      name: 'Lamanai',
      place: 'Orange Walk',
      inscribed: 'Not inscribed',
      detail: 'A long-lived Maya settlement faces the New River Lagoon.',
      image: photo3,
      imageCredit: 'Martin Falbisoner, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Lamanai_-_High_Temple.JPG',
    },
    {
      name: 'Altun Ha',
      place: 'Belize District',
      inscribed: 'Not inscribed',
      detail: 'Excavators discovered a carved jade head in a temple tomb.',
      image: photo4,
      imageCredit: 'JonTheSucculentDude, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Altun_Ha_Temple_The_Temple_of_the_Masonry_Altars_Structure_B4.png',
    },
    {
      name: 'Hol Chan Marine Reserve',
      place: 'Ambergris Caye',
      inscribed: 'Not inscribed',
      detail: 'Fish gather where a channel breaks through the reef.',
      image: photo5,
      imageCredit: 'Nikdahl, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:GreenSeaTurtle-HolChanMarineReserve-Belize.JPG',
    },
  ],
};
