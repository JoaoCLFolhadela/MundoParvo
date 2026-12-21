import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import buso from './dress/buso.jpg';
import matyo from './dress/matyo.jpg';
import paloc from './dress/paloc.jpg';
import csikos from './dress/csikos.jpg';
import szur from './dress/szur.jpg';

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
    name: 'Palóc costume',
    region: 'Northern Hungary (Hollókő, Nógrád)',
    image: paloc,
    imageCredit: 'Dezső Malonyai, Public domain, via Wikimedia Commons',
    imagePage: commons('Palóc_népviselet.jpg'),
    detail: 'The Palóc of the northern hills wear white linen shirts with wide sleeves, pleated skirts and aprons, and women a headscarf or a decorated bonnet. In Hollókő women still wear the festive costume at weddings and fairs.',
    wiki: 'https://en.wikipedia.org/wiki/Pal%C3%B3c_people',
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
  {
    name: 'Szűr felt cloak',
    region: 'Great Plain and Transylvania',
    image: szur,
    imageCredit: 'Pasztilla aka Attila Terbócs, CC BY-SA 4.0, via Wikimedia Commons',
    imagePage: commons('Szűr_látképe_2022_01.jpg'),
    detail: 'A heavy felt cloak worn over the shoulders by shepherds and cattle herders, often embroidered on the collar and back with flowers. It kept off rain and cold and could serve as a blanket. It became a symbol of the Hungarian herdsman.',
    wiki: 'https://en.wikipedia.org/wiki/Sz%C5%B1r',
  },
];
