import type { Culture } from '../../types';
// Photos: thumbnails of each English Wikipedia article's lead image, from Wikimedia Commons
import cologne from './heritage/cologne.jpg';
import museumIsland from './heritage/museum-island.jpg';
import sanssouci from './heritage/sanssouci.jpg';
import neuschwanstein from './heritage/neuschwanstein.jpg';
import zollverein from './heritage/zollverein.jpg';
import aachen from './heritage/aachen.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 55,
  note: 'Order is approximate, from published visitor counts (Cologne about 6 million a year; Ludwig II castles about 1.4 million; Aachen over 1 million).',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/de' },
  sites: [
    {
      name: 'Cologne Cathedral',
      place: 'Cologne',
      inscribed: '1996',
      image: cologne,
      imageCredit: 'Raimond Spekking, CC BY-SA 4.0',
      imagePage: commons('Kölner_Dom_-_Westfassade_2022_ohne_Gerüst-0968_b.jpg'),
      detail: 'Begun in 1248 and only finished in 1880, true to the medieval plans. Its twin spires reach 157 m, and it draws about 6 million visitors a year.',
      wiki: 'https://en.wikipedia.org/wiki/Cologne_Cathedral',
    },
    {
      name: 'Museum Island',
      place: 'Berlin',
      inscribed: '1999',
      image: museumIsland,
      imageCredit: 'Thomas Wolf, CC BY-SA 3.0',
      imagePage: commons('Berlin_Museumsinsel_Fernsehturm.jpg'),
      detail: 'Five museums built from 1830 to 1930 on an island in the Spree, among them the Pergamon Museum and the Neues Museum with the bust of Nefertiti.',
      wiki: 'https://en.wikipedia.org/wiki/Museum_Island',
    },
    {
      name: 'Palaces and Parks of Potsdam and Berlin',
      place: 'Potsdam',
      inscribed: '1990',
      image: sanssouci,
      imageCredit: 'ernstol, CC BY-SA 3.0',
      imagePage: commons('Schloss_Sanssouci_2014.jpg'),
      detail: 'Prussian royal palaces and landscaped gardens, led by Sanssouci, the rococo summer palace of Frederick the Great, built in 1745–1747.',
      wiki: 'https://en.wikipedia.org/wiki/Sanssouci',
    },
    {
      name: 'Palaces of King Ludwig II',
      place: 'Bavaria',
      inscribed: '2025',
      image: neuschwanstein,
      imageCredit: 'AuHaidhausen, CC BY 4.0',
      imagePage: commons('Schloss_Neuschwanstein_(45_mm).jpg'),
      detail: 'Neuschwanstein, Linderhof, Herrenchiemsee and the Schachen house: the dream castles of the "fairy-tale king", built from 1868. Germany\'s newest listing.',
      wiki: 'https://en.wikipedia.org/wiki/Neuschwanstein_Castle',
    },
    {
      name: 'Zollverein Coal Mine',
      place: 'Essen',
      inscribed: '2001',
      image: zollverein,
      imageCredit: 'Thomas Wolf, CC BY-SA 3.0 DE',
      imagePage: commons('Zeche_Zollverein_abends.jpg'),
      detail: 'Once the largest coal mine in Europe, closed in 1986. Its Bauhaus-style Shaft XII is now a design and culture centre for the Ruhr.',
      wiki: 'https://en.wikipedia.org/wiki/Zollverein_Coal_Mine_Industrial_Complex',
    },
    {
      name: 'Aachen Cathedral',
      place: 'Aachen',
      inscribed: '1978',
      image: aachen,
      imageCredit: 'CEphoto, Uwe Aranas, CC BY-SA 3.0',
      imagePage: commons('Aachen_Germany_Imperial-Cathedral-01.jpg'),
      detail: 'Charlemagne\'s palace chapel, finished around 800, where he is buried. German kings were crowned here for 600 years. Germany\'s first World Heritage site.',
      wiki: 'https://en.wikipedia.org/wiki/Aachen_Cathedral',
    },
  ],
};
