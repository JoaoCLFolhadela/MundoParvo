import type { Culture } from '../../types';
import photo0 from './heritage/levuka-historical-port-town.jpg';
import photo1 from './heritage/sigatoka-river.jpg';
import photo2 from './heritage/sri-siva-subramaniya-temple.jpg';
import photo3 from './heritage/thurston-gardens.jpg';
import photo4 from './heritage/fiji-museum.jpg';
import photo5 from './heritage/taveuni.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Fiji',
    url: 'https://whc.unesco.org/en/statesparties/fj',
  },
  sites: [
    {
      name: 'Levuka Historical Port Town',
      place: 'Ovalau',
      inscribed: '2013',
      detail: 'Timber shops line Beach Street in Fiji’s former capital.',
      image: photo0,
      imageCredit: 'Anton Leddin, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:BeachStreetLevuka.jpg',
    },
    {
      name: 'Sigatoka River',
      place: 'Viti Levu',
      inscribed: 'Not inscribed',
      detail: 'Farms and villages line the valley before the river reaches the coastal dunes.',
      image: photo1,
      imageCredit: 'Doron, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:SigatokaRiver.jpg',
    },
    {
      name: 'Sri Siva Subramaniya Temple',
      place: 'Nadi',
      inscribed: 'Not inscribed',
      detail: 'Painted figures cover the gateway of this South Indian-style temple.',
      image: photo2,
      imageCredit: 'Dead.rabbit, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Nadi_Sri_Siva_Subramaniya_Temple.jpg',
    },
    {
      name: 'Thurston Gardens',
      place: 'Suva',
      inscribed: 'Not inscribed',
      detail: 'Botanical gardens surround the Fiji Museum near the waterfront.',
      image: photo3,
      imageCredit: 'Matthias Süßen, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Thurston_Garden_Suva_MatthiasSuessen-7808.jpg',
    },
    {
      name: 'Fiji Museum',
      place: 'Suva',
      inscribed: 'Not inscribed',
      detail: 'The galleries hold ocean-going canoes and archaeological finds from Fiji’s islands.',
      image: photo4,
      imageCredit: 'Matthias Süßen, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Fiji_Museum_Clock_Tower_Suva_MatthiasSuessen-7816.jpg',
    },
    {
      name: 'Taveuni',
      place: 'Northern Division',
      inscribed: 'Not inscribed',
      detail: 'A volcanic island with forest trails and waterfalls lies close to the 180th meridian.',
      image: photo5,
      imageCredit: 'NASA, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:TaveuniNASA.jpg',
    },
  ],
};
