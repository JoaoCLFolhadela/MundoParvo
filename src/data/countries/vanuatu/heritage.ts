import type { Culture } from '../../types';
import photo0 from './heritage/chief-roi-mata-s-domain.jpg';
import photo1 from './heritage/mount-yasur.jpg';
import photo2 from './heritage/champagne-beach-vanuatu.jpg';
import photo3 from './heritage/mele-cascades.jpg';
import photo4 from './heritage/blue-holes-of-vanuatu.jpg';
import photo5 from './heritage/port-vila.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Vanuatu',
    url: 'https://whc.unesco.org/en/statesparties/vu',
  },
  sites: [
    {
      name: "Chief Roi Mata's Domain",
      place: 'Efate',
      inscribed: '2008',
      detail: "The domain includes the chief's residence, burial site and associated island landscape.",
      image: photo0,
      imageCredit: 'PhillipC, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Fele%27s_Cave.jpg',
    },
    {
      name: 'Mount Yasur',
      place: 'Tanna',
      inscribed: 'Not inscribed',
      detail: 'The active volcano has a broad crater and frequent eruptions.',
      image: photo1,
      imageCredit: 'Rolf Cosar, CC BY 2.5',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:Mount_Yasur_eruption_2006,_Tanna_Island,_Vanuatu,_VAN_0516.jpg',
    },
    {
      name: 'Champagne Beach, Vanuatu',
      place: 'Espiritu Santo',
      inscribed: 'Not inscribed',
      detail: 'White sand borders a sheltered turquoise bay.',
      image: photo2,
      imageCredit: 'Jae Lee, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Champagne_Beach.jpg',
    },
    {
      name: 'Mele Cascades',
      place: 'Efate',
      inscribed: 'Not inscribed',
      detail: 'Waterfalls and pools descend through a forested ravine.',
      image: photo3,
      imageCredit: 'eGuide Travel, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Cascade_Falls_Vanuatu_(5780678733).jpg',
    },
    {
      name: 'Blue holes of Vanuatu',
      place: 'Espiritu Santo',
      inscribed: 'Not inscribed',
      detail: 'Clear blue freshwater pools lie within tropical forest.',
      image: photo4,
      imageCredit: 'Simon_sees from Australia, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Nanda_Blue_Hole_Santo_(28661104893).jpg',
    },
    {
      name: 'Port Vila',
      place: 'Efate',
      inscribed: 'Not inscribed',
      detail: 'The capital curves around the harbour on Efate.',
      image: photo5,
      imageCredit: 'Phillip Capper from Wellington, New Zealand, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Port_Vila_aerial.jpg',
    },
  ],
};
