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
  note: 'Ordered by yearly visitors, from the latest published counts.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/de' },
  sites: [
    {
      name: 'Cologne Cathedral',
      place: 'Cologne',
      inscribed: '1996',
      image: cologne,
      imageCredit: 'Raimond Spekking, CC BY-SA 4.0',
      imagePage: commons('Kölner_Dom_-_Westfassade_2022_ohne_Gerüst-0968_b.jpg'),
      detail: 'Begun in 1248 and only finished in 1880, true to the medieval plans. Its twin spires reach 157 m.',
      wiki: 'https://en.wikipedia.org/wiki/Cologne_Cathedral',
      visitors: { count: 6000000, qualifier: 'about', year: '2026', confidence: 'estimate', source: { name: 'ZDF', url: 'https://www.zdfheute.de/panorama/koelner-dom-eintritt-zwoelf-euro-100.html' }, note: 'Most visitors walk in without a ticket, so there is no exact count; "about six million a year" is the figure the press repeats. The cathedral has not published its own count.' },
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
      visitors: { count: 1813477, year: '2025', confidence: 'computed', source: { name: 'Bavarian Palace Department, 2025 results', url: 'https://schloesser.bayern.de/deutsch/presse/archiv26/allgemein/Bilanz11-02-2026.pdf' }, note: 'Neuschwanstein 1,086,432 + Linderhof 417,692 + Herrenchiemsee 309,353.' },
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
      visitors: { count: 1416615, year: '2025', confidence: 'official', source: { name: 'Prussian Palaces and Gardens Foundation, annual report 2025', url: 'https://www.spsg.de/fileadmin/user_upload/pdf/Jahresberichte/SPSG-Jahresbericht_2025.pdf' }, note: 'All the foundation\'s palaces, a few of which lie outside the heritage site. Walks in the parks are free and not counted.' },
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
      visitors: { count: 1000000, qualifier: 'over', year: '2024', confidence: 'estimate', source: { name: 'Aachen Cathedral, annual report 2024', url: 'https://www.aachenerdom.de/app/uploads/2026/02/Kurzfassung-JA-2024.pdf' }, note: 'The cathedral\'s own round figure, not an exact count.' },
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
      visitors: { count: 260000, qualifier: 'about', year: '2024', confidence: 'official', covers: 'guided tours', source: { name: 'Zollverein Foundation, facts and figures', url: 'https://www.zollverein.de/app/uploads/2026/02/260110_Basis_PI_Zahlen_Daten_Fakten.pdf' }, note: 'The grounds are open and free; only guided tours are counted.' },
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
      visitors: { count: 1800000, qualifier: 'about', year: '2025', confidence: 'official', covers: 'all museums', source: { name: 'Prussian Cultural Heritage Foundation, via Kunst-News', url: 'https://www.kunst-news.de/museen-der-stiftung-preussischer-kulturbesitz-mit-rund-36-mio-besuchen' } },
    },
  ],
};
