import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import vyshyvanka from './dress/vyshyvanka.jpg';
import vinok from './dress/vinok.jpg';
import hutsulTrembita from './dress/hutsul-trembita.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Vyshyvanka',
    region: 'All Ukraine',
    image: vyshyvanka,
    imageCredit: 'Vladimir Yaitskiy, CC BY-SA 2.0',
    imagePage: commons('Vyshyvankas_roundelay.jpg'),
    detail: 'The embroidered shirt is the national garment: each region has its own patterns and colours, from red and black cross-stitch in Poltava and Kyiv to white-on-white in Podillia. People wear it on Vyshyvanka Day (third Thursday of May), at weddings and, since 2022, as a symbol of identity. Photographed in a dance on a festival day.',
    wiki: 'https://en.wikipedia.org/wiki/Vyshyvanka',
  },
  {
    name: 'Vinok and central Ukrainian dress',
    region: 'Central Ukraine, Poltava and Kyiv regions',
    image: vinok,
    imageCredit: 'Razsvit, Kyiv (early 20th-century colour postcard), public domain',
    imagePage: commons('Ukrainian-wreath.jpg'),
    detail: 'A young woman in the dress of central Ukraine: an embroidered white blouse, a dark plakhta or apron-skirt, rows of coral beads (korals) and a vinok, a wreath of flowers and ribbons worn by unmarried girls. The vinok is still worn at festivals and weddings.',
    wiki: 'https://en.wikipedia.org/wiki/Vinok',
  },
  {
    name: 'Hutsul costume',
    region: 'Hutsulshchyna, Carpathians',
    image: hutsulTrembita,
    imageCredit: 'Mikhail Kapychka, CC BY-SA 4.0',
    imagePage: commons('Hutsul_musicians_with_trembits.jpg'),
    detail: 'Highlanders of the Carpathians wear sheepskin vests (keptar), embroidered shirts, wide leather belts (cheres) with brass fittings and felt hats with feathers. Hutsul musicians play the trembita, a 3 m alpenhorn used to announce births, weddings and deaths.',
    wiki: 'https://en.wikipedia.org/wiki/Hutsuls',
  },
];
