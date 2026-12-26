import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import vaduzCastle from './heritage/vaduz-castle.jpg';
import gutenberg from './heritage/gutenberg.jpg';
import redHouse from './heritage/red-house.jpg';
import cathedral from './heritage/cathedral.jpg';
import kunstmuseum from './heritage/kunstmuseum.jpg';
import steg from './heritage/steg.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  note: 'Liechtenstein has no World Heritage site. These cards are its best-known landmarks.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/li' },
  sites: [
    { name: 'Vaduz Castle', place: 'Vaduz', inscribed: 'Not inscribed', image: vaduzCastle, imageCredit: 'A.Savin, Free Art License, via Wikimedia Commons', imagePage: commons('Liechtenstein_asv2022-10_img22_Vaduz_Schloss.jpg'), detail: 'The home of the princely family, on a shelf above the capital. It is not open to visitors, though the gardens receive the public on national day.', wiki: 'https://en.wikipedia.org/wiki/Vaduz_Castle' },
    { name: 'Gutenberg Castle', place: 'Balzers', inscribed: 'Not inscribed', image: gutenberg, imageCredit: 'A.Savin, Free Art License, via Wikimedia Commons', imagePage: commons('Liechtenstein_asv2022-10_img25_Balzers_Burg_Gutenberg.jpg'), detail: 'A medieval castle on a lone rock in the south of the country.', wiki: 'https://en.wikipedia.org/wiki/Gutenberg_Castle', visitors: { count: 2000, qualifier: 'about', year: '2024', confidence: 'official', covers: 'tours and events', source: { name: 'Gutenberg Castle, annual report 2024', url: 'https://www.burg-gutenberg.li/Portal/UserFiles/downloads/Jahresbericht_TVBG_2024.pdf' } } },
    { name: 'Red House', place: 'Vaduz', inscribed: 'Not inscribed', image: redHouse, imageCredit: 'Rafael P. D. Suppmann, CC BY-SA 3.0', imagePage: commons('2018-10-05_Liechtenstein,_Vaduz,_Rotes_Haus_(KPFC)_09.jpg'), detail: 'A rust-red house with a stepped gable beside a tower, among the vineyards above Vaduz.' },
    { name: 'Cathedral of St Florin', place: 'Vaduz', inscribed: 'Not inscribed', image: cathedral, imageCredit: 'A.Savin, Free Art License, via Wikimedia Commons', imagePage: commons('Liechtenstein_asv2022-10_img21_Vaduz_Kathedrale_StFlorin.jpg'), detail: 'A neo-Gothic church of the 19th century that became a cathedral in 1997, when the country got its own archdiocese.', wiki: 'https://en.wikipedia.org/wiki/Vaduz_Cathedral' },
    { name: 'Kunstmuseum Liechtenstein', place: 'Vaduz', inscribed: 'Not inscribed', image: kunstmuseum, imageCredit: 'Mart2000, CC BY-SA 4.0', imagePage: commons('KML_HAF_aussen_vom_Staedtle_Barbara_Buehler.jpg'), detail: 'The national art museum, a black box of concrete and basalt opened in 2000.', wiki: 'https://en.wikipedia.org/wiki/Kunstmuseum_Liechtenstein' },
    { name: 'Chapel at Steg', place: 'Triesenberg', inscribed: 'Not inscribed', image: steg, imageCredit: 'Shesmax, CC BY-SA 4.0', imagePage: commons('Steg._Chapel_St._Wendelin_and_Martin._2016-09-25_15-11-08.jpg'), detail: 'The small chapel of St Wendelin and St Martin in a high Alpine basin used for summer grazing.' },
  ],
};
