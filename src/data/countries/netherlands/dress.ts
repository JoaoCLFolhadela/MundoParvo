import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import klompen from './dress/klompen.jpg';
import marken from './dress/marken.jpg';
import volendam from './dress/volendam.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Klompen (clogs)',
    region: 'Nationwide',
    image: klompen,
    imageCredit: 'OXLAEY.com, CC BY 2.0',
    imagePage: commons('Klompen_(Dutch_Clogs),_Wooden_Shoes_Museum_in_Drenthe.jpg'),
    detail: 'Wooden shoes carved from willow or poplar, worn for centuries by farmers, fishers and peat diggers on wet ground. Today they are a souvenir, but still safety wear for some gardeners and growers.',
    wiki: 'https://en.wikipedia.org/wiki/Clog',
  },
  {
    name: 'Volendam costume',
    region: 'Volendam, North Holland',
    image: volendam,
    imageCredit: 'Unknown author, public domain (Amsterdam City Archives)',
    imagePage: commons('Klederdracht_Groep_vrouwen_in_Volendamse_klederdracht_bijeen,_SFA022816739.jpg'),
    detail: 'The best-known Dutch costume, with a tall pointed lace cap, striped apron and a coral necklace with a gold clasp. Fishing-village families still wear it for festivals and for tourists on the harbour.',
    wiki: 'https://en.wikipedia.org/wiki/Volendam',
  },
  {
    name: 'Marken costume',
    region: 'Marken, North Holland',
    image: marken,
    imageCredit: 'Willem van de Poll, CC0 (National Archives)',
    imagePage: commons('Twee_vrouwen_in_Marker_klederdracht,_Bestanddeelnr_252-0696.jpg'),
    detail: 'Bright striped bodice, floral chest cloth and a cap with the hair in two curls, worn on the former island of Marken in the old Zuiderzee. Boys and girls were dressed alike in skirts until they were about six.',
    wiki: 'https://en.wikipedia.org/wiki/Marken,_Netherlands',
  },
];
