import type { Culture } from '../../types';
import photo0 from './heritage/le-morne-cultural-landscape.jpg';
import photo1 from './heritage/aapravasi-ghat.jpg';
import photo2 from './heritage/black-river-gorges.jpg';
import photo3 from './heritage/seven-coloured-earths.jpg';
import photo4 from './heritage/ile-aux-cerfs.jpg';
import photo5 from './heritage/pamplemousses-botanical-garden.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 2,
  source: {
    name: 'UNESCO · Mauritius',
    url: 'https://whc.unesco.org/en/statesparties/mu',
  },
  sites: [
    {
      name: 'Le Morne Cultural Landscape',
      place: 'Southwest',
      inscribed: '2008',
      detail: 'The mountain was a refuge for people escaping slavery.',
      image: photo0,
      imageCredit: '"dronepicr", CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Le_Morne_Peninsula_in_Mauritius_(53697779236).jpg',
    },
    {
      name: 'Aapravasi Ghat',
      place: 'Port Louis',
      inscribed: '2006',
      detail: 'Stone steps mark the arrival point for indentured workers crossing the Indian Ocean.',
      image: photo1,
      imageCredit: 'Suyash Dwivedi, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Aapravasi_Ghat_Museum,_Mauritius_(41).jpg',
    },
    {
      name: 'Black River Gorges',
      place: 'Southwest',
      inscribed: 'Not inscribed',
      detail: 'Trails cross some of the island’s largest surviving areas of native forest.',
      image: photo2,
      imageCredit: 'User 72622, CC0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Black_River_Gorges_National_Park_IMG_0912.jpg',
    },
    {
      name: 'Seven Coloured Earths',
      place: 'Chamarel',
      inscribed: 'Not inscribed',
      detail: 'Iron and aluminium compounds tint the weathered volcanic ground.',
      image: photo3,
      imageCredit: '"dronepicr", CC BY 2.0',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:Seven_Coloured_Earths_Geopark_in_Chamarel,_Mauritius_(53697998768).jpg',
    },
    {
      name: 'Île aux Cerfs',
      place: 'East coast',
      inscribed: 'Not inscribed',
      detail: 'A shallow lagoon separates sandy beaches from the main island.',
      image: photo4,
      imageCredit: 'Arne Müseler, CC BY-SA 3.0 de',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Mauritius_%C3%8Ele_aux_Cerfs.jpg',
    },
    {
      name: 'Pamplemousses Botanical Garden',
      place: 'Pamplemousses',
      inscribed: 'Not inscribed',
      detail: 'Giant water lilies grow in long pools among palms.',
      image: photo5,
      imageCredit: 'Condem at English Wikipedia, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Giant_water_lilies.JPG',
    },
  ],
};
