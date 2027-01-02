import type { Culture } from '../../types';
import photo0 from './heritage/phoenix-islands-protected-area.jpg';
import photo1 from './heritage/kiritimati.jpg';
import photo2 from './heritage/south-tarawa.jpg';
import photo3 from './heritage/tabiteuea.jpg';
import photo4 from './heritage/abaiang.jpg';
import photo5 from './heritage/bairiki.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Kiribati',
    url: 'https://whc.unesco.org/en/statesparties/ki',
  },
  sites: [
    {
      name: 'Phoenix Islands Protected Area',
      place: 'Phoenix Islands',
      inscribed: '2010',
      detail: 'Remote islands and surrounding ocean protect coral reefs and seabird colonies.',
      image: photo0,
      imageCredit: 'Dr. Randi Rotjan, New England Aquarium. www.neaq.org, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Rotjan_-_Enderbury_Day_1_-_2nd_half_(62).JPG',
    },
    {
      name: 'Kiritimati',
      place: 'Line Islands',
      inscribed: 'Not inscribed',
      detail: 'The enormous atoll encloses a broad lagoon and many small pools.',
      image: photo1,
      imageCredit: 'NASA, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Kiritimati-EO.jpg',
    },
    {
      name: 'South Tarawa',
      place: 'Gilbert Islands',
      inscribed: 'Not inscribed',
      detail: 'The Bonriki airstrip occupies a narrow strip of land alongside Tarawa Lagoon.',
      image: photo2,
      imageCredit: 'Jopolopy, CC BY 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Bonriki_International_Airport2.jpg',
    },
    {
      name: 'Tabiteuea',
      place: 'Gilbert Islands',
      inscribed: 'Not inscribed',
      detail: "The atoll's narrow islands separate the ocean from the lagoon.",
      image: photo3,
      imageCredit: 'NASA, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Tabiteuea_Kiribati2.jpg',
    },
    {
      name: 'Abaiang',
      place: 'Gilbert Islands',
      inscribed: 'Not inscribed',
      detail: 'Palm-covered islets fringe the lagoon.',
      image: photo4,
      imageCredit: 'Flexman, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Abaiang_top_view.jpg',
    },
    {
      name: 'Bairiki',
      place: 'South Tarawa',
      inscribed: 'Not inscribed',
      detail: 'The islet forms part of the densely settled capital atoll.',
      image: photo5,
      imageCredit: 'Jopolopy, CC BY 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:KiribatiPresidential_Residence.jpg',
    },
  ],
};
