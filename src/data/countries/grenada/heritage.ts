import type { Culture } from '../../types';
import photo0 from './heritage/fort-george.jpg';
import photo1 from './heritage/grand-anse.jpg';
import photo2 from './heritage/grand-etang-national-park.jpg';
import photo3 from './heritage/fort-frederick.jpg';
import photo4 from './heritage/annandale-falls.jpg';
import photo5 from './heritage/grenada-underwater-sculpture-park.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  source: {
    name: 'UNESCO · Grenada',
    url: 'https://whc.unesco.org/en/statesparties/gd',
  },
  sites: [
    {
      name: 'Fort George',
      place: "St. George's",
      inscribed: 'Not inscribed',
      detail: 'The hilltop fort overlooks the harbour of the capital.',
      image: photo0,
      imageCredit: 'giggel, CC BY 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Grenada,_Karibik_-_Fort_George_-_panoramio.jpg',
    },
    {
      name: 'Grand Anse',
      place: 'Saint George',
      inscribed: 'Not inscribed',
      detail: 'A long sandy beach curves along a sheltered bay.',
      image: photo1,
      imageCredit: 'Rein Ketelaars, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Grand_Anse_beach,_Grenada.jpg',
    },
    {
      name: 'Grand Etang National Park',
      place: 'Saint Andrew',
      inscribed: 'Not inscribed',
      detail: "Rainforest surrounds the crater lake in the island's interior.",
      image: photo2,
      imageCredit: 'madmack66, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Grand_Etang.jpg',
    },
    {
      name: 'Fort Frederick',
      place: 'Richmond Hill',
      inscribed: 'Not inscribed',
      detail: 'The hilltop fort overlooks the harbour of St George’s.',
      image: photo3,
      imageCredit: "Stabbur's Master, CC BY-SA 2.0",
      imagePage: 'https://commons.wikimedia.org/wiki/File:St._George%27s,_Grenada_-_Fort_Frederick_-_51070992873.jpg',
    },
    {
      name: 'Annandale Falls',
      place: 'Saint George',
      inscribed: 'Not inscribed',
      detail: 'Water cascades into a forest pool inland from the capital.',
      image: photo4,
      imageCredit: 'dpursoo, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Annandale_Falls_(1).jpg',
    },
    {
      name: 'Grenada Underwater Sculpture Park',
      place: 'Molinere Bay',
      inscribed: 'Not inscribed',
      detail: 'Submerged sculptures form an artificial reef off the west coast.',
      image: photo5,
      imageCredit: 'Boris Kasimov, CC BY 2.0',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:Underwater_sculptures_at_Molinere_Underwater_Sculpture_Park.jpg',
    },
  ],
};
