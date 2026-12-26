import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import faldbuningur from './dress/faldbuningur.jpg';
import karla from './dress/karla.jpg';
import lopapeysa from './dress/lopapeysa.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Faldbúningur',
    region: 'Nationwide, formal',
    image: faldbuningur,
    imageCredit: 'Salvör Gissurardóttir, public domain',
    imagePage: commons('Íslenski_faldbúningurinn_2.jpg'),
    detail: 'The women’s full dress with the tall white headdress (faldur), a dark gown with a silver belt and embroidered trim. The 19th-century revival of the headdress is credited to the painter Sigurður Guðmundsson, who drew on older costume; it is worn at weddings and on 17 June.',
    wiki: 'https://en.wikipedia.org/wiki/Icelandic_national_costume',
  },
  {
    name: 'Hátíðarbúningur karla',
    region: 'Nationwide, men’s festive dress',
    image: karla,
    imageCredit: 'Mariabirna, CC BY-SA 3.0',
    imagePage: commons('Hátíðarbúningur_karla.jpg'),
    detail: 'The men’s festive costume based on 19th-century men’s dress, worn at national holidays and weddings.',
    wiki: 'https://en.wikipedia.org/wiki/Icelandic_national_costume',
  },
  {
    name: 'Lopapeysa',
    region: 'Nationwide, everyday',
    image: lopapeysa,
    imageCredit: 'Freimut Bahlo, CC BY-SA 3.0',
    imagePage: commons('Islandpullover_004.jpg'),
    detail: 'The round-yoked woollen sweater knitted from lopi, Icelandic sheep wool, with a patterned band at the neck. It spread only in the 1950s, but is now seen as the national garment of daily life and sold as a souvenir.',
    wiki: 'https://en.wikipedia.org/wiki/Lopapeysa',
  },
];
