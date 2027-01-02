import type { Culture } from '../../types';
import photo0 from './heritage/fort-sao-sebastiao.jpg';
import photo1 from './heritage/roca-agua-ize.jpg';
import photo2 from './heritage/roca-monte-cafe.jpg';
import photo3 from './heritage/pico-cao-grande.jpg';
import photo4 from './heritage/obo-natural-park.jpg';
import photo5 from './heritage/sao-tome.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · São Tomé and Príncipe',
    url: 'https://whc.unesco.org/en/statesparties/st',
  },
  sites: [
    {
      name: 'Fort São Sebastião',
      place: 'São Tomé',
      inscribed: 'Not inscribed',
      detail: 'A Portuguese coastal fort houses the national museum overlooking the bay.',
      image: photo0,
      imageCredit: 'David Stanley from Nanaimo, Canada, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Forte_de_Sao_Sebastiao_(20026107129).jpg',
    },
    {
      name: 'Roça Água Izé',
      place: 'São Tomé',
      inscribed: '2026',
      detail: 'The former plantation retains buildings from the colonial agricultural system.',
      image: photo1,
      imageCredit: 'David Stanley from Nanaimo, Canada, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Workers_Housing_(21003153945).jpg',
    },
    {
      name: 'Roça Monte Café',
      place: 'São Tomé',
      inscribed: '2026',
      detail: "A historic coffee estate sits in the island's green uplands.",
      image: photo2,
      imageCredit: 'Ji-Elle, CC BY-SA 4.0',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:Infrastructures_de_l%27ancienne_ro%C3%A7a_de_Monte_Caf%C3%A9_(S%C3%A3o_Tom%C3%A9)_(12).jpg',
    },
    {
      name: 'Pico Cão Grande',
      place: 'São Tomé',
      inscribed: 'Not inscribed',
      detail: 'A needle-shaped volcanic plug rises above the rainforest.',
      image: photo3,
      imageCredit: 'Philippe Bourachot, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Pico_C%C3%A3o_Grande.jpg',
    },
    {
      name: 'Obô Natural Park',
      place: 'São Tomé and Príncipe',
      inscribed: 'Not inscribed',
      detail: 'The park protects extensive forest on both islands.',
      image: photo4,
      imageCredit: 'Yakoo1986, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Typical_landscape_of_the_park_in_Cau%C3%A9_district.jpg',
    },
    {
      name: 'São Tomé',
      place: 'São Tomé',
      inscribed: 'Not inscribed',
      detail: "The capital's waterfront includes historic churches and civic buildings.",
      image: photo5,
      imageCredit: 'Helena Van Eykeren from Gent, Belgium, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:2012SaoTome-8_(8042889363).jpg',
    },
  ],
};
