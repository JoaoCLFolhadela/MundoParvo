import type { Culture } from '../../types';
import photo0 from './heritage/bolama.jpg';
import photo1 from './heritage/bijagos-archipelago.jpg';
import photo2 from './heritage/orango-national-park.jpg';
import photo3 from './heritage/bissau.jpg';
import photo4 from './heritage/fortress-of-sao-jose-da-amura.jpg';
import photo5 from './heritage/caravela.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  source: {
    name: 'UNESCO · Guinea-Bissau',
    url: 'https://whc.unesco.org/en/statesparties/gw',
  },
  sites: [
    {
      name: 'Bolama',
      place: 'Bolama',
      inscribed: 'Not inscribed',
      detail: 'The former colonial capital retains a collection of historic administrative buildings.',
      image: photo0,
      imageCredit: 'Nammarci, CC BY 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Bolama_street_view.jpg',
    },
    {
      name: 'Bijagós Archipelago',
      place: 'Bolama',
      inscribed: '2025',
      detail: 'Tidal flats, mangroves and islands form a vast coastal landscape.',
      image: photo1,
      imageCredit: 'Mailsonribeiro, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Ilhas_Bijagos,_GUine_Bissau.jpg',
    },
    {
      name: 'Orango National Park',
      place: 'Bolama',
      inscribed: '2025',
      detail: 'The park protects islands and wetlands used by saltwater hippos.',
      image: photo2,
      imageCredit: 'Joehawkins, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Lagoa_com_hipop%C3%B3tamos_02.jpg',
    },
    {
      name: 'Bissau',
      place: 'Bissau',
      inscribed: 'Not inscribed',
      detail: 'The old quarter includes Portuguese-era streets and the fortress.',
      image: photo3,
      imageCredit: 'Colleen Taugher, modified by Cornischong, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Bissau-Stroossenzeen--w.jpg',
    },
    {
      name: 'Fortress of São José da Amura',
      place: 'Bissau',
      inscribed: 'Not inscribed',
      detail: 'The waterfront fortress has thick stone bastions.',
      image: photo4,
      imageCredit: 'Joehawkins, CC BY-SA 4.0',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:Interior_da_Fortaleza_de_S%C3%A3o_Jos%C3%A9_de_Amura,_Bissau.jpg',
    },
    {
      name: 'Caravela',
      place: 'Bijagós Archipelago',
      inscribed: 'Not inscribed',
      detail: 'Forested shores meet the Atlantic on one of the northern islands of the archipelago.',
      image: photo5,
      imageCredit: 'Dietmar Pabe ( DidiPabel at de.wikipedia ), CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:CaravelaIvybeach1p.jpg',
    },
  ],
};
