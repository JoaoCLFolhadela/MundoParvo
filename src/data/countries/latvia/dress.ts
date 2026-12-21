import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import suiti from './dress/suiti.jpg';
import latgale from './dress/latgale.jpg';
import curonian from './dress/curonian.jpg';
import rezekne from './dress/rezekne.jpg';
import grobina from './dress/grobina.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Suiti costume',
    region: 'Alsunga, Kurzeme',
    image: suiti,
    imageCredit: 'Suitu sieva, CC BY-SA 4.0',
    imagePage: commons('SuituSievasBrivdabasMuzeja_Danci_Dziesmusvetki2018.jpg'),
    detail: 'The Suiti are a Catholic community in a Lutheran land, in Alsunga, Jūrkalne and Basi. Women wear striped or checked skirts, embroidered blouses, wide shawls and ornamented belts, and men a dark coat with a top hat; the photo shows a dance at a festival. Their drone singing and costume are on UNESCO’s intangible heritage list (2009).',
    wiki: 'https://en.wikipedia.org/wiki/Suiti',
  },
  {
    name: 'Latgale costume',
    region: 'Latgale',
    image: latgale,
    imageCredit: 'Evita wiki, CC BY-SA 4.0',
    imagePage: commons('Latgaļu_sievietes_tērpa_un_rotu_rekonstrukcija_LNVM_ekspozīcijā.jpg'),
    detail: 'A reconstruction at the National History Museum of Latvia: a dark woollen jacket decorated with bronze studs and a tall headdress, shown with heavy bronze neck rings and jewellery. Latgale, the eastern region, kept its own Catholic and pottery-making traditions.',
    wiki: 'https://en.wikipedia.org/wiki/Latgalians',
  },
  {
    name: 'Curonian king’s costume',
    region: 'Kurzeme',
    image: curonian,
    imageCredit: 'J. Krēsliņš and R. Kalniņš, public domain (before 1936)',
    imagePage: commons('Kuršu_ķoniņu_apģerbi.jpg'),
    detail: 'The "Curonian kings" were free peasants who kept a special status under the Duchy of Courland. An early 20th-century engraving shows a woman in a long dark skirt and head cloth beside a man in a light coat and hat; free peasants’ dress was a little better than serfs’.',
    wiki: 'https://en.wikipedia.org/wiki/Curonian_kings',
  },
  {
    name: 'Rēzekne peasant dress',
    region: 'Rēzekne, Latgale',
    image: rezekne,
    imageCredit: 'Jānis Krēsliņš, public domain',
    imagePage: commons('Latvian_from_Rēzekne_region.jpg'),
    detail: 'A 19th-century painting by Jānis Krēsliņš of a man from the Rēzekne area in a long linen coat tied with a woven sash, a flat cap and bast shoes: everyday dress of the Latgale peasant.',
    wiki: 'https://en.wikipedia.org/wiki/R%C4%93zekne',
  },
  {
    name: 'Grobiņa costume',
    region: 'Grobiņa, Kurzeme',
    image: grobina,
    imageCredit: 'Jānis Krēsliņš, public domain',
    imagePage: commons('Latvian_woman_from_Grobiņa_region.jpg'),
    detail: 'A watercolour of a woman’s festive dress from near Liepāja: a tall headdress with long ribbons, a dark bodice with silver clasps and a green skirt trimmed with woven bands. South Kurzeme has some of Latvia’s richest silver brooches.',
    wiki: 'https://en.wikipedia.org/wiki/Grobi%C5%86a',
  },
];
