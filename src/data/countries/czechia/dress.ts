import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import slovacko from './dress/slovacko.jpg';
import hana from './dress/hana.jpg';
import plzen from './dress/plzen.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Moravian Slovak kroj',
    region: 'Slovácko, South Moravia',
    image: slovacko,
    imageCredit: 'Jialiang Gao, CC BY-SA 3.0',
    imagePage: commons('Moravian_Slovak_Costumes_during_Jizda_Kralu.jpg'),
    detail: 'The best known and most worn Czech folk dress: men in embroidered sleeves, vests and tall boots, women in layered skirts, lace aprons and flower-embroidered bodices. Each village has its own colours. The Ride of the Kings at Vlčnov, a UNESCO-listed tradition, is the great showcase.',
    wiki: 'https://en.wikipedia.org/wiki/Moravian_Slovakia',
  },
  {
    name: 'Haná kroj',
    region: 'Haná, around Olomouc',
    image: hana,
    imageCredit: 'Aja, public domain',
    imagePage: commons('Hanacky_kroj.jpg'),
    detail: 'The costume of the fertile Haná plain is among the richest in the country, with heavily starched skirts and petticoats, ribbons and velvet bodices, and decorated shirts. It was once a mark of wealthy farm families.',
    wiki: 'https://en.wikipedia.org/wiki/Hann%C3%A1',
  },
  {
    name: 'Plzeň kroj',
    region: 'Plzeň region, West Bohemia',
    image: plzen,
    imageCredit: 'Katka1001, CC BY-SA 3.0',
    imagePage: commons('JISKRA_Plzensky_kroj.jpg'),
    detail: 'Folk dress of the Plzeň countryside, with the dove (holubice) motif on the bonnet and a wide embroidered skirt. It is worn at harvest festivals and by dance groups of the region.',
    wiki: 'https://en.wikipedia.org/wiki/Czech_folk_costume',
  },
];
