import type { Culture } from '../../types';
import photo0 from './heritage/kunta-kinteh-island-and-related-sites.jpg';
import photo1 from './heritage/stone-circles-of-senegambia.jpg';
import photo2 from './heritage/abuko-nature-reserve.jpg';
import photo3 from './heritage/arch-22.jpg';
import photo4 from './heritage/gambia-national-museum.jpg';
import photo5 from './heritage/tanji-fishing-village.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 2,
  source: {
    name: 'UNESCO · Gambia',
    url: 'https://whc.unesco.org/en/statesparties/gm',
  },
  sites: [
    {
      name: 'Kunta Kinteh Island and Related Sites',
      place: 'Gambia River',
      inscribed: '2003',
      detail: 'Fortified sites recall the Atlantic slave trade and its river networks.',
      image: photo0,
      imageCredit: 'Jose Canedo, CC BY-SA 1.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:River_gambia_galleryfull.jpg',
    },
    {
      name: 'Stone Circles of Senegambia',
      place: 'Central Gambia and Senegal',
      inscribed: '2006',
      detail: 'Laterite circles mark ancient burial grounds across the border region.',
      image: photo1,
      imageCredit: 'Niels Broekzitter https://www.flickr.com/people/nbroekzitter86/, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Wassu_Stone_Circle.jpg',
    },
    {
      name: 'Abuko Nature Reserve',
      place: 'Western Gambia',
      inscribed: 'Not inscribed',
      detail: 'Forest and wetland trails shelter birds and monkeys.',
      image: photo2,
      imageCredit: 'Atamari, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Gambia_abuko_001.jpg',
    },
    {
      name: 'Arch 22',
      place: 'Banjul',
      inscribed: 'Not inscribed',
      detail: 'The monumental gateway commemorates the 1994 coup.',
      image: photo3,
      imageCredit: 'Atamari, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Gambia_banjul_arch22.JPG',
    },
    {
      name: 'Gambia National Museum',
      place: 'Banjul',
      inscribed: 'Not inscribed',
      detail: 'A former colonial club houses displays of musical instruments, archaeological finds and Gambian history.',
      image: photo4,
      imageCredit: 'Niels Elgaard Larsen - User: (WT-shared) Elgaard at wts wikivoyage, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:BanjulNationalHistory.jpg',
    },
    {
      name: 'Tanji fishing village',
      place: 'Atlantic coast',
      inscribed: 'Not inscribed',
      detail: 'Fishers land their catch on the beach, where smoking ovens preserve fish for markets inland.',
      image: photo5,
      imageCredit: 'Niels Elgaard Larsen, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:TanjiSmoking.jpg',
    },
  ],
};
