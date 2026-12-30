import type { Culture } from '../../types';
import photo0 from './heritage/historic-inner-city-of-paramaribo.jpg';
import photo1 from './heritage/fort-zeelandia.jpg';
import photo2 from './heritage/brokopondo-reservoir.jpg';
import photo3 from './heritage/central-suriname-nature-reserve.jpg';
import photo4 from './heritage/saint-peter-and-paul-cathedral.jpg';
import photo5 from './heritage/jodensavanne.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 3,
  source: {
    name: 'UNESCO · Suriname',
    url: 'https://whc.unesco.org/en/statesparties/sr',
  },
  sites: [
    {
      name: 'Historic Inner City of Paramaribo',
      place: 'Paramaribo',
      inscribed: '2002',
      detail: 'Timber buildings adapt Dutch street plans to a tropical riverside site.',
      image: photo0,
      imageCredit: 'Maarten van der Bent, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Waterkant_(15357070483).jpg',
    },
    {
      name: 'Fort Zeelandia',
      place: 'Paramaribo',
      inscribed: 'Not inscribed',
      detail: 'The former colonial fort also bears witness to the December killings of 1982.',
      image: photo1,
      imageCredit: 'Junie609, CC BY-SA 4.0',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:Fort_Zeelandia_top_view_(photo_5)_located_at_Abraham_Crijnssenweg_1_paramaribo,_suriname.jpg',
    },
    {
      name: 'Brokopondo Reservoir',
      place: 'Suriname River',
      inscribed: 'Not inscribed',
      detail: 'Construction of the Afobaka Dam flooded Maroon villages and displaced residents.',
      image: photo2,
      imageCredit: 'Rutger Hermsen, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Brokopondo_Lake_Suriname.jpg',
    },
    {
      name: 'Central Suriname Nature Reserve',
      place: 'Interior',
      inscribed: '2000',
      detail: 'A vast forest reserve links headwaters, granite domes and lowland rainforest.',
      image: photo3,
      imageCredit: 'David Evers, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Amazon_jungle_from_above.jpg',
    },
    {
      name: 'Saint Peter and Paul Cathedral',
      place: 'Paramaribo',
      inscribed: 'Not inscribed',
      detail: 'A vaulted timber interior lies behind two towers in the listed old town.',
      image: photo4,
      imageCredit: 'Forrestjunky, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Sint-Petrus-en-Pauluskathedraal.jpg',
    },
    {
      name: 'Jodensavanne',
      place: 'Para',
      inscribed: '2023',
      detail: 'Synagogue ruins and cemeteries preserve the history of Jewish settlement and plantation slavery.',
      image: photo5,
      imageCredit: 'Brokopondo at Dutch Wikipedia, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Jodensavanne.jpg',
    },
  ],
};
