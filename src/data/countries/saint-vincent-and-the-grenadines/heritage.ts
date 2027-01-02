import type { Culture } from '../../types';
import photo0 from './heritage/la-soufriere-volcano-saint-vincent.jpg';
import photo1 from './heritage/fort-charlotte-kingstown.jpg';
import photo2 from './heritage/kingstown.jpg';
import photo3 from './heritage/tobago-cays.jpg';
import photo4 from './heritage/bequia.jpg';
import photo5 from './heritage/st-vincent-botanical-gardens.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  source: {
    name: 'UNESCO · Saint Vincent and the Grenadines',
    url: 'https://whc.unesco.org/en/statesparties/vc',
  },
  sites: [
    {
      name: 'La Soufrière (volcano, Saint Vincent)',
      place: 'Saint Vincent',
      inscribed: 'Not inscribed',
      detail: 'The active volcano rises above the northern part of the island.',
      image: photo0,
      imageCredit: 'Acp~commonswiki, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Soufriere.jpg',
    },
    {
      name: 'Fort Charlotte (Kingstown)',
      place: 'Saint Andrew',
      inscribed: 'Not inscribed',
      detail: "The hillside fort commands a view over Kingstown's harbour.",
      image: photo1,
      imageCredit: 'giggel, CC BY 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Entrance_to_Fort_Charlotte,_Kingstown,_St._Vincent.jpg',
    },
    {
      name: 'Kingstown',
      place: 'Saint George',
      inscribed: 'Not inscribed',
      detail: "Stone arches and historic churches line the capital's streets.",
      image: photo2,
      imageCredit: 'Acp~commonswiki, white balance by Emijrp, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Kingstown.jpg',
    },
    {
      name: 'Tobago Cays',
      place: 'Grenadines',
      inscribed: 'Not inscribed',
      detail: 'Small uninhabited islands shelter coral reefs and clear lagoons.',
      image: photo3,
      imageCredit: 'Stefan Schäfer, Lich, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Tobagocays2018.jpg',
    },
    {
      name: 'Bequia',
      place: 'Grenadines',
      inscribed: 'Not inscribed',
      detail: 'Sailing boats anchor in the sheltered harbour at Port Elizabeth.',
      image: photo4,
      imageCredit: 'Sibadd at English Wikipedia, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:AdmiraltyBayBequia.jpg',
    },
    {
      name: 'St. Vincent Botanical Gardens',
      place: 'Kingstown',
      inscribed: 'Not inscribed',
      detail: 'The gardens preserve tropical plant collections near the capital.',
      image: photo5,
      imageCredit: 'giggel, CC BY 3.0',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:St._Vincent,_Karibik_-_Botanical_Garden_of_Kingstown_-_panoramio.jpg',
    },
  ],
};
