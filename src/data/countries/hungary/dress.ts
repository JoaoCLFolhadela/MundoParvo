import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import buso from './dress/buso.jpg';
import matyo from './dress/matyo.jpg';
import csikos from './dress/csikos.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Busó mask and sheepskin',
    region: 'Mohács, Baranya',
    image: buso,
    imageCredit: 'Themightyquill, CC BY-SA 2.5, via Wikimedia Commons',
    imagePage: commons('Busojaras-Buso_and_Son.jpg'),
    detail: 'At the Busójárás carnival before Lent, men of the Šokci (Croat) community in Mohács wear shaggy sheepskin coats, horned wooden masks and cowbells to chase away winter. By legend the first busós scared off the Ottomans. The festival is on UNESCO’s intangible heritage list (2009).',
    wiki: 'https://en.wikipedia.org/wiki/Bus%C3%B3j%C3%A1r%C3%A1s',
  },
  {
    name: 'Matyó embroidery',
    region: 'Mezőkövesd, Borsod',
    image: matyo,
    imageCredit: 'István Györffy (1884–1939), Public domain, via Wikimedia Commons',
    imagePage: commons('Matyó_szűrhímzés.jpg'),
    detail: 'The Matyó people of Mezőkövesd cover blouses, aprons and cloaks in dense, brightly coloured flower embroidery on black or white cloth. The folk art of the Matyó is on UNESCO’s intangible heritage list (2012).',
    wiki: 'https://en.wikipedia.org/wiki/Maty%C3%B3_people',
  },
  {
    name: 'Csikós herdsman’s dress',
    region: 'Hortobágy, Great Plain',
    image: csikos,
    imageCredit: 'Tomsics & Perlaszka (via Lily15), Public domain, via Wikimedia Commons',
    imagePage: commons('Tomsics_Hortobágyi_puszta.jpg'),
    detail: 'The csikós, the horse herder of the puszta, wears a wide-brimmed black hat, a short blue shirt with wide sleeves, a waistcoat, a short jacket and the broad linen trousers (gatya). A long whip and, in cold weather, a sheepskin cloak complete the look, still seen at horse shows in Hortobágy.',
    wiki: 'https://en.wikipedia.org/wiki/Cs%C3%ADk%C3%B3s',
  },
];
