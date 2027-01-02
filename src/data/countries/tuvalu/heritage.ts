import type { Culture } from '../../types';
import photo0 from './heritage/funafuti.jpg';
import photo1 from './heritage/funafuti-conservation-area.jpg';
import photo2 from './heritage/nanumea.jpg';
import photo3 from './heritage/nui-tuvalu.jpg';
import photo4 from './heritage/nukufetau.jpg';
import photo5 from './heritage/niutao.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  source: {
    name: 'UNESCO · Tuvalu',
    url: 'https://whc.unesco.org/en/statesparties/tv',
  },
  sites: [
    {
      name: 'Funafuti',
      place: 'Funafuti',
      inscribed: 'Not inscribed',
      detail: 'The capital atoll encloses a lagoon surrounded by narrow coral islets.',
      image: photo0,
      imageCredit: 'Michael Coghlan, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Funafuti_airport_-_Fiji_Airways.jpg',
    },
    {
      name: 'Funafuti Conservation Area',
      place: 'Funafuti',
      inscribed: 'Not inscribed',
      detail: 'The protected area includes reef, lagoon and uninhabited islets.',
      image: photo1,
      imageCredit: 'Angela K. Kepler, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Fualifeke_Islet,_Funafuti_Atoll.jpg',
    },
    {
      name: 'Nanumea',
      place: 'Nanumea',
      inscribed: 'Not inscribed',
      detail: 'The northern atoll encloses a broad lagoon.',
      image: photo2,
      imageCredit: 'Angela K. Kepler, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Beach_of_Nanumea_Atoll.jpg',
    },
    {
      name: 'Nui, Tuvalu',
      place: 'Nui',
      inscribed: 'Not inscribed',
      detail: 'Low islets surround the lagoon in the central island group.',
      image: photo3,
      imageCredit: 'NASA, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Nui_atoll.jpg',
    },
    {
      name: 'Nukufetau',
      place: 'Nukufetau',
      inscribed: 'Not inscribed',
      detail: 'A circular chain of coral islets encloses the lagoon.',
      image: photo4,
      imageCredit: 'NASA, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Nukufetau.jpg',
    },
    {
      name: 'Niutao',
      place: 'Niutao',
      inscribed: 'Not inscribed',
      detail: 'A narrow reef surrounds this densely vegetated island.',
      image: photo5,
      imageCredit: 'NASA, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Niutao.jpg',
    },
  ],
};
