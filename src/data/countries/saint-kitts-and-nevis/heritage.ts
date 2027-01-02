import type { Culture } from '../../types';
import photo0 from './heritage/brimstone-hill-fortress-national-park.jpg';
import photo1 from './heritage/basseterre.jpg';
import photo2 from './heritage/timothy-hill.jpg';
import photo3 from './heritage/mount-liamuiga.jpg';
import photo4 from './heritage/pinneys-beach.jpg';
import photo5 from './heritage/nevis-peak.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Saint Kitts and Nevis',
    url: 'https://whc.unesco.org/en/statesparties/kn',
  },
  sites: [
    {
      name: 'Brimstone Hill Fortress National Park',
      place: 'Saint Kitts',
      inscribed: '1999',
      detail: 'Stone bastions rise on a steep hill overlooking the coast.',
      image: photo0,
      imageCredit: 'Ukexpat, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:BrimstoneHill01.jpg',
    },
    {
      name: 'Basseterre',
      place: 'Saint Kitts',
      inscribed: 'Not inscribed',
      detail: "The capital's central Circus is surrounded by historic buildings.",
      image: photo1,
      imageCredit: 'giggel, CC BY 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:St._Kitts,_Karibik_-_Marina_in_Basseterre_-_panoramio.jpg',
    },
    {
      name: 'Timothy Hill',
      place: 'Saint Kitts',
      inscribed: 'Not inscribed',
      detail: 'The lookout offers views across the narrow southeastern peninsula.',
      image: photo2,
      imageCredit: 'David Stanley from Nanaimo, Canada, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Timothy_Hill_(49950330897).jpg',
    },
    {
      name: 'Mount Liamuiga',
      place: 'Saint Kitts',
      inscribed: 'Not inscribed',
      detail: "A forested volcanic crater crowns the island's highest mountain.",
      image: photo3,
      imageCredit: 'Jialiang Gao peace-on-earth.org, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Mt_Liamuiga_St_Kitts.jpg',
    },
    {
      name: 'Pinney’s Beach',
      place: 'Nevis',
      inscribed: 'Not inscribed',
      detail: 'A long sandy beach extends along the sheltered west coast of Nevis.',
      image: photo4,
      imageCredit: 'David Stanley from Nanaimo, Canada, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Pinneys_Beach_(49855727551).jpg',
    },
    {
      name: 'Nevis Peak',
      place: 'Nevis',
      inscribed: 'Not inscribed',
      detail: 'Clouds often gather around the steep volcanic summit.',
      image: photo5,
      imageCredit: 'David Broad, CC BY 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Nevis_Peak,_Nevis_-_panoramio.jpg',
    },
  ],
};
