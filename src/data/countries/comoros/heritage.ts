import type { Culture } from '../../types';
import photo0 from './heritage/moroni-medina.jpg';
import photo1 from './heritage/old-friday-mosque.jpg';
import photo2 from './heritage/mount-karthala.jpg';
import photo3 from './heritage/lac-sale.jpg';
import photo4 from './heritage/moheli-marine-park.jpg';
import photo5 from './heritage/domoni-comoros.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Comoros',
    url: 'https://whc.unesco.org/en/statesparties/km',
  },
  sites: [
    {
      name: 'Moroni Medina',
      place: 'Grande Comore',
      inscribed: '2026',
      detail: 'Narrow lanes lead through the historic medina of the capital.',
      image: photo0,
      imageCredit: 'Woodlouse, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Moroni-Harbour.jpg',
    },
    {
      name: 'Old Friday Mosque',
      place: 'Moroni',
      inscribed: 'Not inscribed',
      detail: 'The arcades of the white mosque face the waterfront.',
      image: photo1,
      imageCredit: 'GeGki, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Friday_Mosk.jpg',
    },
    {
      name: 'Mount Karthala',
      place: 'Grande Comore',
      inscribed: 'Not inscribed',
      detail: 'An active shield volcano has a broad summit crater.',
      image: photo2,
      imageCredit: 'David Stanley from Nanaimo, Canada, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Mount_Karthala_(11000398163).jpg',
    },
    {
      name: 'Lac Salé',
      place: 'Grande Comore',
      inscribed: 'Not inscribed',
      detail: 'A green crater lake fills a volcanic depression near Mitsamiouli.',
      image: photo3,
      imageCredit: 'David Stanley from Nanaimo, Canada, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Lac_Sale_(10934891926).jpg',
    },
    {
      name: 'Mohéli Marine Park',
      place: 'Mohéli',
      inscribed: 'Not inscribed',
      detail: 'The marine park protects coral reefs and nesting sea turtles.',
      image: photo4,
      imageCredit: 'alKomor.com, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Ouallah-Moh%C3%A9li-Corail.jpg',
    },
    {
      name: 'Domoni, Comoros',
      place: 'Anjouan',
      inscribed: '2026',
      detail: "The historic town preserves streets and buildings from the island's sultanate era.",
      image: photo5,
      imageCredit: 'Vienne, Emile, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Domani-Anjouan_1930.jpg',
    },
  ],
};
