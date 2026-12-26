import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kinderdijk from './heritage/kinderdijk.jpg';
import canals from './heritage/canals.jpg';
import schokland from './heritage/schokland.jpg';
import vanNelle from './heritage/van-nelle.jpg';
import woudagemaal from './heritage/woudagemaal.jpg';
import defenceLine from './heritage/defence-line.jpg';
import rietveld from './heritage/rietveld.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 13,
  note: 'Seven of the thirteen sites, mostly the water-management ones the country is known for.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/nl' },
  sites: [
    {
      name: 'Canal Ring of Amsterdam',
      place: 'Amsterdam',
      inscribed: '2010',
      image: canals,
      imageCredit: 'Carmelrmd, CC BY-SA 3.0',
      imagePage: commons('Amsterdam\'s_Canals.jpg'),
      detail: 'The Herengracht, Keizersgracht and Prinsengracht, dug from 1613 as a planned half-ring around the medieval centre. Merchants\' houses with gabled fronts line the water.',
      wiki: 'https://en.wikipedia.org/wiki/Canals_of_Amsterdam',
    },
    {
      name: 'Mill Network at Kinderdijk-Elshout',
      place: 'Kinderdijk, South Holland',
      inscribed: '1997',
      image: kinderdijk,
      imageCredit: 'Lucas Hirschegger, CC BY-SA 3.0',
      imagePage: commons('KinderdijkMolens02.jpg'),
      detail: 'Nineteen windmills of the 18th century, built to pump the Alblasserwaard polder dry. The mills still turn on summer days.',
      wiki: 'https://en.wikipedia.org/wiki/Kinderdijk',
      visitors: { count: 370000, qualifier: 'about', year: '2025', confidence: 'official', covers: 'paying museum visitors', source: { name: 'Kinderdijk World Heritage', url: 'https://kinderdijk.com/news/world-heritage-kinderdijk-looks-back-on-2025' } },
    },
    {
      name: 'Dutch Water Defence Lines',
      place: 'Around Amsterdam',
      inscribed: '1996',
      image: defenceLine,
      imageCredit: 'Hanno Lans, CC BY 2.0',
      imagePage: commons('Fort_bij_Spijkerboor_(19067314614).jpg'),
      detail: 'Listed in 1996 as the Defence Line of Amsterdam, a ring of 45 forts, 135 km long, that could flood the land around the capital. Extended and renamed in 2021.',
      wiki: 'https://en.wikipedia.org/wiki/Defence_Line_of_Amsterdam',
    },
    {
      name: 'Ir.D.F. Woudagemaal',
      place: 'Lemmer, Friesland',
      inscribed: '1998',
      image: woudagemaal,
      imageCredit: 'Hanno Lans, CC BY 2.0',
      imagePage: commons('Ir._D.F._Wouda-gemaal_(20427844852)_(cropped).jpg'),
      detail: 'The largest steam pumping station still working in the world, opened in 1920. It drains Friesland in times of high water.',
      wiki: 'https://en.wikipedia.org/wiki/Ir.D.F._Woudagemaal',
    },
    {
      name: 'Schokland and Surroundings',
      place: 'Noordoostpolder, Flevoland',
      inscribed: '1995',
      image: schokland,
      imageCredit: 'GerardM, CC BY-SA 3.0',
      imagePage: commons('Schokland4.jpg'),
      detail: 'A former island in the Zuiderzee, abandoned in 1859 because of floods and now far inland after the polder was reclaimed in 1942.',
      wiki: 'https://en.wikipedia.org/wiki/Schokland',
    },
    {
      name: 'Rietveld Schröder House',
      place: 'Utrecht',
      inscribed: '2000',
      image: rietveld,
      imageCredit: 'User:Husky, CC BY 3.0',
      imagePage: commons('Rietveld_Schröderhuis_HayKranen-20.JPG'),
      detail: 'A house of flat planes and primary colours designed in 1924 by Gerrit Rietveld for Truus Schröder, a landmark of the De Stijl movement.',
      wiki: 'https://en.wikipedia.org/wiki/Rietveld_Schr%C3%B6der_House',
    },
    {
      name: 'Van Nelle Factory',
      place: 'Rotterdam',
      inscribed: '2014',
      image: vanNelle,
      imageCredit: 'F.Eveleens, CC BY 3.0',
      imagePage: commons('Rotterdam_van_nelle_fabriek.jpg'),
      detail: 'A glass-and-steel coffee, tea and tobacco works of 1925-1931, a showpiece of modernist industrial architecture. Today it houses offices and studios.',
      wiki: 'https://en.wikipedia.org/wiki/Van_Nelle_Factory',
    },
  ],
};
